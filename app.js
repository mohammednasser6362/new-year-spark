/* ============================================================
   New Year Spark — app
   ============================================================ */
(function () {
  'use strict';

  var cfg = (typeof SPARK !== 'undefined') ? SPARK : {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- helpers ---------- */

  function digits(s) { return String(s == null ? '' : s).replace(/[^\d]/g, ''); }

  function placeholderImage(label, sub) {
    var w = 600, h = 800;
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
        '<defs>' +
          '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#FFF5F8"/>' +
            '<stop offset=".55" stop-color="#FCE4EC"/>' +
            '<stop offset="1" stop-color="#F7D2DF"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#g)"/>' +
        '<rect x="26" y="26" width="' + (w - 52) + '" height="' + (h - 52) + '" rx="26" fill="none" ' +
          'stroke="#E288A7" stroke-opacity=".55" stroke-width="2" stroke-dasharray="11 10"/>' +
        '<g fill="#7C5161" font-family="IBM Plex Sans Arabic, system-ui, sans-serif" text-anchor="middle">' +
          '<path d="M300 412c-46-32-64-58-64-82a36 36 0 0 1 64-22 36 36 0 0 1 64 22c0 24-18 50-64 82z" ' +
            'fill="none" stroke="#C46385" stroke-opacity=".6" stroke-width="3"/>' +
          '<text x="300" y="452" font-size="34" fill="#4A2835">' + label + '</text>' +
          '<text x="300" y="492" font-size="19" opacity=".72">' + sub + '</text>' +
        '</g>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /* ---------- 1 · gate ---------- */

  var gate = $('gate'), gateForm = $('gate-form'), gateInput = $('gate-input'),
      gateError = $('gate-error');

  var UNLOCK_KEY = 'spark.unlocked';

  function unlockWasDone() {
    try { return sessionStorage.getItem(UNLOCK_KEY) === '1'; } catch (e) { return false; }
  }
  function rememberUnlock() {
    try { sessionStorage.setItem(UNLOCK_KEY, '1'); } catch (e) {}
  }

  function checkPassword(value) {
    var target = digits(cfg.unlock || '');
    var given = digits(value);
    if (!given) return false;
    if (given === target) return true;
    /* allow a 2-digit year: 101226 */
    if (target.length === 8 && given.length === 6 &&
        given.slice(0, 4) === target.slice(0, 4) && given.slice(4) === target.slice(6)) return true;
    return false;
  }

  function shakeError(msg) {
    gateError.textContent = msg;
    gateError.classList.add('show');
    gateError.classList.remove('shake');
    void gateError.offsetWidth;
    gateError.classList.add('shake');
  }

  gateForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (checkPassword(gateInput.value)) {
      gateError.classList.remove('show');
      gateInput.blur();
      rememberUnlock();
      gate.classList.add('gone');
      setTimeout(startSearch, 420);
    } else {
      shakeError('مش هي… جرّبي التاريخ تاني');
      gateInput.select();
    }
  });

  /* خانة التاريخ بتنسّق نفسها وهو بيكتب: 10/12/2026 */
  function maskDate(raw) {
    var d = digits(raw).slice(0, 8);
    var out = d.slice(0, 2);
    if (d.length >= 2) out += '/';
    if (d.length > 2) out += d.slice(2, 4);
    if (d.length >= 4) out += '/';
    if (d.length > 4) out += d.slice(4, 8);
    return out;
  }

  gateInput.addEventListener('input', function () {
    gateError.classList.remove('show');
    var masked = maskDate(gateInput.value);
    if (masked !== gateInput.value) {
      gateInput.value = masked;
      try { gateInput.setSelectionRange(masked.length, masked.length); } catch (e) {}
    }
  });

  /* شبكة أمان إضافية لمتصفحات الموبايل */
  gateInput.addEventListener('keyup', function () {
    var masked = maskDate(gateInput.value);
    if (masked !== gateInput.value) {
      gateInput.value = masked;
      try { gateInput.setSelectionRange(masked.length, masked.length); } catch (e) {}
    }
  });

  /* لو مسح السلاش، بيمسح الرقم اللي قبله كمان عشان ما يعلّقش */
  gateInput.addEventListener('keydown', function (e) {
    if (e.key !== 'Backspace') return;
    if (gateInput.selectionStart !== gateInput.selectionEnd) return;
    var pos = gateInput.selectionStart, v = gateInput.value;
    if (pos > 0 && v.charAt(pos - 1) === '/') {
      e.preventDefault();
      gateInput.value = maskDate(v.slice(0, pos - 2) + v.slice(pos));
      try { gateInput.setSelectionRange(gateInput.value.length, gateInput.value.length); } catch (err) {}
    }
  });

  /* ---------- 2 · search ---------- */

  var PHRASE = 'أجمل حاجة دخلت بيها 2027';
  var searchScreen = $('search'), searchText = $('search-text'),
      searchCaret = $('search-caret'), resultPill = $('result-pill');
  var searchStarted = false;

  function startSearch() {
    if (searchStarted) { revealStory(); return; }
    searchStarted = true;
    searchScreen.classList.add('on');

    var i = 0;
    var step = reduce ? 0 : 68;

    function type() {
      if (i <= PHRASE.length) {
        searchText.textContent = PHRASE.slice(0, i);
        i++;
        setTimeout(type, step + (Math.random() * 40));
      } else {
        searchCaret.classList.add('done');
        setTimeout(function () {
          resultPill.classList.add('show');
          setTimeout(revealStory, 1250);
        }, 320);
      }
    }
    type();
  }

  /* ---------- story reveal ---------- */

  var story = $('story'), music = $('music');
  var storyShown = false;

  function revealStory() {
    if (storyShown) return;
    storyShown = true;

    searchScreen.classList.add('gone');
    document.body.classList.remove('locked');
    story.setAttribute('aria-hidden', 'false');
    story.classList.add('shown');
    music.classList.add('shown');

    setTimeout(function () {
      searchScreen.style.display = 'none';
      gate.style.display = 'none';
    }, 900);

    Fireworks.start();
    startCounter();
    armReveals();
    tryAutoplay();
  }

  /* ---------- 3 · fireworks ---------- */

  var Fireworks = (function () {
    var cvs, ctx, W = 0, H = 0, dpr = 1, running = false, rafId = 0, last = 0;
    var rockets = [], sparks = [], stars = [], nextLaunch = 250;

    var PALETTES = [
      ['#F5E3C3', '#DFC08E', '#B9935C'],
      ['#FFFFFF', '#F5E3C3', '#E288A7'],
      ['#E288A7', '#C46385', '#F7D2DF'],
      ['#DFC08E', '#FFFFFF', '#C46385'],
      ['#F7D2DF', '#E288A7', '#F5E3C3']
    ];

    function resize() {
      var r = cvs.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.round(W * dpr);
      cvs.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    }

    function seedStars() {
      stars = [];
      var n = Math.round((W * H) / 9000);
      n = Math.max(30, Math.min(110, n));
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H * 0.72,
          r: Math.random() * 1.2 + 0.25,
          p: Math.random() * Math.PI * 2,
          s: Math.random() * 0.012 + 0.004
        });
      }
    }

    function palette() { return PALETTES[(Math.random() * PALETTES.length) | 0]; }

    function launch() {
      var pal = palette();
      rockets.push({
        x: W * (0.14 + Math.random() * 0.72),
        y: H * 1.02,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -(H * (0.011 + Math.random() * 0.006)),
        targetY: H * (0.12 + Math.random() * 0.34),
        pal: pal,
        life: 1
      });
    }

    function explode(x, y, pal, big) {
      var n = big ? 120 : 78;
      var speed = big ? 4.9 : 3.6;
      for (var i = 0; i < n; i++) {
        var a = Math.random() * Math.PI * 2;
        var sp = Math.pow(Math.random(), 0.55) * speed + 0.5;
        sparks.push({
          x: x, y: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          decay: 0.007 + Math.random() * 0.013,
          c: pal[(Math.random() * pal.length) | 0],
          w: Math.random() * 1.5 + 0.7
        });
      }
      sparks.push({ flash: true, x: x, y: y, life: 1, decay: 0.075, c: '#FFF6E4', w: 1 });
      if (sparks.length > 1500) sparks.splice(0, sparks.length - 1500);
    }

    function frame(now) {
      if (!running) return;
      var dt = last ? Math.min(48, now - last) : 16.7;
      last = now;
      var k = dt / 16.7;

      /* fade old trails to transparent, revealing the CSS night sky */
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(0,0,0,' + (0.17 * k) + ')';
      ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = 'lighter';

      /* stars */
      var t = now / 1000;
      for (var s = 0; s < stars.length; s++) {
        var st = stars[s];
        var tw = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.4 + st.p));
        ctx.globalAlpha = tw * 0.8;
        ctx.fillStyle = '#F5E3C3';
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      /* launch timing */
      nextLaunch -= dt;
      if (nextLaunch <= 0) {
        launch();
        if (Math.random() < 0.35) setTimeout(launch, 220);
        nextLaunch = 850 + Math.random() * 1500;
      }

      /* rockets */
      for (var i = rockets.length - 1; i >= 0; i--) {
        var rk = rockets[i];
        rk.x += rk.vx * k;
        rk.y += rk.vy * k;
        rk.vy += 0.012 * k;

        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = '#FFF3DA';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(rk.x, rk.y);
        ctx.lineTo(rk.x - rk.vx * 6, rk.y - rk.vy * 6);
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#FFFDF6';
        ctx.beginPath();
        ctx.arc(rk.x, rk.y, 1.9, 0, Math.PI * 2);
        ctx.fill();

        if (rk.y <= rk.targetY || rk.vy >= -0.3) {
          explode(rk.x, rk.y, rk.pal, Math.random() < 0.4);
          rockets.splice(i, 1);
        }
      }

      /* sparks */
      for (var j = sparks.length - 1; j >= 0; j--) {
        var sp = sparks[j];
        sp.life -= sp.decay * k;
        if (sp.life <= 0) { sparks.splice(j, 1); continue; }

        if (sp.flash) {
          ctx.globalAlpha = Math.max(0, sp.life) * 0.55;
          var g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, 46);
          g.addColorStop(0, 'rgba(255,247,230,0.9)');
          g.addColorStop(1, 'rgba(255,247,230,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 46, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        sp.x += sp.vx * k;
        sp.y += sp.vy * k;
        sp.vy += 0.043 * k;
        sp.vx *= Math.pow(0.983, k);
        sp.vy *= Math.pow(0.983, k);

        ctx.globalAlpha = Math.max(0, sp.life);
        ctx.strokeStyle = sp.c;
        ctx.lineWidth = sp.w;
        ctx.beginPath();
        ctx.moveTo(sp.x - sp.vx * 1.6, sp.y - sp.vy * 1.6);
        ctx.lineTo(sp.x, sp.y);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(frame);
    }

    function loop(on) {
      if (on && !running) {
        running = true;
        last = 0;
        rafId = requestAnimationFrame(frame);
      } else if (!on && running) {
        running = false;
        cancelAnimationFrame(rafId);
      }
    }

    function start() {
      cvs = $('fw');
      if (!cvs) return;
      ctx = cvs.getContext('2d', { alpha: true });
      resize();
      window.addEventListener('resize', function () {
        resize();
        ctx.clearRect(0, 0, W, H);
      });

      var hero = $('hero');
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { loop(en.isIntersecting); });
        }, { threshold: 0.08 }).observe(hero);
      } else {
        loop(true);
      }

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) { loop(false); }
        else if (hero.getBoundingClientRect().top < window.innerHeight * 0.6) { loop(true); }
      });

      /* opening flourish */
      for (var i = 0; i < 3; i++) setTimeout(launch, 180 * i + 120);
    }

    return { start: start };
  })();

  /* ---------- 4 · counter ---------- */

  var counterTimer = 0;

  function breakdown(start, now) {
    var y = now.getFullYear() - start.getFullYear();
    var m = now.getMonth() - start.getMonth();
    var d = now.getDate() - start.getDate();
    var hh = now.getHours() - start.getHours();
    var mm = now.getMinutes() - start.getMinutes();
    var ss = now.getSeconds() - start.getSeconds();

    if (ss < 0) { ss += 60; mm--; }
    if (mm < 0) { mm += 60; hh--; }
    if (hh < 0) { hh += 24; d--; }
    if (d < 0) {
      var prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      d += prevMonthDays;
      m--;
    }
    if (m < 0) { m += 12; y--; }
    return { y: y, m: m, d: d, hh: hh, mm: mm, ss: ss };
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function startCounter() {
    var start = new Date(cfg.startDate || '2026-12-10T00:00:00');
    if (isNaN(start.getTime())) start = new Date(2026, 11, 10, 0, 0, 0);

    var yEl = $('c-years'), mEl = $('c-months'), dEl = $('c-days'),
        hEl = $('c-hours'), miEl = $('c-mins'), sEl = $('c-secs');

    function tick() {
      var b = breakdown(start, new Date());
      yEl.textContent = b.y;
      mEl.textContent = b.m;
      dEl.textContent = b.d;
      hEl.textContent = pad(b.hh);
      miEl.textContent = pad(b.mm);
      sEl.textContent = pad(b.ss);
    }
    tick();
    counterTimer = setInterval(tick, 1000);
  }

  /* ---------- 5 · gifts ---------- */

  Array.prototype.forEach.call(document.querySelectorAll('.gift'), function (gift) {
    gift.addEventListener('click', function () {
      var on = gift.classList.toggle('flipped');
      gift.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });

  /* ---------- 6 · gallery + lightbox ---------- */

  var photos = (cfg.photos || []).slice();
  var galList = $('gal-list');
  var lightbox = $('lightbox'), lbImg = $('lb-img'), lbCap = $('lb-cap'), lbCount = $('lb-count');
  var lbIndex = 0;

  photos.forEach(function (photo, index) {
    var caption = photo.caption || '';
    var src = photo.src || placeholderImage('الصورة هنا', 'لسه هتتحط');

    var fig = document.createElement('figure');
    fig.className = 'gal-card';

    var btn = document.createElement('button');
    btn.className = 'gal-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'تكبير الصورة ' + (index + 1));

    var img = document.createElement('img');
    img.src = src;
    img.alt = caption || 'صورة';
    img.loading = 'lazy';
    img.decoding = 'async';

    btn.appendChild(img);
    fig.appendChild(btn);

    if (caption) {
      var cap = document.createElement('figcaption');
      cap.textContent = caption;
      fig.appendChild(cap);
    }

    btn.addEventListener('click', function () { openLightbox(index); });
    galList.appendChild(fig);
  });

  function renderLightbox() {
    var photo = photos[lbIndex];
    if (!photo) return;
    lbImg.src = photo.src || placeholderImage('الصورة هنا', 'لسه هتتحط');
    lbImg.alt = photo.caption || 'صورة';
    lbCap.textContent = photo.caption || '';
    lbCount.textContent = (lbIndex + 1) + ' / ' + photos.length;
  }

  function openLightbox(index) {
    if (!photos.length) return;
    lbIndex = index;
    renderLightbox();
    lightbox.hidden = false;
    requestAnimationFrame(function () { lightbox.classList.add('open'); });
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () { lightbox.hidden = true; }, 320);
  }

  function stepLightbox(dir) {
    if (!photos.length) return;
    lbIndex = (lbIndex + dir + photos.length) % photos.length;
    renderLightbox();
  }

  $('lb-close').addEventListener('click', closeLightbox);
  $('lb-prev').addEventListener('click', function () { stepLightbox(-1); });
  $('lb-next').addEventListener('click', function () { stepLightbox(1); });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(1);
    if (e.key === 'ArrowRight') stepLightbox(-1);
  });

  /* ---------- 7 · videos ---------- */

  var vidList = $('vid-list');
  (cfg.videos || []).forEach(function (video, index) {
    var fig = document.createElement('figure');
    fig.className = 'vid-frame reveal';

    var slot = document.createElement('div');
    slot.className = 'vid-slot';

    if (video.src) {
      var v = document.createElement('video');
      v.src = video.src;
      v.controls = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.preload = 'metadata';
      v.setAttribute('aria-label', video.caption || ('فيديو ' + (index + 1)));
      slot.appendChild(v);
    } else {
      var ph = document.createElement('div');
      ph.className = 'vid-ph';
      ph.innerHTML =
        '<span class="ph-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M9 6.5v11l9-5.5-9-5.5z"/></svg></span>' +
        '<b>الفيديو هنا</b><span>لسه هيتحط</span>';
      slot.appendChild(ph);
    }

    fig.appendChild(slot);

    if (video.caption) {
      var cap = document.createElement('figcaption');
      cap.textContent = video.caption;
      fig.appendChild(cap);
    }
    vidList.appendChild(fig);
  });

  /* ---------- 8 · letter ---------- */

  var letter = $('letter'), petals = $('petals');

  (function buildPetals() {
    if (!petals) return;
    var glyphs = ['❤', '❀', '✿', '✦', '❥'];
    var count = window.innerWidth < 420 ? 14 : 20;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      p.textContent = glyphs[i % glyphs.length];
      p.style.left = (Math.random() * 96) + '%';
      p.style.fontSize = (10 + Math.random() * 12) + 'px';
      p.style.animationDuration = (9 + Math.random() * 10) + 's';
      p.style.animationDelay = (-Math.random() * 12) + 's';
      p.style.opacity = (0.3 + Math.random() * 0.4).toFixed(2);
      petals.appendChild(p);
    }
  })();

  function openLetter() {
    letter.hidden = false;
    requestAnimationFrame(function () { letter.classList.add('open'); });
    document.body.style.overflow = 'hidden';
    letter.scrollTop = 0;
  }

  function closeLetter() {
    letter.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () { letter.hidden = true; }, 560);
  }

  $('open-letter').addEventListener('click', openLetter);
  $('close-letter').addEventListener('click', closeLetter);
  document.addEventListener('keydown', function (e) {
    if (!letter.hidden && e.key === 'Escape') closeLetter();
  });

  /* ---------- scroll to story ---------- */

  $('to-story').addEventListener('click', function () {
    var counter = $('counter');
    if (counter) counter.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  /* ---------- reveal on scroll ---------- */

  var revealObserver = null;

  function armReveals() {
    var items = document.querySelectorAll('.reveal, .gal-card');
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); });
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    Array.prototype.forEach.call(items, function (el) { revealObserver.observe(el); });
  }

  /* ---------- music ---------- */

  var song = $('song'), musicBtn = $('music-btn'), musicNote = $('music-note');
  var musicTitleEl = $('music-title');
  if (musicTitleEl && cfg.song && cfg.song.title) musicTitleEl.textContent = cfg.song.title;
  var songMissing = false, noteTimer = 0;

  if (cfg.song && cfg.song.src) {
    song.src = cfg.song.src;
    song.addEventListener('error', function () { songMissing = true; });
  } else {
    songMissing = true;
  }

  function showNote(text) {
    musicNote.textContent = text;
    musicNote.classList.add('show');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { musicNote.classList.remove('show'); }, 2600);
  }

  function setPlaying(on) {
    musicBtn.classList.toggle('on', on);
    musicBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    musicBtn.setAttribute('aria-label', on ? 'إيقاف الأغنية' : 'تشغيل الأغنية');
  }

  musicBtn.addEventListener('click', function () {
    if (songMissing || !song.src) {
      showNote('الأغنية هتوصل قريب');
      return;
    }
    if (song.paused) {
      var p = song.play();
      if (p && p.catch) {
        p.catch(function () {
          setPlaying(false);
          showNote('دوسي تاني لتشغيل الأغنية');
        });
      }
    } else {
      song.pause();
    }
  });

  song.addEventListener('play', function () { setPlaying(true); });
  song.addEventListener('pause', function () { setPlaying(false); });
  song.addEventListener('error', function () {
    songMissing = true;
    setPlaying(false);
    showNote('الأغنية هتوصل قريب');
  });

  function tryAutoplay() {
    if (songMissing || !song.src) return;
    var p = song.play();
    if (p && p.catch) p.catch(function () { setPlaying(false); });
  }

  /* ---------- boot ---------- */

  if (unlockWasDone()) {
    gate.style.display = 'none';
    searchScreen.style.display = 'none';
    revealStory();
  } else {
    setTimeout(function () { gateInput.focus({ preventScroll: true }); }, 600);
  }

})();
