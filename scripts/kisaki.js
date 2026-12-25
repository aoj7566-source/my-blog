hexo.extend.injector.register("body_end", `
  <iframe
    src="https://kisaki.aoj7566.workers.dev/minimal"
    style="
      position: fixed;
      bottom: 80px;
      right: 20px;
      width: 280px;
      height: 380px;
      border: none;
      background: transparent;
      z-index: 999;
      pointer-events: none;
    "
    allowtransparency="true">
  </iframe>
`);