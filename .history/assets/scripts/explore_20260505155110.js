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

  pressBotton.addEventListener('click', () => {
  // 1. 创建“剧本”（Utterance）
  const utterThis = new SpeechSynthesisUtterance(textarea.value);

  // 2. 找到用户选中的声音
  const selectedOption = selectBotton.selectedOptions[0].getAttribute('data-name');
  for (let i = 0; i < voices.length; i++) {
    if (voices[i].name === selectedOption) {
      utterThis.voice = voices[i]; // 指定配音演员
    }
  }

  // 3. 说话时的表情管理
  // 开始说时：张嘴
  utterThis.onstart = () => {
    img.src = 'assets/images/smiling-open.png';
  };
  // 说完后：闭嘴
  utterThis.onend = () => {
    img.src = 'assets/images/smiling.png';
  };

  // 4. 让导演开拍
  synth.speak(utterThis);
});
}
