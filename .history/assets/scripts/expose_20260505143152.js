// expose.js

// expose.js
window.addEventListener('DOMContentLoaded', init);

function init() {
  const hornSelect = document.getElementById('horn-select');
  const img = document.querySelector('#expose img');
  const audio = document.querySelector('audio');
  const volumeSlider = document.getElementById('volume');
  const volumeIcon = document.querySelector('#volume-controls img');
  const playButton = document.querySelector('button');
  
  // 这里初始化 JSConfetti (后面会用到)
  const jsConfetti = new JSConfetti();

  // 下面开始编写逻辑...
}