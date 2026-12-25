hexo.extend.injector.register("body_end", `
  <iframe
    src="https://live2d.misakamikoto.tech/?pkg=Kana2581/kisaki-uniform-live2d"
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
    allowtransparency="true"
  ></iframe>
`);