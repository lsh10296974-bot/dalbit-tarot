const deck = [
  {name:"연인",symbol:"♡",image:"cards/lovers.webp",meaning:"마음의 연결과 선택",love:"서로의 마음을 솔직하게 확인할수록 관계가 깊어질 수 있어요."},
  {name:"별",symbol:"✧",image:"cards/star.webp",meaning:"희망과 회복",love:"조급함을 내려놓으면 희망을 다시 발견할 수 있어요."},
  {name:"달",symbol:"☾",image:"cards/moon.webp",meaning:"불확실함과 직감",love:"상대의 행동을 추측하기보다 사실과 내 감정을 구분해 보세요."},
  {name:"태양",symbol:"☼",image:"cards/sun.webp",meaning:"기쁨과 긍정",love:"밝고 솔직한 표현이 관계에 좋은 온기를 더할 수 있어요."},
  {name:"절제",symbol:"⚖",image:"cards/temperance.webp",meaning:"균형과 인내",love:"서로의 속도를 존중하고 작은 대화를 이어가는 것이 중요해요."},
  {name:"힘",symbol:"♌",image:"cards/strength.webp",meaning:"용기와 다정함",love:"상대를 바꾸려 하기보다 차분한 용기로 마음을 전해 보세요."},
  {name:"은둔자",symbol:"☽",image:"cards/hermit.webp",meaning:"성찰과 거리두기",love:"잠시 혼자 생각하는 시간이 관계를 더 선명하게 해줄 수 있어요."},
  {name:"운명의 수레바퀴",symbol:"✺",image:"cards/wheel.webp",meaning:"변화와 새로운 흐름",love:"상황은 달라질 수 있어요. 변화에 열린 태도를 가져보세요."},
  {name:"여황제",symbol:"❀",image:"cards/empress.webp",meaning:"애정과 풍요",love:"스스로를 아끼는 마음이 건강한 사랑의 바탕이 됩니다."}
];
let topic = "연애운";
let lastReading = "";
document.querySelectorAll(".choice").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".choice").forEach(b => b.classList.remove("active"));
  btn.classList.add("active"); topic = btn.dataset.topic;
}));
document.getElementById("draw").addEventListener("click", () => {
  const question = document.getElementById("question").value.trim();
  if (!question) { alert("궁금한 질문을 먼저 적어주세요."); document.getElementById("question").focus(); return; }
  const picked = [...deck].sort(() => Math.random() - .5).slice(0,3);
  document.getElementById("cards").innerHTML = picked.map((c,i) =>
    `<article class="tarot-card reveal" style="--card-order:${i}"><img class="tarot-art" src="${c.image}" alt="${c.name} 타로 카드 그림"><strong>${c.name}</strong><small>${["현재의 흐름","마주한 과제","조언"][i]}</small></article>`
  ).join("");
  const topicText = {
    "연애운":"새로운 인연을 기다리거나 현재 관계를 돌아보는 시기라면, 나의 마음을 먼저 살피는 것이 좋아요.",
    "재회운":"재회는 한 사람의 바람만으로 결정되지 않아요. 과거의 문제를 이해하고 서로 달라질 준비가 되었는지 살펴보세요.",
    "짝사랑":"상대의 마음을 단정하지 말고 부담 없는 대화부터 시작해 보세요. 나 자신의 일상과 행복도 놓치지 마세요."
  };
  const body = picked.map((c,i)=>`${["① 현재의 흐름","② 마주한 과제","③ 마음을 위한 조언"][i]} — ${c.name}: ${c.love}`).join("\n\n");
  lastReading = `달빛타로 · ${topic}\n질문: ${question}\n\n${body}\n\n종합 메시지\n${topicText[topic]}\n\n이 리딩은 자기성찰과 재미를 위한 참고 콘텐츠입니다.`;
  document.getElementById("reading-title").textContent = `${topic} 리딩`;
  document.getElementById("reading-text").textContent = `${body}\n\n종합 메시지\n${topicText[topic]}`;
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("result").scrollIntoView({behavior:"smooth",block:"start"});
});
document.getElementById("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(lastReading); alert("상담 결과를 복사했어요."); }
  catch { alert("브라우저에서 복사를 허용하지 않았어요. 결과를 길게 눌러 복사해 주세요."); }
});
