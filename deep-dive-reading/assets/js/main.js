/* Deep Dive Reading — interactions
   - EN / KR language switch (default EN, remembered)
   - sticky header, mobile menu
   - scroll reveal
   - material page lightbox
   - copy inquiry template
*/
(function () {
  'use strict';

  var STORE_KEY = 'ddr-lang';
  var body = document.body;

  /* ---------------- language ---------------- */
  var COPY = {
    en: {
      title: 'Deep Dive Reading — Read Deeply. Think Critically. Discuss Meaningfully.',
      desc: 'A selective online literature and discussion program for students who are ready to think beyond the words. Four students, one teacher, twelve weeks at a time.',
      copied: 'Copied to clipboard',
      template:
        'Hello Deep Dive Reading,\n' +
        'I would like to ask about a place in the program.\n\n' +
        '· Child’s grade and school:\n' +
        '· Recent reading (a book they loved, a book they gave up on):\n' +
        '· Time zone / city:\n' +
        '· Questions:'
    },
    kr: {
      title: '딥다이브리딩 — 깊이 읽고, 비판적으로 생각하고, 함께 이야기합니다.',
      desc: '단어는 다 읽는데 그 다음이 막히는 아이들을 위한 소수정예 온라인 원서 문학·토론 프로그램. 정원 4명, 선생님 한 분, 12주씩.',
      copied: '복사되었습니다',
      template:
        '안녕하세요, 딥다이브리딩 수업 문의드립니다.\n\n' +
        '· 아이 학년 / 학교:\n' +
        '· 최근에 읽은 책 (좋아한 책, 포기한 책):\n' +
        '· 거주 지역(시간대) / 도시:\n' +
        '· 궁금한 점:'
    }
  };

  function toAttr(lang, key) {
    // data-en-alt -> enAlt
    return lang === 'kr' ? 'krAlt' : 'enAlt';
  }

  function setLang(lang) {
    if (lang !== 'kr') lang = 'en';
    body.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'kr' ? 'ko' : 'en';

    document.querySelectorAll('[data-en]:not([data-en-html])').forEach(function (el) {
      var v = el.getAttribute('data-' + lang);
      if (v !== null) el.textContent = v;
    });
    document.querySelectorAll('[data-en-html]').forEach(function (el) {
      var v = el.getAttribute('data-' + lang + '-html');
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-en-alt]').forEach(function (el) {
      var v = el.getAttribute('data-' + lang + '-alt');
      if (v !== null) el.setAttribute('alt', v);
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      var on = b.getAttribute('data-lang-btn') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    // Each page carries its own title / description; COPY is the fallback.
    var pageTitle = body.getAttribute('data-title-' + lang);
    document.title = pageTitle || COPY[lang].title;
    var md = document.querySelector('meta[name="description"]');
    var pageDesc = body.getAttribute('data-desc-' + lang);
    if (md) md.setAttribute('content', pageDesc || COPY[lang].desc);

    // captions of an open lightbox
    var lb = document.getElementById('lightbox');
    if (lb && lb.classList.contains('open')) {
      var cap = lb.getAttribute('data-cap-' + lang);
      if (cap) lb.querySelector('.lightbox-cap').textContent = cap;
    }

    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  // Korean is the default for first-time visitors (most of our families are in Korea);
  // the header KR / EN switch overrides and is remembered.
  setLang(saved === 'en' ? 'en' : 'kr');

  document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () {
      setLang(b.getAttribute('data-lang-btn'));
    });
  });

  /* ---------------- sticky header ---------------- */
  var header = document.querySelector('.site-header');  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-stuck', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- land on #hash after images settle ---------------- */
  function landOnHash() {
    var id = location.hash.slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('load', function () {
    if (!location.hash) return;
    setTimeout(landOnHash, 60);
    setTimeout(landOnHash, 700);
  });

  /* ---------------- mobile menu ---------------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    if (menu) {
      menu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          body.classList.remove('menu-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- brand: always back to the very top ---------------- */
  var brand = document.querySelector('.site-header .brand');
  if (brand) {
    brand.addEventListener('click', function (e) {
      // a hash in the URL would otherwise fight the scroll
      e.preventDefault();
      if (body.classList.contains('menu-open')) {
        body.classList.remove('menu-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      window.scrollTo({ top: 0, left: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------------- quick jump: mark the section on screen ---------------- */
  var qj = document.querySelector('.quick-jump');
  if (qj) {
    var qjLinks = Array.prototype.slice.call(qj.querySelectorAll('a[href^="#"]'));
    var qjTargets = qjLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    var qjTick = false;
    function markCurrent() {
      qjTick = false;
      var line = (header ? header.offsetHeight : 0) + 20;
      var current = -1;
      qjTargets.forEach(function (el, i) {
        if (!el) return;
        var r = el.getBoundingClientRect();
        // only the section actually on screen is marked — not the last one passed
        if (r.top - line <= 0 && r.bottom - line > 0) current = i;
      });
      qjLinks.forEach(function (a, i) {
        if (i === current) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      // keep the current item in view inside the rail
      var on = qjLinks[current];
      if (on && qj.scrollWidth > qj.clientWidth + 2) {
        var l = on.offsetLeft - 16, r = l + on.offsetWidth + 32;
        if (l < qj.scrollLeft) qj.scrollTo({ left: l, behavior: reduce ? 'auto' : 'smooth' });
        else if (r > qj.scrollLeft + qj.clientWidth) qj.scrollTo({ left: r - qj.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      }
    }
    window.addEventListener('scroll', function () {
      if (qjTick) return;
      qjTick = true;
      window.requestAnimationFrame(markCurrent);
    }, { passive: true });
    markCurrent();
  }

  /* ---------------- reveal ---------------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- lightbox ---------------- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var lbImg = lightbox.querySelector('img');
    var lbCap = lightbox.querySelector('.lightbox-cap');
    var lbClose = lightbox.querySelector('.lightbox-close');

    function openLightbox(btn) {
      var src = btn.getAttribute('data-lightbox');
      if (!src) return;
      var lang = body.getAttribute('data-lang') || 'en';
      var cap = btn.getAttribute('data-cap-' + lang) || '';
      lightbox.setAttribute('data-cap-en', btn.getAttribute('data-cap-en') || cap);
      lightbox.setAttribute('data-cap-kr', btn.getAttribute('data-cap-kr') || cap);
      lbImg.src = src;
      lbImg.alt = cap;
      lbCap.textContent = cap;
      lightbox.classList.add('open');
      body.style.overflow = 'hidden';
      lbClose.focus();
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      body.style.overflow = '';
      lbImg.removeAttribute('src');
    }

    document.querySelectorAll('.page-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { openLightbox(btn); });
    });
    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ---------------- copy inquiry template ---------------- */
  var copyBtn = document.getElementById('copyInquiry');
  if (copyBtn) {
    var timer = null;
    copyBtn.addEventListener('click', function () {
      var lang = body.getAttribute('data-lang') || 'en';
      var text = COPY[lang].template;
      var done = function () {
        var original = copyBtn.getAttribute('data-' + lang) || copyBtn.textContent;
        copyBtn.textContent = COPY[lang].copied;
        copyBtn.classList.add('copied');
        clearTimeout(timer);
        timer = setTimeout(function () {
          copyBtn.textContent = original;
          copyBtn.classList.remove('copied');
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------------- esc ---------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) {
        lightbox.classList.remove('open');
        body.style.overflow = '';
      }
      body.classList.remove('menu-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
