'use strict';

const fs = require('fs');
const path = require('path');
const css = hexo.extend.helper.get('css').bind(hexo);

// 保留原有歌曲的名称和顺序。
const legacyTracks = [
  { name: 'Sugar_story', artist: 'Nor', file: 'song1.mp3' },
  { name: 'Starry_Confession', artist: 'Synthion', file: 'song2.mp3' },
  { name: '夢路の花(Instrumental Ver.)', artist: '広橋涼', file: 'song3.mp3' },
  { name: '憧れの残響', artist: 'DAZBEE', file: 'song4.mp3' }
];

const musicDir = path.join(hexo.source_dir, 'music');
const files = fs.existsSync(musicDir)
  ? fs.readdirSync(musicDir, { withFileTypes: true })
      .filter(entry => entry.isFile() && /\.mp3$/i.test(entry.name))
      .map(entry => entry.name).sort()
  : [];
const legacyFiles = new Set(legacyTracks.map(track => track.file.toLowerCase()));
const tracks = legacyTracks.filter(track => files.includes(track.file));

for (const file of files) {
  if (legacyFiles.has(file.toLowerCase())) continue;
  const stem = path.parse(file).name;
  const separator = stem.indexOf('-');
  const artist = separator >= 0 ? stem.slice(0, separator).trim() : '';
  const name = separator >= 0 ? stem.slice(separator + 1).trim() : stem;
  tracks.push({ file, artist: artist || '未知歌手', name: name || stem });
}

const root = (hexo.config.root || '/').replace(/\/?$/, '/');
const audio = tracks.map(({ name, artist, file }) => ({
  name, artist, url: root + 'music/' + encodeURIComponent(file)
}));
// 防止文件名中的字符影响内联脚本。
const audioJson = JSON.stringify(audio).replace(/</g, '\\u003c');

hexo.extend.injector.register('head_end', () =>
  css('https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.css')
);

hexo.extend.injector.register('body_end', `
  <script src="https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.js"></script>
  <div id="aplayer"></div>
  <script>
    (function () {
      if (typeof APlayer !== 'function') return;
      var audio = ${audioJson};
      if (!audio.length) return;
      var ap = new APlayer({
        container: document.getElementById('aplayer'),
        fixed: true,
        autoplay: false,
        volume: 0.4,
        audio: audio
      });
      var firstPlayDone = false;
      function tryPlay() {
        if (firstPlayDone) return;
        firstPlayDone = true;
        var p = ap.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
      document.addEventListener('click', tryPlay, { once: true });
      document.addEventListener('touchstart', tryPlay, { once: true });
    })();
  </script>
`);
