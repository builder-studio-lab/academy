/* ==========================================================================
   빌더스튜디오랩 아카데미 — 페이지 동작
   1) NOTICES     : 공지사항 데이터 (지금은 이 배열만 고치면 됩니다)
   2) 헤더 메뉴    : 모바일 토글
   3) 안내 영상    : 재생 버튼 → 영상 재생
   4) 신청 폼      : 검증 → Apps Script 전송 (교육/특강 구분 필드 포함)
   5) 스크롤 등장
   ========================================================================== */
(function () {
  "use strict";

  /* ── 1) 공지사항 ────────────────────────────────────────────────────────
     나중에 구글 시트로 바꿀 때는 아래 배열만 fetch 결과로 바꾸면 됩니다.
     각 항목: { tag, tagType: "notice" | "update" | "info", date, title, body, link, linkText, pinned }
  ------------------------------------------------------------------------ */
  var NOTICES = [
    {
      tag: "오픈 준비 중",
      tagType: "notice",
      date: "2026-12-11",
      title: "1시간 무료 오픈강의 · 온라인 원데이 2기 일정 곧 공개",
      body: "준비가 끝나는 대로 이곳과 알림 신청하신 연락처로 가장 먼저 안내드립니다. 확정 전에는 어떤 비용도 청구하지 않습니다.",
      pinned: true
    },
    {
      tag: "업데이트",
      tagType: "update",
      date: "2026-12-11",
      title: "Builder-a4u v9.6.1 — 무료 AI 워커 마법사 · 조직 레포 선택",
      body: "3분 세팅 마법사와 조직 저장소(builder-studio-lab) 연동이 들어갔습니다. 원데이 세미나 실습은 이 버전 기준으로 진행합니다.",
      pinned: false
    },
    {
      tag: "안내",
      tagType: "info",
      date: "2026-12-11",
      title: "강의 안내 영상 38초 공개 — 현직 택시기사 실전 스토리",
      body: "컴퓨터 앞에 앉지 않아도 되는 이유를 영상으로 먼저 확인하세요. 페이지 맨 위에서 바로 재생됩니다.",
      link: "#top",
      linkText: "안내 영상 보기",
      pinned: false
    }
  ];

  var noticeList = document.getElementById("noticeList");
  var strip = document.getElementById("noticeStrip");
  var stripText = document.getElementById("noticeStripText");

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function renderNotices() {
    if (!noticeList) return;
    var list = NOTICES.filter(function (n) { return n && n.title; });
    if (!list.length) return;

    noticeList.innerHTML = list.map(function (n) {
      var tagClass = "notice-card__tag" + (n.tagType && n.tagType !== "notice" ? " notice-card__tag--" + n.tagType : "");
      var pinClass = n.pinned ? " notice-card--pin" : "";
      var link = n.link
        ? '<a class="notice-card__link" href="' + esc(n.link) + '">' + esc(n.linkText || "자세히 보기") + ' <span aria-hidden="true">→</span></a>'
        : "";
      return (
        '<li class="notice-card' + pinClass + '">' +
          '<div class="notice-card__top">' +
            '<span class="' + tagClass + '">' + esc(n.tag || "공지") + '</span>' +
            '<span class="notice-card__date">' + esc(n.date || "") + '</span>' +
          '</div>' +
          '<p class="notice-card__title">' + esc(n.title) + '</p>' +
          (n.body ? '<p class="notice-card__body">' + esc(n.body) + '</p>' : "") +
          link +
        '</li>'
      );
    }).join("");
  }

  function renderStrip() {
    if (!strip || !stripText) return;
    var top = NOTICES.filter(function (n) { return n && n.title && n.pinned; })[0] ||
              NOTICES.filter(function (n) { return n && n.title; })[0];
    if (!top) return;
    stripText.textContent = "[" + (top.tag || "공지") + "] " + top.title;
    strip.hidden = false;
  }

  renderNotices();
  renderStrip();

  /* ── 2) 모바일 메뉴 ─────────────────────────────────────────────────── */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  var header = document.getElementById("siteHeader");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navToggle.setAttribute("aria-label", open ? "메뉴 열기" : "메뉴 닫기");
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ── 3) 안내 영상 ───────────────────────────────────────────────────── */
  var video = document.getElementById("introVideo");
  var videoCard = document.getElementById("videoCard");
  var videoPlay = document.getElementById("videoPlay");

  function syncVideoState() {
    if (!video || !videoCard) return;
    var playing = !video.paused && !video.ended;
    videoCard.classList.toggle("is-playing", playing);
  }

  if (video && videoCard) {
    if (videoPlay) {
      videoPlay.addEventListener("click", function () {
        video.controls = true;
        var p = video.play();
        if (p && p.catch) p.catch(function () { /* 자동재생 차단 시 컨트롤 사용 */ });
      });
    }
    video.addEventListener("play", syncVideoState);
    video.addEventListener("play", function () { videoCard.classList.add("is-started"); }, { once: true });
    video.addEventListener("pause", syncVideoState);
    video.addEventListener("ended", syncVideoState);
    syncVideoState();
  }

  /* ── 4) 신청 폼 ─────────────────────────────────────────────────────── */
  var form = document.getElementById("applyForm");
  if (form) {
    /* 상담 폼 Apps Script 웹앱 (기존 시트 `상담접수` 탭으로 저장 · 메일 알림) */
    var ENDPOINT = "https://script.google.com/macros/s/AKfycbwgVc_1su78VtToJaSlklBRM04ZcsIUftq6K_cLYjlFWM8D8hI0Isw4N9wCqSqu_ls5Gg/exec";

    var submitBtn = document.getElementById("af-submit");
    var statusEl = document.getElementById("applyStatus");
    var doneEl = document.getElementById("applyDone");
    var busy = false;
    var pending = null;

    function setStatus(state, msg) {
      if (!statusEl) return;
      statusEl.setAttribute("data-state", state || "");
      statusEl.textContent = msg || "";
    }

    function markInvalid(el, bad) {
      if (!el) return;
      el.classList.toggle("is-invalid", !!bad);
      if (bad) el.setAttribute("aria-invalid", "true");
      else el.removeAttribute("aria-invalid");
    }

    function looksLikeContact(v) {
      v = String(v || "").trim();
      if (!v) return false;
      if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return true;
      var digits = v.replace(/[^0-9]/g, "");
      return digits.length >= 8 && digits.length <= 15;
    }

    function newSid() {
      return "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    }

    function qs(name) {
      try {
        var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(location.search);
        if (!m) return "";
        return decodeURIComponent(m[1].replace(/\+/g, " ")).trim().slice(0, 60);
      } catch (err) {
        return "";
      }
    }

    var UTM = { source: qs("utm_source"), medium: qs("utm_medium"), campaign: qs("utm_campaign") };

    function succeed() {
      if (doneEl) doneEl.hidden = false;
      form.classList.add("is-sent");
      setStatus("ok", "접수되었습니다. 일정이 확정되는 대로 남겨 주신 연락처로 안내드립니다.");
      if (submitBtn) submitBtn.disabled = false;
      busy = false;
      if (doneEl) doneEl.scrollIntoView({ block: "center", behavior: "smooth" });
    }

    function fail(msg) {
      form.classList.remove("is-sent");
      if (doneEl) doneEl.hidden = true;
      setStatus("err", msg);
      if (submitBtn) submitBtn.disabled = false;
      busy = false;
    }

    function post(mode, body) {
      return fetch(ENDPOINT, {
        method: "POST",
        mode: mode,
        redirect: "follow",
        cache: "no-store",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: body
      });
    }

    function send(payload) {
      if (busy) return;
      busy = true;
      if (submitBtn) submitBtn.disabled = true;
      setStatus("sending", "보내는 중입니다…");

      var body = JSON.stringify(payload);

      post("cors", body)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.text();
        })
        .then(function (text) {
          var data = null;
          try { data = JSON.parse(text); } catch (err) { data = null; }
          if (data && data.ok === false) {
            fail("접수 저장에 실패했습니다. 잠시 후 다시 시도해 주세요.");
            return;
          }
          succeed();
        })
        .catch(function () {
          /* 응답을 읽지 못한 경우(중복 방지용 sid 유지) */
          post("no-cors", body).then(succeed).catch(function () {
            fail("전송에 실패했습니다. 잠시 후 다시 시도해 주세요.");
          });
        });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;

      var nameEl = form.elements.name;
      var contactEl = form.elements.contact;
      var goalEl = form.elements.goal;
      var agreeEl = form.elements.agree;
      var bad = false;

      if (!nameEl.value.trim()) { markInvalid(nameEl, true); bad = true; } else markInvalid(nameEl, false);
      if (!looksLikeContact(contactEl.value)) { markInvalid(contactEl, true); bad = true; } else markInvalid(contactEl, false);
      if (!goalEl.value.trim()) { markInvalid(goalEl, true); bad = true; } else markInvalid(goalEl, false);

      if (!agreeEl.checked) bad = true;

      if (bad) {
        setStatus("err", "성함·연락처·목표를 확인해 주시고, 개인정보 동의에 체크해 주세요.");
        return;
      }

      var track = (form.elements.track && form.elements.track.value) || "잘 모르겠음";

      var payload = {
        sid: "",
        name: nameEl.value.trim().slice(0, 40),
        contact: contactEl.value.trim().slice(0, 80),
        channel: "문자·이메일",
        /* 과정 구분: 기존 시트의 '상품' 칸에도 교육 신청임이 남도록 앞에 표시 */
        product: "교육 · " + track,
        idea: goalEl.value.trim().slice(0, 120),
        /* 시트에 별도 칸이 있어도 바로 쓸 수 있게 함께 보냄 */
        inquiryType: "교육/특강 신청",
        track: track,
        source: "academy",
        website: (form.elements.website && form.elements.website.value) || "",
        utm_source: UTM.source,
        utm_medium: UTM.medium,
        utm_campaign: UTM.campaign,
        page: location.origin + location.pathname,
        referrer: document.referrer || ""
      };

      var key = [payload.name, payload.contact, payload.idea].join("|");
      if (pending && pending.key === key) payload.sid = pending.sid;
      else payload.sid = newSid();
      pending = { key: key, sid: payload.sid };

      send(payload);
    });
  }

  /* ── 5) 도표 라이트박스 (탭하면 전체 화면 확대) ─────────────────────── */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var lbTitle = document.getElementById("lightboxTitle");
  var lbStage = document.getElementById("lightboxStage");
  var lbZoom = document.getElementById("lightboxZoom");
  var lbClose = document.getElementById("lightboxClose");

  if (lb && lbImg && lbStage && typeof lb.showModal === "function") {
    var lbZoomed = false;

    var setLbZoom = function (on) {
      lbZoomed = !!on;
      lbStage.classList.toggle("is-zoom", lbZoomed);
      if (lbZoom) {
        lbZoom.textContent = lbZoomed ? "전체 보기" : "확대";
        lbZoom.setAttribute("aria-pressed", String(lbZoomed));
      }
      lbStage.scrollTop = 0;
      lbStage.scrollLeft = 0;
    };

    var openLb = function (src, title, alt) {
      if (!src) return;
      lbImg.src = src;
      lbImg.alt = alt || title || "도표";
      if (lbTitle) lbTitle.textContent = title || "도표";
      /* 폰처럼 좁은 화면은 도표 글씨가 작아서 확대 상태로 시작 */
      setLbZoom(window.innerWidth < 760);
      if (!lb.open) lb.showModal();
    };

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest ? e.target.closest("[data-zoom]") : null;
      if (!trigger) return;
      e.preventDefault();
      var inner = trigger.querySelector("img");
      openLb(trigger.getAttribute("data-zoom"), trigger.getAttribute("data-zoom-title"), inner ? inner.alt : "");
    });

    /* 스크롤(끌기)은 확대 유지, 짧은 탭만 확대/전체 보기 전환 */
    var downX = 0, downY = 0;
    lbStage.addEventListener("pointerdown", function (e) { downX = e.clientX; downY = e.clientY; });
    lbStage.addEventListener("pointerup", function (e) {
      if (Math.abs(e.clientX - downX) < 12 && Math.abs(e.clientY - downY) < 12) setLbZoom(!lbZoomed);
    });

    if (lbZoom) lbZoom.addEventListener("click", function (e) { e.stopPropagation(); setLbZoom(!lbZoomed); });
    if (lbClose) lbClose.addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", function () { setLbZoom(false); lbImg.removeAttribute("src"); });
  }

  /* ── 6) 스크롤 등장 ─────────────────────────────────────────────────── */
  var targets = document.querySelectorAll(
    ".section__head, .notice-card, .vs-table, .diagram, .pain-card, .pain-bridge, .sol-card, .solution-proof, .stage-card, .team-card, .plan, .instructor, .proof__meta, .apply__intro, .apply__card, .faq details"
  );

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    targets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* ── 기타 ───────────────────────────────────────────────────────────── */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
