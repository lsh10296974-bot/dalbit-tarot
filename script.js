
const deck = [
  {name:"연인",image:"./cards/lovers.webp",meaning:"마음의 연결과 선택",love:"서로의 마음을 솔직하게 확인할수록 관계가 깊어질 수 있어요."},
  {name:"별",image:"./cards/star.webp",meaning:"희망과 회복",love:"조급함을 내려놓으면 희망을 다시 발견할 수 있어요."},
  {name:"달",image:"./cards/moon.webp",meaning:"불확실함과 직감",love:"상대의 행동을 추측하기보다 사실과 내 감정을 구분해 보세요."},
  {name:"태양",image:"./cards/sun.webp",meaning:"기쁨과 긍정",love:"밝고 솔직한 표현이 관계에 좋은 온기를 더할 수 있어요."},
  {name:"절제",image:"./cards/temperance.webp",meaning:"균형과 인내",love:"서로의 속도를 존중하고 작은 대화를 이어가는 것이 중요해요."},
  {name:"힘",image:"./cards/strength.webp",meaning:"용기와 다정함",love:"상대를 바꾸려 하기보다 차분한 용기로 마음을 전해 보세요."},
  {name:"은둔자",image:"./cards/hermit.webp",meaning:"성찰과 거리두기",love:"잠시 혼자 생각하는 시간이 관계를 더 선명하게 해줄 수 있어요."},
  {name:"운명의 수레바퀴",image:"./cards/wheel.webp",meaning:"변화와 새로운 흐름",love:"상황은 달라질 수 있어요. 변화에 열린 태도를 가져보세요."},
  {name:"여황제",image:"./cards/empress.webp",meaning:"애정과 풍요",love:"스스로를 아끼는 마음이 건강한 사랑의 바탕이 됩니다."}
];

const positions = ["과거", "현재", "미래"];

const topicText = {
  "연애운":"새로운 인연을 기다리거나 현재 관계를 돌아보는 시기라면, 나의 마음을 먼저 살피는 것이 좋아요.",
  "재회운":"재회는 한 사람의 바람만으로 결정되지 않아요. 과거의 문제를 이해하고 서로 달라질 준비가 되었는지 살펴보세요.",
  "짝사랑":"상대의 마음을 단정하지 말고 부담 없는 대화부터 시작해 보세요. 나 자신의 일상과 행복도 놓치지 마세요."
};

let topic = "연애운";
let chosenSlots = [];
let selectedCards = [];
let flippedCards = new Set();
let lastReading = "";
let revealed = false;
let readingFinished = false;

document.querySelectorAll(".choice").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".choice").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    topic = btn.dataset.topic;
  });
});

const result = document.getElementById("result");
const spread = document.getElementById("spread");
const revealButton = document.getElementById("reveal");
const reading = document.getElementById("reading");
const copyButton = document.getElementById("copy");
const resetButton = document.getElementById("reset");

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updatePickStatus() {
  document.getElementById("pick-count").textContent =
    `선택한 카드 ${chosenSlots.length} / 3`;

  revealButton.disabled = chosenSlots.length !== 3 || revealed;

  const hint = document.getElementById("pick-hint");

  if (readingFinished) {
    hint.textContent = "세 장의 카드가 모두 공개됐어요. 아래에서 해석을 확인하세요.";
  } else if (revealed) {
    hint.textContent = `카드를 하나씩 뒤집어 보세요. ${flippedCards.size} / 3장 공개 완료`;
  } else {
  hint.textContent = chosenSlots.length === 0
  ? "첫 번째 카드를 선택해 주세요. (과거)"
  : chosenSlots.length === 1
  ? "좋아요! 두 번째 카드를 선택해 주세요. (현재)"
  : "마지막 세 번째 카드를 선택해 주세요. (미래)";
}

function renderSpread() {
  spread.innerHTML = Array.from({length:12}, (_, index) => {
    const selectedIndex = chosenSlots.indexOf(index);

    if (revealed && selectedIndex !== -1) {
      const card = selectedCards[selectedIndex];

      return `
        <button class="tarot-card selected-card" type="button"
          data-selected="${selectedIndex}">
          <span class="card-inner">
            <span class="card-face card-back">
              <span class="back-moon">☾</span>
              <span class="back-title">DALBIT TAROT</span>
              <span class="back-stars">✦　✧　✦</span>
            </span>
            <span class="card-face card-front">
              <img class="tarot-art" src="${card.image}" alt="${card.name}"
                onerror="this.alt='이미지를 불러오지 못했습니다';this.style.display='none'">
              <strong>${card.name}</strong>
              <small>${positions[selectedIndex]}</small>
            </span>
          </span>
        </button>`;
    }

    const disabled = revealed || (chosenSlots.length >= 3 && selectedIndex === -1);

    return `
      <button class="pick-card ${selectedIndex !== -1 ? "picked" : ""} ${revealed ? "not-picked" : ""}"
        type="button" data-slot="${index}" ${disabled ? "disabled" : ""}>
        <span class="pick-card-inner">
          <span class="back-moon">☾</span>
          <span class="back-title">DALBIT TAROT</span>
          <span class="back-stars">✦　✧　✦</span>
          ${selectedIndex !== -1 ? `<span class="pick-number">${selectedIndex + 1}</span>` : ""}
        </span>
      </button>`;
  }).join("");

  spread.querySelectorAll(".pick-card").forEach(button => {
    button.addEventListener("click", () => {
      const slot = Number(button.dataset.slot);
      const index = chosenSlots.indexOf(slot);

      if (index >= 0) chosenSlots.splice(index, 1);
      else if (chosenSlots.length < 3) chosenSlots.push(slot);

      renderSpread();
      updatePickStatus();
    });
  });

  spread.querySelectorAll(".selected-card").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.selected);

      if (readingFinished) return;

      if (flippedCards.has(index)) {
        flippedCards.delete(index);
        button.classList.remove("flipped");
      } else {
        flippedCards.add(index);
        button.classList.add("flipped");
      }

      updatePickStatus();

      if (flippedCards.size === 3) {
        finishReading();
      }
    });
  });
}

function finishReading() {
  if (readingFinished) return;

  readingFinished = true;

  const question = document.getElementById("question").value.trim();

  const body = selectedCards.map((card, i) =>
    `${i + 1}. ${positions[i]} — ${card.name} (${card.meaning}): ${card.love}`
  ).join("\n\n");

  lastReading = `달빛타로 · ${topic}\n질문: ${question}\n\n${body}\n\n종합 메시지\n${topicText[topic]}`;

  document.getElementById("reading-title").textContent = `${topic} 리딩`;
  document.getElementById("reading-text").textContent =
    `${body}\n\n종합 메시지\n${topicText[topic]}`;

  reading.classList.remove("hidden");
  copyButton.classList.remove("hidden");
  resetButton.classList.remove("hidden");

  updatePickStatus();

  setTimeout(() => {
    reading.scrollIntoView({behavior:"smooth", block:"start"});
  }, 300);
}

document.getElementById("draw").addEventListener("click", () => {
  const question = document.getElementById("question").value.trim();

  if (!question) {
    alert("궁금한 질문을 먼저 적어주세요.");
    return;
  }

  chosenSlots = [];
  selectedCards = [];
  flippedCards = new Set();
  lastReading = "";
  revealed = false;
  readingFinished = false;

  reading.classList.add("hidden");
  copyButton.classList.add("hidden");
  resetButton.classList.add("hidden");
  revealButton.classList.remove("hidden");
  document.getElementById("pick-count").classList.remove("hidden");

  renderSpread();
  updatePickStatus();

  result.classList.remove("hidden");
  result.scrollIntoView({behavior:"smooth"});
});

revealButton.addEventListener("click", () => {
  if (chosenSlots.length !== 3 || revealed) return;

  selectedCards = shuffle(deck).slice(0, 3);
  revealed = true;

  renderSpread();
  updatePickStatus();

  revealButton.classList.add("hidden");
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(lastReading);
    alert("상담 결과를 복사했어요.");
  } catch {
    alert("복사가 되지 않았어요.");
  }
});

resetButton.addEventListener("click", () => {
  chosenSlots = [];
  selectedCards = [];
  flippedCards = new Set();
  revealed = false;
  readingFinished = false;
  lastReading = "";

  reading.classList.add("hidden");
  copyButton.classList.add("hidden");
  resetButton.classList.add("hidden");
  revealButton.classList.remove("hidden");

  renderSpread();
  updatePickStatus();
});
