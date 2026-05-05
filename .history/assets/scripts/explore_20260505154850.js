// explore.js

window.addEventListener('DOMContentLoaded', init);

function init() {
  const selectBotton = document.getElementById("voice-select")
  const pressBotton = document.querySelector('button')
  const img = document.querySelector('img')
  const textarea = document.getElementById("text-to-speak")
 
  const synth = window.speechSynthesis;
  let voices = []; // 用来存放获取到的声音数组

  function populateVoiceList() {
  voices = synth.getVoices(); // 演员到齐了，获取名单

  for (let i = 0; i < voices.length; i++) {
    const option = document.createElement('option');
    option.textContent = `${voices[i].name} (${voices[i].lang})`;

    // 把声音的名字存到 data 属性里，方便后面查找
    option.setAttribute('data-name', voices[i].name);
    option.setAttribute('data-lang', voices[i].lang);

    selectBotton.appendChild(option);
  }
}

// 核心：监听声音加载完成的事件
if (synth.onvoiceschanged !== undefined) {
  synth.onvoiceschanged = populateVoiceList;
}

  
}
