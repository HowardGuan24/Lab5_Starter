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

  hornSelect.addEventListener('change', (event) => {
  const selectedHorn = event.target.value;
  img.src = `assets/images/${selectedHorn}.svg`;
  audio.src = `assets/audio/${selectedHorn}.mp3`;
});

  volumeSlider.addEventListener('input', (event) => {
  const volume = event.target.value;
  
  audio.volume = volume / 100;

  if (volume == 0) {
    volumeIcon.src = 'assets/icons/volume-level-0.svg';
  } else if (volume < 33) {
    volumeIcon.src = 'assets/icons/volume-level-1.svg';
  } else if (volume < 67) {
    volumeIcon.src = 'assets/icons/volume-level-2.svg';
  } else {
    volumeIcon.src = 'assets/icons/volume-level-3.svg';
  }
});
  playButton.addEventListener('click', () => {
  // 播放当前选中的音频
  audio.play();

  // 如果是派对喇叭，喷纸屑！
  if (hornSelect.value === 'party-horn') {
    jsConfetti.addConfetti();
  }
});
}