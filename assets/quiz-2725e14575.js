/* 살림육아랩 — 우리 집 시성비 가습기 10초 진단 (/quiz/)
   근거: 한국소비자원 비교공감 제2025-18호 가습기 품질비교 시험(13개 제품),
   가습방식별 주의사항, 공기청정기 구입요령. 수치는 블로그 글
   /posts/2026/12/humidifier-airpurifier-guide-2026/ 에 정리한 값입니다. */
(function () {
  "use strict";

  var root = document.getElementById("quiz");
  if (!root) return;

  var TYPE_ORDER = ["evaporative", "ultrasonic", "heating", "hybrid"];

  var QUESTIONS = [
    {
      q: "가습기를 놓을 공간은?",
      hint: "벽 없이 이어져 있으면 두 면적을 합쳐서 생각하세요.",
      opts: [
        { label: "아이 방·서재처럼 좁은 방 (10㎡ 이하)", add: { ultrasonic: 2, evaporative: 1 } },
        { label: "침실 위주 중간 크기 (10~20㎡)", add: { evaporative: 2, ultrasonic: 1 } },
        { label: "거실까지 넓게 (20㎡ 이상)", add: { hybrid: 2, heating: 1 } }
      ]
    },
    {
      q: "집에 있는 아이는?",
      hint: "가열식은 증기가 99℃까지 올라갑니다. 아이 손이 닿는 위치라면 중요해요.",
      opts: [
        { label: "돌 전~4세, 손이 닿는 낮은 곳에 둔다", add: { evaporative: 2, ultrasonic: 1 } },
        { label: "5~7세, 높은 곳에 둘 수 있다", add: { heating: 2, hybrid: 1 } },
        { label: "초등학생 이상", add: { hybrid: 2, heating: 1 } },
        { label: "아이 없이 어른만 산다", add: { ultrasonic: 2, hybrid: 1 } }
      ]
    },
    {
      q: "자는 동안 소리에 예민한가요?",
      hint: "침실에서 같이 잔다면 소음이 결정적입니다.",
      opts: [
        { label: "예민하다. 같은 방에서 잔다", add: { ultrasonic: 2, evaporative: 1 } },
        { label: "보통이다. 다른 방에 둔다", add: { heating: 2, hybrid: 1 } }
      ]
    },
    {
      q: "관리와 유지비, 어느 쪽이 더 중요하세요?",
      hint: "소비자원 시험에서 연간 유지비는 제품에 따라 40배 넘게 차이 났습니다.",
      opts: [
        { label: "유지비를 최대한 아끼고 싶다", add: { ultrasonic: 2, evaporative: 1 } },
        { label: "위생·성능이면 돈을 더 쓸 수 있다", add: { heating: 2, hybrid: 1 } },
        { label: "물 세척은 매일 할 수 있다", add: { ultrasonic: 2, evaporative: 1 } },
        { label: "필터 갈아 끼우는 쪽이 편하다", add: { evaporative: 2, hybrid: 1 } }
      ]
    },
    {
      q: "한 대로 넓게 쓰고 싶나요?",
      hint: "가습량은 제품에 따라 182~606ml/h로 3.3배 차이가 납니다.",
      opts: [
        { label: "한 대로 거실까지 넓게", add: { hybrid: 2, heating: 1 } },
        { label: "방마다 작게, 필요한 곳에만", add: { ultrasonic: 2, evaporative: 1 } }
      ]
    }
  ];

  var RESULTS = {
    ultrasonic: {
      name: "초음파식",
      tagline: "조용하고 유지비 낮은 ‘가성비·정숙’ 타입",
      cost: "3년 약 1만 4천~1만 9천 원",
      costNote: "소비자원 시험 제품의 연간 유지관리비 4,640~6,420원을 3년으로 계산한 값입니다. 전기요금만 들어가고 필터값이 없습니다. (가을·겨울 6개월, 하루 8시간, 1kWh 160원 가정)",
      pros: [
        "소음이 가장 낮은 편이라 같은 방에서 자도 부담이 적습니다.",
        "소비전력이 20~40W대로 전기요금 부담이 작습니다.",
        "필터가 없어 소모품비가 거의 들지 않습니다."
      ],
      cons: [
        "세척을 소홀히 하면 물속 미생물이 그대로 공기 중으로 나갑니다.",
        "제품별 가습량 차이가 커서(시험 제품 최대 267ml/h) 넓은 공간에는 약할 수 있습니다."
      ],
      warn: "매일 남은 물을 버리고 분사구를 닦고, 주 1회 식초·구연산으로 물통을 세척하세요. <strong>물통에 살균제·락스·향료는 절대 넣지 않습니다.</strong> 미끈한 물때가 보이면 이미 세균이 자란 신호입니다."
    },
    heating: {
      name: "가열식",
      tagline: "끓여서 내보내는 ‘위생 확실·화상 주의’ 타입",
      cost: "3년 약 22만~27만 원",
      costNote: "소비자원 시험 제품의 연간 유지관리비 72,750~91,070원을 3년으로 계산한 값입니다. 전기요금 비중이 큽니다. (가을·겨울 6개월, 하루 8시간, 1kWh 160원 가정)",
      pros: [
        "물을 끓여 수증기를 내보내 세균 걱정이 상대적으로 적습니다.",
        "가습량이 큰 편(시험 제품 최대 499ml/h)이라 건조한 방에 빠르게 습기를 올립니다."
      ],
      cons: [
        "전기요금 때문에 유지비가 초음파식의 10배 이상입니다.",
        "물이 끓는 소리로 52~55dB 정도 나고, 증기 온도가 99℃입니다."
      ],
      warn: "2024년 소비자원 조사에서 가열식 21개 제품 모두 넘어졌을 때 뜨거운 물이 쏟아졌습니다. <strong>아이 손이 닿지 않는 높은 곳</strong>에 두고, 코드에 걸리지 않게 하고, 전원을 끄고 식은 뒤에 물을 갈아 주세요."
    },
    evaporative: {
      name: "기화식",
      tagline: "필터로 날려보내는 ‘사계절·저소음’ 타입",
      cost: "3년 약 1만 6천~32만 원",
      costNote: "시험 제품의 연간 유지관리비가 5,330~108,330원으로 제품 편차가 큽니다. 필터값과 교체 주기가 유지비를 좌우합니다. (가을·겨울 6개월, 하루 8시간, 1kWh 160원 가정)",
      pros: [
        "물속 세균이 그대로 분사되지 않고 필터를 거쳐 증발합니다.",
        "팬 소음만 있어 끓는 소리가 없고, 가습량도 큰 편(시험 제품 최대 433ml/h)입니다.",
        "유지비가 낮은 제품을 고르면 초음파식과 비슷한 수준까지 내려갑니다."
      ],
      cons: [
        "필터 교체가 필수라 제품에 따라 유지비가 급격히 올라갑니다.",
        "팬 소음이 있고, 필터를 방치하면 냄새와 성능 저하가 옵니다."
      ],
      warn: "필터가 변색되거나 냄새가 나면 주기와 관계없이 교체하세요. 2026년 7월 소비자원 시험에서 호환필터 20종의 실제 성능은 표시 대비 68~107% 수준이었습니다. <strong>가능하면 정품 필터</strong>를 쓰세요."
    },
    hybrid: {
      name: "복합식",
      tagline: "가열+분사 ‘대용량 올인원’ 타입",
      cost: "3년 약 4만 7천~57만 원",
      costNote: "시험 제품의 연간 유지관리비가 15,780~189,290원으로 네 방식 중 편차가 가장 큽니다. 제품을 고를 때 유지비를 꼭 확인하세요. (가을·겨울 6개월, 하루 8시간, 1kWh 160원 가정)",
      pros: [
        "시험 제품 중 가습량이 가장 많아(최대 606ml/h) 넓은 거실에 유리합니다.",
        "가열 과정이 더해져 위생 관리가 비교적 안정적입니다.",
        "한 대로 가습과 청정을 함께 하는 겸용 제품이 많습니다."
      ],
      cons: [
        "제품별 성능·유지비 차이가 가장 커서 고르기 어렵습니다.",
        "소음이 중간 수준이고, 유지비가 높은 제품은 3년에 50만 원을 넘습니다."
      ],
      warn: "가습·청정 겸용은 두 면적이 다릅니다. 소비자원 시험에서 한 제품은 가습면적 42.9㎡인데 청정면적은 17.5㎡였습니다. <strong>좁은 쪽에 맞춰 공간을 정하세요.</strong>"
    }
  };

  var scores = { ultrasonic: 0, heating: 0, evaporative: 0, hybrid: 0 };
  var picks = [];
  var step = 0;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function reset() {
    scores = { ultrasonic: 0, heating: 0, evaporative: 0, hybrid: 0 };
    picks = [];
    step = 0;
  }

  function progressWidth() {
    return Math.round(((step + 1) / QUESTIONS.length) * 100);
  }

  function renderQuestion() {
    var item = QUESTIONS[step];
    var opts = item.opts.map(function (opt, i) {
      return '<button type="button" class="quiz-opt" data-index="' + i + '">' +
        '<span class="num" aria-hidden="true">' + (i + 1) + "</span>" +
        "<span>" + esc(opt.label) + "</span></button>";
    }).join("");
    var back = step > 0 ? '<button type="button" class="quiz-back" id="quiz-back">← 이전 질문</button>' : "";
    root.innerHTML =
      '<div class="quiz-card">' +
        '<div class="quiz-top"><span>Q' + (step + 1) + "</span>" +
          '<span class="quiz-step-now">' + (step + 1) + " / " + QUESTIONS.length + "</span></div>" +
        '<div class="quiz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progressWidth() + '">' +
          '<i style="width:' + progressWidth() + '%"></i></div>' +
        '<h2 class="quiz-q">' + esc(item.q) + "</h2>" +
        '<p class="quiz-hint">' + esc(item.hint) + "</p>" +
        '<div class="quiz-opts">' + opts + "</div>" +
        back +
      "</div>";

    Array.prototype.forEach.call(root.querySelectorAll(".quiz-opt"), function (btn) {
      btn.addEventListener("click", function () {
        choose(Number(btn.getAttribute("data-index")));
      });
    });
    var backBtn = document.getElementById("quiz-back");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        if (step === 0) return;
        step -= 1;
        var last = picks.pop();
        if (last) {
          Object.keys(last).forEach(function (key) {
            scores[key] = (scores[key] || 0) - last[key];
          });
        }
        renderQuestion();
      });
    }
  }

  function choose(index) {
    var opt = QUESTIONS[step].opts[index];
    if (!opt) return;
    Object.keys(opt.add).forEach(function (key) {
      scores[key] = (scores[key] || 0) + opt.add[key];
    });
    picks.push(opt.add);
    if (step < QUESTIONS.length - 1) {
      step += 1;
      renderQuestion();
    } else {
      renderResult();
    }
  }

  function winner() {
    var best = TYPE_ORDER[0];
    TYPE_ORDER.forEach(function (key) {
      if ((scores[key] || 0) > (scores[best] || 0)) best = key;
    });
    return best;
  }

  function distribution(winnerKey) {
    var total = 0;
    TYPE_ORDER.forEach(function (k) { total += (scores[k] || 0); });
    if (!total) total = 1;
    var rows = TYPE_ORDER.slice()
      .filter(function (k) { return k === winnerKey || (scores[k] || 0) > 0; })
      .sort(function (a, b) {
        return (scores[b] || 0) - (scores[a] || 0);
      });
    return rows.map(function (k) {
      var pct = Math.round(((scores[k] || 0) / total) * 100);
      var name = esc(RESULTS[k].name);
      return "<li>" + (k === winnerKey ? "<strong>" + name + "</strong>" : name) + " " + pct + "%</li>";
    }).join("");
  }

  function renderResult() {
    var key = winner();
    var r = RESULTS[key];
    var others = TYPE_ORDER.filter(function (k) { return k !== key && (scores[k] || 0) > 0; });
    var fit = distribution(key);
    var fitBlock = others.length
      ? '<div class="r-block"><h3>답변 분포</h3><ul class="r-list cons">' + fit + "</ul>" +
        '<p class="quiz-hint" style="margin:8px 0 0">가장 높은 비중의 방식이 진단 결과입니다.</p></div>'
      : "";
    root.innerHTML =
      '<div class="quiz-card">' +
        '<div class="quiz-result">' +
          '<span class="r-badge">진단 결과</span>' +
          '<h2 class="r-title">' + esc(r.tagline) + "</h2>" +
          '<p class="r-tagline">우리 집 기준으로는 <strong>' + esc(r.name) + "</strong>이 가장 잘 맞습니다. " +
            "아래 3년 유지비와 주의사항을 먼저 확인하세요.</p>" +
          '<dl class="r-cost"><dt>3년 예상 유지비</dt><dd>' + esc(r.cost) + "</dd>" +
            "<p>" + esc(r.costNote) + "</p></dl>" +
          '<div class="r-block"><h3>이 방식이 맞는 이유</h3>' +
            '<ul class="r-list pros">' + r.pros.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
          '<div class="r-block"><h3>아쉬운 점</h3>' +
            '<ul class="r-list cons">' + r.cons.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
          '<p class="r-warn">' + r.warn + "</p>" +
          fitBlock +
          '<div class="quiz-actions">' +
            '<a class="btn btn-primary" href="/posts/2026/12/humidifier-airpurifier-guide-2026/">근거가 된 글 읽기</a>' +
            '<button type="button" class="btn btn-ghost" id="quiz-copy">링크 복사</button>' +
            '<button type="button" class="btn btn-ghost" id="quiz-retry">다시 진단</button>' +
          "</div>" +
          '<p class="quiz-copy-note" id="quiz-copy-note" role="status"></p>' +
        "</div>" +
      "</div>" +
      '<p class="quiz-source">수치는 한국소비자원 비교공감 제2025-18호 가습기 품질비교 시험(초음파 4·가열 3·복합 3·기화 3개 제품)과 가습방식별 주의사항을 기준으로 했습니다. 같은 방식 안에서도 제품 차이가 크니, 구매 전 제품 라벨의 가습량(ml/h)과 가습면적을 확인하세요.</p>';

    var retry = document.getElementById("quiz-retry");
    if (retry) {
      retry.addEventListener("click", function () {
        reset();
        renderQuestion();
      });
    }
    var copy = document.getElementById("quiz-copy");
    if (copy) {
      copy.addEventListener("click", function () { copyLink(); });
    }
    try {
      window.scrollTo({ top: root.getBoundingClientRect().top + window.pageYOffset - 90, behavior: "smooth" });
    } catch (e) {}
  }

  function copyLink() {
    var note = document.getElementById("quiz-copy-note");
    var url = window.location.origin + window.location.pathname;
    function done() {
      if (note) note.textContent = "링크를 복사했어요. 붙여넣기로 공유해 보세요.";
    }
    function fail() {
      if (note) note.textContent = "복사가 막혔어요. 주소창의 주소를 복사해 주세요.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(function () { legacyCopy(url, done, fail); });
    } else {
      legacyCopy(url, done, fail);
    }
  }

  function legacyCopy(text, done, fail) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "readonly");
      area.style.position = "absolute";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      ok ? done() : fail();
    } catch (e) {
      fail();
    }
  }

  reset();
  renderQuestion();
})();
