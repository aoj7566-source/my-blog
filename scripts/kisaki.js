hexo.extend.injector.register("body_end", `
<div style="position:fixed;bottom:80px;right:20px;width:280px;height:380px;z-index:5;will-change:transform;transform:translateZ(0);contain:layout paint;pointer-events:none;">
  <iframe
    src="https://kisaki.aoj7566.workers.dev/minimal"
    style="width:100%;height:100%;border:none;background:transparent;pointer-events:auto;"
    allowtransparency="true">
  </iframe>
</div>
`);
