const css = hexo.extend.helper.get("css").bind(hexo);

// 注入 APlayer 的 CSS 到 </head> 前
hexo.extend.injector.register("head_end", () => {
  return css("https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.css");
});

// 注入 APlayer 的 JS 和初始化代码到 </body> 前
hexo.extend.injector.register("body_end", `
  <script src="https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.js"></script>
  <div id="aplayer"></div>
  <script>
    const ap = new APlayer({
      container: document.getElementById('aplayer'),
      fixed: true,
      autoplay: false,
      volume: 0.4,
      audio: [
        {
          name: "Sugar_story",
          artist: "Nor",
          url: "/music/song1.mp3",
          cover: "/images/cover1.jpg"
        }
      ]
    });
  </script>
`);
// 监听首次点击，触发播放
document.addEventListener('click', function firstPlay() {
  ap.play();
  document.removeEventListener('click', firstPlay);
}, { once: true });