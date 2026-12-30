// Keep the player and global controls alive while changing page content.
export function initNavigation() {
  const main = document.querySelector('main#main');
  const bar = document.getElementById('topbar');
  if (!main || !bar || !window.fetch || !window.DOMParser) return;

  let current = location.href;
  let request = null;
  let sequence = 0;
  let scrollTimer = null;
  let changing = false;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  history.replaceState({ ...history.state, lawsonScroll: [scrollX, scrollY] }, '', current);

  function saveScroll() {
    if (changing || location.href !== current) return;
    history.replaceState({ ...history.state, lawsonScroll: [scrollX, scrollY] }, '', current);
  }

  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(saveScroll, 180);
  }, { passive: true });

  function activateGiscus(oldScript) {
    const script = document.createElement('script');
    for (const attr of oldScript.attributes) script.setAttribute(attr.name, attr.value);
    oldScript.replaceWith(script);
  }

  async function navigate(url, mode, position) {
    const id = ++sequence;
    if (request) request.abort();
    request = new AbortController();
    changing = true;
    try {
      const response = await fetch(url, { signal: request.signal, headers: { Accept: 'text/html' } });
      if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) throw new Error('Invalid page');
      const finalUrl = new URL(response.url);
      if (finalUrl.origin !== location.origin) throw new Error('External redirect');
      finalUrl.hash = url.hash;
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const nextMain = doc.querySelector('main#main');
      const nextBar = doc.getElementById('topbar');
      if (!nextMain || !nextBar || !doc.documentElement.dataset.page) throw new Error('Unknown layout');
      const scripts = [...nextMain.querySelectorAll('script')];
      if (scripts.some(s => s.src && new URL(s.getAttribute('src'), finalUrl).origin !== 'https://giscus.app')) {
        throw new Error('Page requires a full load');
      }
      if (scripts.some(s => !s.getAttribute('src'))) throw new Error('Page requires inline scripts');
      if (id !== sequence) return;
      if (mode === 'push') {
        // Save the old entry before pushing the new one.
        history.replaceState({ ...history.state, lawsonScroll: [scrollX, scrollY] }, '', current);
        history.pushState({ lawsonScroll: [0, 0] }, '', finalUrl.href);
      } else if (finalUrl.href !== location.href) {
        history.replaceState(history.state, '', finalUrl.href);
      }
      current = location.href;
      document.title = doc.title;
      document.documentElement.dataset.page = doc.documentElement.dataset.page;
      document.body.className = doc.body.className;
      bar.className = nextBar.className;
      bar.innerHTML = nextBar.innerHTML;
      const headSelector = 'link[rel="canonical"], meta[name="description"], meta[property^="og:"]';
      document.head.querySelectorAll(headSelector).forEach(n => n.remove());
      doc.head.querySelectorAll(headSelector).forEach(n => document.head.append(document.importNode(n, true)));
      // DOMParser scripts are inert. Recreate Giscus after the URL has changed.
      main.replaceChildren(...[...nextMain.childNodes].map(n => document.importNode(n, true)));
      main.querySelectorAll('script[src]').forEach(activateGiscus);
      document.dispatchEvent(new CustomEvent('lawson:navigate'));
      const target = finalUrl.hash && document.getElementById(decodeURIComponent(finalUrl.hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ left: position?.[0] || 0, top: position?.[1] || 0, behavior: 'instant' });
    } catch (error) {
      if (id !== sequence || error.name === 'AbortError') return;
      if (mode === 'push') location.assign(url.href);
      else location.reload();
    } finally {
      if (id === sequence) changing = false;
    }
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    if (/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith('.html')) return;
    event.preventDefault();
    navigate(url, 'push');
  });

  window.addEventListener('popstate', event => {
    const url = new URL(location.href);
    const previous = new URL(current);
    if (url.pathname === previous.pathname && url.search === previous.search) {
      current = location.href;
      return;
    }
    navigate(url, 'pop', event.state?.lawsonScroll || [0, 0]);
  });
}
