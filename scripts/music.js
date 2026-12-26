const css = hexo.extend.helper.get("css").bind(hexo);

// 注入 APlayer CSS 到 </head> 前
hexo.extend.injector.register("head_end", () => {
  return css("https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.css");
});

// 注入 APlayer + PJAX + 初始化逻辑到 </body> 前
hexo.extend.injector.register("body_end", `
  <script src="https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/pjax@0.2.8/pjax.min.js"></script>
  <div id="aplayer"></div>
  <script>
    (function () {
      // 1. 初始化 APlayer
      var ap = new APlayer({
        container: document.getElementById('aplayer'),
        fixed: true,
        autoplay: false,
        volume: 0.4,
    audio: [
          {
            name: "Sugar_story",
            artist: "Nor",
            url: "/music/song1.mp3"
            // cover: "/images/cover1.jpg"
          },
          {
            name: "Starry_Confession",
            artist: "Synthion",
            url: "/music/song2.mp3"
          },
          {
            name: "夢路の花(Instrumental Ver.)",
            artist: "広橋涼",
            url: "/music/song3.mp3"
          },
          {
            name: "憧れの残響",
            artist: "DAZBEE",
            url: "/music/song4.mp3"
          }
        ]
      });

      // 2. 首次用户交互时尝试播放，并标记已触发
      var firstPlayDone = false;
     function tryPlay() {
  if (firstPlayDone) return;
  firstPlayDone = true;
  var p = ap.play();
  if (p && typeof p.catch === 'function') {
    p.catch(function () {});
  }
}
      document.addEventListener('click', tryPlay, { once: true });
      document.addEventListener('touchstart', tryPlay, { once: true });

      // 3. 初始化 PJAX
      var pjax = new Pjax({
        elements: "a[href^='/']:not([href^='//']):not([target='_blank'])",
        selectors: [".sheet"]
      });

      // 4. PJAX 切换完成后重新初始化主题脚本
      document.addEventListener('pjax:complete', function () {
        if (typeof window.lawsonInit === 'function') {
          window.lawsonInit();
        }
        document.querySelectorAll('.reveal').forEach(function (el) {
          el.classList.add('reveal--visible');
        });

        // 如果之前还没触发播放，切页完成后补一次
        if (!firstPlayDone) {
          tryPlay();
        }
      });
    })();
  </script>
`);