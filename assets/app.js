/* ==========================================================================
   빌더스튜디오랩 아카데미 — 페이지 동작
   1) NOTICES     : 공지사항 데이터 (지금은 이 배열만 고치면 됩니다)
   2) 헤더 메뉴    : 모바일 토글
   3) 안내 영상    : 재생 버튼 → 영상 재생
   4) 신청 폼      : 검증 → Apps Script 전송 (교육/특강 구분 필드 포함)
   4-b) 무료 전자책  : 이메일 리드 → 시트 저장 후 PDF 다운로드 노출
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
      date: "2026-12-14",
      title: "새 3단계 구조 — 1단계 무료 오픈강의(60~90분) 일정 곧 공개",
      body: "피클 + 뮤즈 + 빌더 연결 자동화 구조로 교육 과정을 새로 정리했습니다. 1단계 오픈강의 → 2단계 원데이(120~150분) → 3단계 2주 실전 완성반 순서로 안내드립니다. 확정 전에는 어떤 비용도 청구하지 않습니다.",
      pinned: true
    },
    {
      tag: "업데이트",
      tagType: "update",
      date: "2026-12-14",
      title: "3단계 2주 실전 완성반 — 기술 50 : 비즈니스 50",
      body: "3단계는 로그인·DB·보안·유지비 0원 구조를 마무리하는 기술 50%와, 5질문 게이트·작업계획서·선시연·이관·7일 AS로 외주 상담 1회전을 돌리는 비즈니스 50%로 구성했습니다.",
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

  /* ── 4) 폼 공통 — Apps Script 엔드포인트·전송 도우미 ─────────────────── */
  /* 상담·교육·전자책 신청이 모두 같은 웹앱(기존 시트 `상담접수` 탭)으로 들어갑니다. */
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbwgVc_1su78VtToJaSlklBRM04ZcsIUftq6K_cLYjlFWM8D8hI0Isw4N9wCqSqu_ls5Gg/exec";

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

  function looksLikeContact(v) {
    v = String(v || "").trim();
    if (!v) return false;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return true;
    var digits = v.replace(/[^0-9]/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }

  function looksLikeEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || "").trim());
  }

  function pageMeta() {
    return {
      utm_source: UTM.source,
      utm_medium: UTM.medium,
      utm_campaign: UTM.campaign,
      page: location.origin + location.pathname,
      referrer: document.referrer || ""
    };
  }

  /* ── 4-a) 교육 신청 폼 ──────────────────────────────────────────────── */
  var form = document.getElementById("applyForm");
  if (form) {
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

  /* ── 4-b) 무료 전자책 리드 마그넷 ────────────────────────────────────── */
  /* 이메일(필수)·이름(선택) → 같은 Apps Script로 kind:'ebook' 전송 → 즉시 PDF 다운로드 노출.
     전송이 막히면 기기(localStorage)에 남겨 다음 방문 때 다시 보내고, 다운로드는 그대로 제공합니다. */
  var ebookForm = document.getElementById("ebookForm");
  if (ebookForm) {
    var ebSubmit = document.getElementById("ef-submit");
    var ebStatus = document.getElementById("ebookStatus");
    var ebDone = document.getElementById("ebookDone");
    var ebDoneNote = document.getElementById("ebookDoneNote");
    var ebEmail = document.getElementById("ef-email");
    var ebName = document.getElementById("ef-name");
    var EB_KEY = "bsl_academy_ebook_pending";
    var EB_DONE = "bsl_academy_ebook_done";
    var EB_DEFAULT_NOTE = "폰에서는 ‘파일 열기/저장’으로 바로 보실 수 있습니다. 오픈강의 일정도 남겨 주신 이메일로 먼저 보내드릴게요.";
    var ebBusy = false;

    function ebSetStatus(state, msg) {
      if (!ebStatus) return;
      ebStatus.setAttribute("data-state", state || "");
      ebStatus.textContent = msg || "";
    }

    function ebReveal(note, silent) {
      ebookForm.classList.add("is-sent");
      if (ebDone) ebDone.hidden = false;
      if (ebDoneNote) ebDoneNote.textContent = note || EB_DEFAULT_NOTE;
      ebSetStatus("", "");
      try { localStorage.setItem(EB_DONE, "1"); } catch (err) { /* 저장 불가 시 무시 */ }
      if (!silent && ebDone && ebDone.scrollIntoView) {
        ebDone.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }

    function ebStore(payload) {
      try { localStorage.setItem(EB_KEY, JSON.stringify({ at: Date.now(), payload: payload })); } catch (err) {}
    }

    function ebClearStore() {
      try { localStorage.removeItem(EB_KEY); } catch (err) {}
    }

    function ebPayload() {
      var email = ebEmail.value.trim().slice(0, 80);
      var name = (ebName && ebName.value.trim().slice(0, 40)) || "";
      var payload = {
        sid: newSid(),
        kind: "ebook",
        name: name || "전자책 신청자",
        contact: email,
        email: email,
        channel: "이메일",
        product: "무료 전자책 · AI 제작팀 가이드",
        idea: "무료 전자책 PDF 다운로드",
        inquiryType: "전자책 리드",
        track: "무료 전자책",
        source: "academy",
        website: (ebookForm.elements.website && ebookForm.elements.website.value) || "",
        marketingConsent: !!(document.getElementById("ef-consent") && document.getElementById("ef-consent").checked)
      };
      var meta = pageMeta();
      for (var k in meta) {
        if (Object.prototype.hasOwnProperty.call(meta, k)) payload[k] = meta[k];
      }
      return payload;
    }

    function ebSend(payload) {
      var body = JSON.stringify(payload);
      return post("cors", body)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.text();
        })
        .then(function (text) {
          var data = null;
          try { data = JSON.parse(text); } catch (err) { data = null; }
          if (data && data.ok === false) throw new Error("save failed");
          ebClearStore();
          return true;
        })
        .catch(function () {
          /* 응답을 읽을 수 없는 경우(CORS·오프라인)에도 한 번 더 보내 보고,
             그래도 안 되면 기기에 쌓아 두고 다운로드는 바로 제공합니다. */
          return post("no-cors", body)
            .then(function () { ebClearStore(); return true; })
            .catch(function () { ebStore(payload); return false; });
        });
    }

    ebookForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (ebBusy) return;

      var email = ebEmail.value.trim();
      var ok = looksLikeEmail(email);
      ebEmail.classList.toggle("is-invalid", !ok);
      if (ok) ebEmail.removeAttribute("aria-invalid");
      else ebEmail.setAttribute("aria-invalid", "true");

      if (!ok) {
        ebSetStatus("err", "이메일 주소를 확인해 주세요. 예: name@example.com");
        ebEmail.focus();
        return;
      }

      ebBusy = true;
      if (ebSubmit) ebSubmit.disabled = true;
      ebSetStatus("sending", "전자책을 준비하고 있습니다…");

      ebSend(ebPayload()).then(function (saved) {
        ebBusy = false;
        if (ebSubmit) ebSubmit.disabled = false;
        ebReveal(saved ? "" : "지금 기록이 조금 늦어질 수 있어요. 전자책은 바로 받으실 수 있고, 이메일은 다음 방문 때 자동으로 다시 보내 드립니다.");
      });
    });

    /* 이전에 못 보낸 리드가 있으면 조용히 재전송 */
    try {
      var pendingRaw = localStorage.getItem(EB_KEY);
      if (pendingRaw) {
        var pendingData = JSON.parse(pendingRaw);
        if (pendingData && pendingData.payload && (Date.now() - (pendingData.at || 0)) < 7 * 864e5) {
          post("no-cors", JSON.stringify(pendingData.payload)).then(ebClearStore).catch(function () {});
        }
      }
    } catch (err) { /* localStorage 접근 불가 시 무시 */ }

    /* 이미 받은 적이 있으면 다시 방문했을 때 다운로드 버튼을 바로 보여 줍니다. */
    try {
      if (localStorage.getItem(EB_DONE) === "1") ebReveal("", true);
    } catch (err) {}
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
    ".section__head, .notice-card, .vs-table, .diagram, .pain-card, .pain-bridge, .sol-card, .solution-proof, .stage-card, .team-card, .plan, .instructor, .proof__meta, .apply__intro, .apply__card, .faq details, .ebook, .ebook-band__inner, .setup-card, .setup-note"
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

  /* ── 7) 복사 버튼 (수업 전 준비 — 피클 초대 링크 · 메타 뮤즈 초대 코드) ── */
  var copyStatus = document.getElementById("setupCopyStatus");

  function copySay(msg) {
    if (copyStatus) copyStatus.textContent = msg;
  }

  /* 클립보드 API가 막힌 환경(구형 사파리·비보안 컨텍스트)용 대체 경로 */
  function copyFallback(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    var ok = false;
    try {
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }, function () {
        return copyFallback(text);
      });
    }
    return Promise.resolve(copyFallback(text));
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-copy]") : null;
    if (!btn) return;
    e.preventDefault();

    var text = btn.getAttribute("data-copy") || "";
    if (!text) return;

    var labelEl = btn.querySelector("[data-copy-text]");
    var name = btn.getAttribute("data-copy-name") || "내용";
    var baseLabel = btn.getAttribute("data-copy-label") || (labelEl ? labelEl.textContent : "복사");

    copyText(text).then(function (ok) {
      btn.setAttribute("data-state", ok ? "copied" : "failed");
      if (labelEl) labelEl.textContent = ok ? "복사했어요 ✓" : "길게 눌러 복사";
      copySay(ok
        ? name + " 복사 완료. 붙여넣기 해 주세요."
        : name + " 자동 복사가 막혔습니다. 표시된 내용을 길게 눌러 직접 복사해 주세요.");
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () {
        btn.removeAttribute("data-state");
        if (labelEl) labelEl.textContent = baseLabel;
      }, 2200);
    });
  });

  /* ── 기타 ───────────────────────────────────────────────────────────── */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
