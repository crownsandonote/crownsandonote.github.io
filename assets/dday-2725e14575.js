/* 살림육아랩 — 이번 주 마감 D-Day 보드 (/dday/)
   data/dday.json 의 항목을 오늘(Asia/Seoul) 기준으로 계산해 보여줍니다. */
(function () {
  "use strict";

  var board = document.getElementById("dday-board");
  if (!board) return;

  var MS_DAY = 86400000;
  var activeCat = "all";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function seoulKey(date) {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(date);
    } catch (e) {
      var d = new Date(date.getTime() + 9 * 3600000);
      return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
    }
  }

  /* 오늘·마감일을 서울 날짜 자정 기준으로 비교한다. */
  function statusOf(item, now) {
    now = now || new Date();
    var deadline = new Date(item.deadline);
    var days = Math.round(
      (Date.parse(seoulKey(deadline) + "T00:00:00+09:00") - Date.parse(seoulKey(now) + "T00:00:00+09:00")) / MS_DAY
    );
    var label = days === 0 ? "D-DAY" : (days > 0 ? "D-" + days : "마감");
    if (deadline.getTime() < now.getTime()) {
      return { key: "closed", label: "마감", days: days, rank: 2 };
    }
    if (days <= 3) {
      return { key: "imminent", label: label, days: days, rank: 0 };
    }
    return { key: "open", label: label, days: days, rank: 1 };
  }

  function deadlineText(item) {
    var d = new Date(item.deadline);
    var day;
    try {
      day = new Intl.DateTimeFormat("ko-KR", {
        timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric", weekday: "short"
      }).format(d);
    } catch (e) {
      day = seoulKey(d);
    }
    var hh, mm;
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", hour12: false
      }).format(d);
      hh = parts.slice(0, 2);
      mm = parts.slice(3, 5);
    } catch (e) {
      hh = "23";
      mm = "59";
    }
    return (hh === "23" && mm === "59") ? day : day + " " + hh + ":" + mm;
  }

  function catLabel(key) {
    var list = (data && data.categories) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].key === key) return list[i].label;
    }
    return "기타";
  }

  function cardHtml(item, now) {
    var state = statusOf(item, now);
    var isExternal = /^https?:/i.test(item.link || "");
    var linkAttrs = isExternal ? ' target="_blank" rel="noopener"' : "";
    return '<article class="dday-card is-' + state.key + '">' +
      '<div class="dday-top">' +
        '<span class="dday-cat">' + escapeHtml(catLabel(item.category)) + "</span>" +
        '<span class="dday-badge is-' + state.key + '">' + escapeHtml(state.label) + "</span>" +
      "</div>" +
      '<h2 class="dday-title">' + escapeHtml(item.title) + "</h2>" +
      '<p class="dday-summary">' + escapeHtml(item.summary) + "</p>" +
      '<dl class="dday-meta">' +
        "<div><dt>대상</dt><dd>" + escapeHtml(item.target) + "</dd></div>" +
        "<div><dt>마감</dt><dd>" + escapeHtml(deadlineText(item)) + "</dd></div>" +
      "</dl>" +
      '<div class="dday-foot">' +
        '<a class="dday-link" href="' + escapeHtml(item.link) + '"' + linkAttrs + ">" +
          escapeHtml(item.link_label || "공식 안내 열기") + ' <span aria-hidden="true">↗</span></a>' +
        '<span class="dday-source">' + escapeHtml(item.source) + "</span>" +
      "</div>" +
    "</article>";
  }

  function countsFor(items) {
    var counts = { all: items.length };
    items.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }

  function renderFilters() {
    var host = document.getElementById("dday-filters");
    if (!host) return;
    var items = data.items || [];
    var counts = countsFor(items);
    var cats = data.categories || [{ key: "all", label: "전체" }];
    host.innerHTML = cats.map(function (cat) {
      var n = counts[cat.key] || 0;
      return '<button type="button" class="board-filter" data-cat="' + escapeHtml(cat.key) + '"' +
        ' aria-pressed="' + (cat.key === activeCat ? "true" : "false") + '">' +
        escapeHtml(cat.label) + '<span class="count">' + n + "</span></button>";
    }).join("");
    Array.prototype.forEach.call(host.querySelectorAll(".board-filter"), function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-cat") || "all";
        Array.prototype.forEach.call(host.querySelectorAll(".board-filter"), function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderList();
      });
    });
  }

  function renderList() {
    var now = new Date();
    var host = document.getElementById("dday-list");
    var empty = document.getElementById("board-empty");
    if (!host) return;
    var items = (data.items || []).slice();
    items.sort(function (a, b) {
      var sa = statusOf(a, now);
      var sb = statusOf(b, now);
      if (sa.rank !== sb.rank) return sa.rank - sb.rank;
      if (sa.days !== sb.days) return sa.days - sb.days;
      return String(a.title).localeCompare(String(b.title), "ko");
    });
    if (activeCat !== "all") {
      items = items.filter(function (item) { return item.category === activeCat; });
    }
    host.innerHTML = items.map(function (item) { return cardHtml(item, now); }).join("");
    if (empty) empty.hidden = items.length > 0;

    var todayEl = document.getElementById("board-today");
    if (todayEl) {
      try {
        todayEl.textContent = new Intl.DateTimeFormat("ko-KR", {
          timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric", weekday: "short"
        }).format(now);
      } catch (e) {
        todayEl.textContent = seoulKey(now);
      }
    }
    var countEl = document.getElementById("board-count");
    if (countEl) countEl.textContent = String((data.items || []).length);
  }

  function start() {
    renderFilters();
    renderList();
  }

  // 테스트·검증용: 날짜를 바꿔 상태 계산을 확인할 수 있게 노출한다.
  window.ddayStatus = statusOf;

  var seedEl = document.getElementById("dday-seed");
  var data = null;

  if (seedEl && seedEl.textContent.trim()) {
    try {
      data = JSON.parse(seedEl.textContent);
    } catch (e) {
      data = null;
    }
  }

  if (data) {
    start();
    return;
  }

  // 인라인 데이터가 없으면 같은 사이트의 JSON을 불러온다.
  fetch("/data/dday.json", { cache: "no-cache" })
    .then(function (res) { return res.ok ? res.json() : Promise.reject(res.status); })
    .then(function (json) { data = json; start(); })
    .catch(function () {
      board.innerHTML = '<p class="board-empty">마감 목록을 불러오지 못했습니다. 새로고침해 주세요.</p>';
    });
})();
