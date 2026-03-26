// =========================================================
// 占卜結果資料 - 方便自行修改主題與內容
// =========================================================
const fortunes = [
  {
    type: "🌞 工作運勢 - 大吉",
    desc: "今天的工作充滿靈感，任務如流水般順利完成。",
    end: "把握機會，讓事業更上一層樓！"
  },
  {
    type: "💼 工作運勢 - 小吉",
    desc: "雖有小阻礙，但只要保持耐心，最終會迎刃而解。",
    end: "別急，慢慢來，成功就在眼前。"
  },
  {
    type: "📚 學業運勢 - 大吉",
    desc: "學習效率爆表，掌握重點，成績飆升。",
    end: "持續努力，未來可期！"
  },
  {
    type: "📖 學業運勢 - 小吉",
    desc: "需要多花點時間整理筆記，別讓細節漏掉。",
    end: "細心是成功的關鍵。"
  },
  {
    type: "❤️ 愛情運勢 - 大吉",
    desc: "甜蜜氛圍濃厚，單身有機會遇見心儀對象。",
    end: "勇敢表達，愛情會開花結果！"
  },
  {
    type: "💔 愛情運勢 - 小吉",
    desc: "溝通稍有誤會，耐心聆聽能化解矛盾。",
    end: "用心去理解，感情會更穩固。"
  },
  {
    type: "💰 金錢運勢 - 大吉",
    desc: "投資有佳回報，財務狀況明朗。",
    end: "理性規劃，財富會持續增長。"
  },
  {
    type: "💸 金錢運勢 - 小吉",
    desc: "開支稍多，建議做好預算控制。",
    end: "節制消費，未來更安心。"
  },
  {
    type: "🌟 全面運勢 - 大吉",
    desc: "今天是全方位的好日子，事事順心。",
    end: "把握當下，創造美好回憶！"
  },
  {
    type: "🌙 全面運勢 - 小吉",
    desc: "雖有波折，但只要保持正向思考，皆能化解。",
    end: "保持微笑，困難也會變輕鬆。"
  }
];

// =========================================================
// 以下為互動邏輯，通常不需修改
// =========================================================

const drawBtn = document.getElementById('drawBtn');
const againBtn = document.getElementById('againBtn');
const resultSection = document.getElementById('resultSection');
const typeEl = document.getElementById('fortuneType');
const descEl = document.getElementById('fortuneDesc');
const endEl = document.getElementById('fortuneEnd');

function getRandomFortune() {
  const idx = Math.floor(Math.random() * fortunes.length);
  return fortunes[idx];
}

function showResult() {
  const f = getRandomFortune();
  typeEl.textContent = f.type;
  descEl.textContent = f.desc;
  endEl.textContent = f.end;

  resultSection.classList.remove('hidden');
  drawBtn.classList.add('hidden');
}

function reset() {
  resultSection.classList.add('hidden');
  drawBtn.classList.remove('hidden');
}

drawBtn.addEventListener('click', showResult);
againBtn.addEventListener('click', reset);
