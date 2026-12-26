hexo.extend.injector.register("body_end", `
<div id="kisaki-pet" style="position:fixed;bottom:80px;right:20px;width:280px;height:380px;z-index:10;pointer-events:none;contain:strict;isolation:isolate;will-change:transform;transform:translateZ(0);">
  <canvas id="kisaki-canvas" width="280" height="380" style="width:100%;height:100%;display:block;background:transparent;pointer-events:auto;"></canvas>
</div>
<script src="/js/kisaki-player.js"></script>
<script>
  (function () {
    var canvas = document.getElementById('kisaki-canvas');
    if (canvas && window.KisakiPlayer && window.KisakiPlayer.initKisaki) {
      window.KisakiPlayer.initKisaki(canvas).catch(function (e) {
        console.error('Kisaki init failed:', e);
      });
    }
  })();
</script>
`);
