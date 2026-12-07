(function () {
  "use strict";

  /* ───── 견적 문의 설정 ─────
     FORM_ENDPOINT 에 문의 양식 서비스 주소를 넣으면 그 주소로 전송합니다.
     비어 있으면 방문자의 메일 프로그램을 열어 CONTACT_EMAIL 로 보내게 합니다. */
  var FORM_ENDPOINT = "https://api.web3forms.com/submit";
  var FORM_KEY = "0c53d610-6f25-4c3b-b085-41646b07fa04"; // Web3Forms 공개 열쇠 (계정: alterpictures@naver.com)
  var CONTACT_EMAIL = "alterpictures@naver.com";

  /* 화면 글자: 언어 전환(i18n.js)이 있으면 고른 언어로, 없으면 한국어로 */
  var KO_MSG = {
    "form.msg_agree": "개인정보 수집 및 이용에 동의해 주세요.",
    "form.msg_email": "이메일 주소를 확인해 주세요.",
    "form.msg_required": "필수 항목을 확인해 주세요.",
    "form.msg_mailto": "메일 프로그램이 열리면 보내기를 눌러 주세요. 열리지 않으면 {email}으로 직접 보내 주세요.",
    "form.msg_sending": "보내는 중입니다…",
    "form.msg_fail": "전송에 실패했습니다. {email}으로 직접 보내 주세요."
  };
  function T(key, vars, fallback) {
    if (window.APi18n) return window.APi18n.t(key, vars);
    var v = KO_MSG[key] || fallback || "";
    if (vars) Object.keys(vars).forEach(function (k) { v = v.split("{" + k + "}").join(vars[k]); });
    return v;
  }

  /* 슬라이드 */
  document.querySelectorAll(".carousel").forEach(function (el) {
    var slides = [].slice.call(el.querySelectorAll(".slide"));
    var dotsBox = el.querySelector(".dots");
    var prev = el.querySelector(".prev");
    var next = el.querySelector(".next");
    if (slides.length < 2) return;
    var i = 0, timer = null, auto = false, interval = parseInt(el.dataset.interval, 10) || 0;
    var dots = slides.map(function (_, n) {
      var li = document.createElement("li");
      li.setAttribute("role", "button");
      li.setAttribute("aria-label", T("common.dot_n", { n: n + 1 }, (n + 1) + "번째 보기"));
      li.addEventListener("click", function () { go(n); restart(); });
      dotsBox.appendChild(li);
      return li;
    });
    var busy = false;
    function ready(img) {
      // 다음 사진을 다 받은 뒤에 넘겨서, 빈 화면으로 바뀌는 일이 없게 합니다
      if (!img) return Promise.resolve();
      img.loading = "eager";
      if (img.complete && img.naturalWidth) return Promise.resolve();
      return new Promise(function (res) {
        img.addEventListener("load", res, { once: true });
        img.addEventListener("error", res, { once: true });
        setTimeout(res, 8000);
      });
    }
    function go(n) {
      if (busy) return;
      var target = (n + slides.length) % slides.length;
      if (target === i) return;
      busy = true;
      ready(slides[target].querySelector("img")).then(function () {
        slides[i].classList.remove("is-active"); dots[i].classList.remove("is-active");
        i = target;
        slides[i].classList.add("is-active"); dots[i].classList.add("is-active");
        busy = false;
        if (auto) schedule();
        ready(slides[(i + 1) % slides.length].querySelector("img")); // 그다음 사진 미리 받기
      });
    }
    // 슬라이드마다 data-interval이 있으면 그 시간만큼, 없으면 묶음 기본 시간만큼 보여 줍니다
    function schedule() {
      clearTimeout(timer);
      if (!interval) return;
      var d = parseInt(slides[i].dataset.interval, 10) || interval;
      timer = setTimeout(function () { if (busy) schedule(); else go(i + 1); }, d);
    }
    function restart() { auto = true; schedule(); }
    function stop() { auto = false; clearTimeout(timer); }
    dots[0].classList.add("is-active");
    ready(slides[1].querySelector("img"));
    prev.addEventListener("click", function () { go(i - 1); restart(); });
    next.addEventListener("click", function () { go(i + 1); restart(); });
    var x0 = null;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); restart(); }
    });
    // 화면에 보일 때만 자동으로 넘깁니다
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) restart(); else stop();
      }, { threshold: 0.2 }).observe(el);
    } else restart();
  });

  /* 메뉴 이동: 빠르게 출발해서 부드럽게 멈춥니다 */
  var scrollRaf = null;
  function scrollToY(target) {
    var start = window.scrollY, dist = target - start;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(dist) < 2) { window.scrollTo(0, target); return; }
    var dur = Math.min(520, Math.max(260, Math.abs(dist) * 0.12)), t0 = null;
    cancelAnimationFrame(scrollRaf);
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 4); // easeOutQuart
      window.scrollTo(0, start + dist * e);
      if (p < 1) scrollRaf = requestAnimationFrame(step);
    }
    scrollRaf = requestAnimationFrame(step);
  }
  ["wheel", "touchstart", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { cancelAnimationFrame(scrollRaf); }, { passive: true });
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var el = document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    e.preventDefault();
    var offset = el.id === "top" ? 0 : (window.innerWidth < 768 ? 56 : 70);
    var y = el.id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY - offset;
    scrollToY(Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight)));
    history.replaceState(null, "", el.id === "top" ? location.pathname : "#" + el.id);
  });

  /* 휴대폰 메뉴 */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu");
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", false); }
  });

  /* 예전 주소(…/#software)로 오면 Software 페이지로 보냅니다 */
  if (location.hash === "#software" && !document.getElementById("software")) location.replace("software/");

  /* 현재 위치 메뉴 표시 + 맨 위로 버튼 (첫 화면에서만 위치 표시) */
  var toTop = document.querySelector(".to-top");
  var linkPortfolio = menu.querySelector('a[href="#portfolio"]');
  var linkContact = menu.querySelector('a[href="#contact"]');
  var contact = document.getElementById("contact");
  var portfolio = document.getElementById("portfolio");
  function onScroll() {
    var y = window.scrollY;
    toTop.classList.toggle("is-on", y > 400);
    if (!contact || !portfolio || !linkContact || !linkPortfolio) return;
    var inContact = contact.getBoundingClientRect().top < window.innerHeight / 2;
    var inPortfolio = !inContact && portfolio.getBoundingClientRect().top < window.innerHeight / 2;
    linkContact.classList.toggle("is-current", inContact);
    linkPortfolio.classList.toggle("is-current", inPortfolio);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { scrollToY(0); });

  /* 영상 크게 보기 */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbFrame = lb.querySelector(".lb-frame");
    function closeLb() { lb.hidden = true; lbFrame.innerHTML = ""; document.body.style.overflow = ""; }
    document.querySelectorAll("[data-video]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var p = a.dataset.video.split(":");
        var src = p[0] === "vimeo"
          ? "https://player.vimeo.com/video/" + p[1] + "?autoplay=1"
          : "https://www.youtube-nocookie.com/embed/" + p[1] + "?autoplay=1&rel=0";
        e.preventDefault();
        var f = document.createElement("iframe");
        f.src = src; f.allow = "autoplay; fullscreen; picture-in-picture"; f.allowFullscreen = true;
        f.title = a.querySelector(".cap").textContent;
        lbFrame.appendChild(f);
        lb.hidden = false; document.body.style.overflow = "hidden";
      });
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".lb-close")) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  /* 견적 문의 · 라이선스 요청 양식 (같은 방식: Web3Forms에 JSON 전송) */
  function setupForm(form) {
    if (!form) return;
    var msg = form.querySelector(".form-msg");
    var btn = form.querySelector(".btn");
    var emailField = form.dataset.emailField;
    function say(text, ok) { msg.textContent = text; msg.classList.toggle("ok", !!ok); }
    function subject(data) {
      var pre = form.dataset.subjectPrefixField;
      return form.dataset.subject + (pre ? data.get(pre) + " / " : "") + data.get(form.dataset.subjectField);
    }
    /* 이메일: 아이디 @ 도메인(고르거나 직접 입력) */
    var emId = form.querySelector(".em-id");
    var emDomain = form.querySelector(".em-domain");
    var emSelect = form.querySelector(".em-select");
    function clean(el) { var v = el.value.replace(/\s+/g, ""); if (v !== el.value) el.value = v; }
    emId.addEventListener("input", function () {
      clean(emId);
      var at = emId.value.indexOf("@"); // 주소를 통째로 적거나 붙여 넣으면 나눠 담습니다
      if (at < 0) return;
      var rest = emId.value.slice(at + 1).toLowerCase();
      emId.value = emId.value.slice(0, at);
      if (rest) {
        var known = [].some.call(emSelect.options, function (o) { return o.value === rest; });
        emSelect.value = known ? rest : "";
        emDomain.value = rest; emDomain.readOnly = known;
      } else if (!emDomain.readOnly) emDomain.focus();
    });
    emDomain.addEventListener("input", function () { clean(emDomain); emDomain.value = emDomain.value.replace(/^@+/, "").toLowerCase(); });
    emSelect.addEventListener("change", function () {
      emDomain.value = emSelect.value; emDomain.readOnly = !!emSelect.value;
      emDomain.classList.remove("is-invalid");
      if (!emSelect.value) emDomain.focus();
    });
    form.addEventListener("reset", function () { emDomain.readOnly = false; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.elements[emailField].value = emId.value.trim() + "@" + emDomain.value.trim();
      var bad = null;
      form.querySelectorAll("[required]").forEach(function (f) {
        var invalid = f.type === "checkbox" ? !f.checked : !f.value.trim() || !f.checkValidity();
        f.classList.toggle("is-invalid", invalid && f.type !== "checkbox");
        if (invalid && !bad) bad = f;
      });
      if (bad) {
        say(bad.type === "checkbox" ? T("form.msg_agree") : (bad === emId || bad === emDomain) ? T("form.msg_email") : T("form.msg_required"));
        bad.focus();
        return;
      }
      if (form.elements._gotcha.value) return; // 자동 입력 프로그램 차단
      var data = new FormData(form);
      data.delete("_gotcha");

      if (!FORM_ENDPOINT) {
        var lines = [];
        data.forEach(function (v, k) { lines.push("[" + k + "] " + v); });
        location.href = "mailto:" + CONTACT_EMAIL +
          "?subject=" + encodeURIComponent(subject(data)) +
          "&body=" + encodeURIComponent(lines.join("\n"));
        say(T("form.msg_mailto", { email: CONTACT_EMAIL }), true);
        return;
      }
      data.append("access_key", FORM_KEY);
      data.append("subject", subject(data));
      data.append("from_name", "AlterPictures 홈페이지");
      data.append("replyto", data.get(emailField)); // 답장을 누르면 보낸 분께 가도록
      btn.disabled = true; say(T("form.msg_sending"), true);
      // 한글 항목 이름이 깨지지 않도록 JSON으로 보냅니다
      var payload = {};
      data.forEach(function (v, k) { if (String(v).trim()) payload[k] = v; });
      fetch(FORM_ENDPOINT, { method: "POST", body: JSON.stringify(payload), headers: { "Content-Type": "application/json", Accept: "application/json" } })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(r.status); }); })
        .then(function () { form.reset(); say(form.dataset.done, true); })
        .catch(function () { say(T("form.msg_fail", { email: CONTACT_EMAIL })); })
        .then(function () { btn.disabled = false; });
    });
  }
  setupForm(document.getElementById("inquiry"));
  setupForm(document.getElementById("license-form"));
})();
