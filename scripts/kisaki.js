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
    z-index: 10;
    will-change: transform;
    transform: translateZ(0);
  "
  allowtransparency="true">
</iframe>
`);