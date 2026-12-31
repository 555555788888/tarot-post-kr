/* 타로 우체국 (@tarot.post.kr) — 공식 웹사이트 스크립트
 * 1) 오늘의 편지 한 장 뽑기 (+ 결과 카드 PNG 저장)
 * 2) 내 띠 오늘의 운세 찾기 (data/zodiac.json)
 * 3) 고민 사연 우체통 (Google Form 전송 + localStorage 보관 + 사연 복사)
 */
(function () {
  'use strict';

  /* ───────────────────────── 기본 상수 · 상태 ───────────────────────── */
  var STORE_KEY = 'tarot-post-sent-letters-v1';

  var DEFAULT_CONFIG = {
    siteName: '타로 우체국',
    handle: '@tarot.post.kr',
    instagramUrl: 'https://www.instagram.com/tarot.post.kr/',
    dmUrl: 'https://ig.me/m/tarot.post.kr',
    zodiacDataUrl: 'data/zodiac.json',
    letterbox: {
      endpoint: '',
      endpointMethod: 'POST',
      googleFormUrl: '',
      googleFormFields: { category: '', nickname: '', message: '' },
      copyTemplate: '📮 타로 우체국 고민 사연\n• 분류: {category}\n• 닉네임: {nickname}\n• 사연: {message}\n\n(인스타 DM @tarot.post.kr 로 답장드려요!)'
    }
  };

  var C = {
    green: '#18372C',
    greenDeep: '#0F2820',
    inkSoft: '#4A6054',
    burgundy: '#7A2433',
    gold: '#B5945B',
    goldDark: '#8E6E3A',
    goldLight: '#E4C68D',
    goldPale: '#F7E6BE',
    paper: '#FDF8EC'
  };

  // 전통 순서 (쥐 → 돼지)
  var ZODIAC_ORDER = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];

  var state = {
    config: null,
    zodiac: null,
    currentCard: null,
    lastCardId: null,
    selectedZodiac: null,
    picking: false,
    submitting: false,
    currentLetter: null
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* ───────────────────────── 날짜 (한국 시간 기준) ───────────────────────── */
  function seoulParts(d) {
    var date = d || new Date();
    try {
      var parts = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'long'
      }).formatToParts(date);
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      return o;
    } catch (e) {
      // Intl 시간대를 못 쓰는 환경: UTC+9로 직접 계산
      var k = new Date(date.getTime() + 9 * 3600 * 1000);
      var wds = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
      return {
        year: String(k.getUTCFullYear()),
        month: String(k.getUTCMonth() + 1),
        day: String(k.getUTCDate()),
        weekday: wds[k.getUTCDay()]
      };
    }
  }

  function todayShortKR() {
    var p = seoulParts();
    return p.month + '.' + p.day + ' ' + p.weekday;
  }

  function todayIso() {
    var p = seoulParts();
    var mm = String(p.month).replace(/\D/g, '');
    var dd = String(p.day).replace(/\D/g, '');
    return p.year + '-' + ('0' + mm).slice(-2) + '-' + ('0' + dd).slice(-2);
  }

  /* ───────────────────────── 설정 ───────────────────────── */
  function mergeConfig(json) {
    var out = {
      siteName: json.siteName || DEFAULT_CONFIG.siteName,
      handle: json.handle || DEFAULT_CONFIG.handle,
      instagramUrl: json.instagramUrl || DEFAULT_CONFIG.instagramUrl,
      dmUrl: json.dmUrl || DEFAULT_CONFIG.dmUrl,
      zodiacDataUrl: json.zodiacDataUrl || DEFAULT_CONFIG.zodiacDataUrl
    };
    var lb = json.letterbox || {};
    out.letterbox = {
      endpoint: lb.endpoint || '',
      endpointMethod: lb.endpointMethod || 'POST',
      googleFormUrl: lb.googleFormUrl || '',
      googleFormFields: Object.assign({ category: '', nickname: '', message: '' }, lb.googleFormFields || {}),
      copyTemplate: lb.copyTemplate || DEFAULT_CONFIG.letterbox.copyTemplate
    };
    return out;
  }

  function applyConfig(cfg) {
    $$('[data-instagram-link]').forEach(function (a) {
      if (cfg.instagramUrl) a.setAttribute('href', cfg.instagramUrl);
    });
    var dm = $('#btn-dm-link');
    if (dm && cfg.dmUrl) dm.setAttribute('href', cfg.dmUrl);
  }

  async function loadConfig() {
    var cfg = mergeConfig({});
    try {
      var res = await fetch('data/config.json', { cache: 'no-store' });
      if (res.ok) cfg = mergeConfig(await res.json());
      else console.warn('config.json 응답 상태:', res.status);
    } catch (e) {
      console.warn('config.json을 읽지 못해 기본 설정을 사용합니다.', e);
    }
    state.config = cfg;
    applyConfig(cfg);
  }

  /* ───────────────────────── 01 · 오늘의 편지 한 장 뽑기 ───────────────────────── */
  function emblemSvg(type, stroke) {
    var body = (window.TAROT_EMBLEMS && window.TAROT_EMBLEMS[type]) || '';
    return '<svg viewBox="0 0 100 100" fill="none" stroke="' + stroke +
      '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function pickRandomCard() {
    var pool = (window.TAROT_CARDS || []).filter(function (c) { return c.id !== state.lastCardId; });
    if (!pool.length) pool = window.TAROT_CARDS || [];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function renderTarotCard(card) {
    var el = $('#tarot-card');
    if (!el) return;
    el.classList.toggle('has-art', !!card.art);
    el.classList.toggle('is-long', Array.from(card.kr).length >= 6);
    var visual = card.art
      ? '<div class="tc-photo-wrap"><img class="tc-photo" src="' + escapeHtml(card.art) + '" alt="' + escapeHtml(card.kr) + ' 카드" decoding="async"></div>'
      : '<div class="tc-medallion">' + emblemSvg(card.emblem, '#F3DCA6') + '</div>';
    var topLabel = card.suit === 'major' ? card.roman : (card.suitKr || '') + ' · ' + card.roman;
    el.innerHTML =
      '<div class="tc-top">' + escapeHtml(topLabel) + '</div>' +
      '<div class="tc-visual">' + visual + '</div>' +
      '<div class="tc-plate"><span class="tc-en">' + escapeHtml(card.en) + '</span>' +
      '<strong class="tc-kr">' + escapeHtml(card.kr) + '</strong></div>';

    var img = $('.tc-photo', el);
    if (img) {
      img.addEventListener('error', function () {
        var v = $('.tc-visual', el);
        if (v) v.innerHTML = '<div class="tc-medallion">' + emblemSvg(card.emblem, '#F3DCA6') + '</div>';
        el.classList.remove('has-art');
      });
    }
  }

  function showCard(card) {
    state.currentCard = card;
    state.lastCardId = card.id;

    renderTarotCard(card);

    var nameEl = $('#card-name');
    if (nameEl) {
      var nameHtml = escapeHtml(card.kr);
      if (card.suit === 'major') nameHtml = '<span class="name-roman">' + escapeHtml(card.roman) + '</span>' + nameHtml;
      nameEl.innerHTML = nameHtml;
    }
    var suitEl = $('#card-suit');
    if (suitEl) {
      var suitMeta = (window.TAROT_SUITS && window.TAROT_SUITS[card.suit]) || null;
      suitEl.className = 'suit-badge is-' + (card.suit || 'major');
      suitEl.textContent = (suitMeta && suitMeta.kr) || card.suitKr || '메이저';
    }
    var colEl = $('#card-collection');
    if (colEl) {
      var deckLen = (window.TAROT_CARDS && window.TAROT_CARDS.length) || 78;
      colEl.textContent = deckLen + '장 중 오늘의 편지';
    }
    var kwEl = $('#card-keywords');
    if (kwEl) {
      kwEl.innerHTML = (card.keywords || []).map(function (k) {
        return '<span class="kw-chip">#' + escapeHtml(k) + '</span>';
      }).join('');
    }
    var reEl = $('#card-reality'); if (reEl) reEl.textContent = card.reality;
    var leEl = $('#card-letter'); if (leEl) leEl.textContent = card.letter;
    var ldEl = $('#letter-date'); if (ldEl) ldEl.textContent = todayShortKR();

    var hint = $('#save-hint');
    if (hint) {
      hint.textContent = '인스타 스토리(1080×1920)에 바로 올릴 수 있는 이미지로 저장돼요.';
      hint.classList.remove('is-success', 'is-error');
    }
  }

  function initLetterDraw() {
    var pickBoard = $('#pick-board');
    var reveal = $('#reveal');
    var btnSave = $('#btn-save');
    var btnRedraw = $('#btn-redraw');
    if (!pickBoard || !reveal) return;

    pickBoard.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.envelope-btn') : null;
      if (!btn || state.picking || !reveal.hidden) return;

      state.picking = true;
      var btns = $$('.envelope-btn', pickBoard);
      btns.forEach(function (b) {
        if (b === btn) b.classList.add('is-picked');
        else b.classList.add('is-dimmed');
      });

      var card = pickRandomCard();
      var wait = reducedMotion() ? 0 : 520;

      window.setTimeout(function () {
        btns.forEach(function (b) { b.classList.remove('is-picked', 'is-dimmed'); });
        pickBoard.classList.add('is-hidden');
        pickBoard.setAttribute('aria-hidden', 'true');

        showCard(card);
        reveal.hidden = false;
        reveal.classList.remove('is-flipping');
        void reveal.offsetWidth;
        reveal.classList.add('is-flipping');
        state.picking = false;

        reveal.setAttribute('tabindex', '-1');
        try { reveal.focus({ preventScroll: true }); } catch (err) { /* noop */ }
      }, wait);
    });

    if (btnRedraw) {
      btnRedraw.addEventListener('click', function () {
        reveal.hidden = true;
        reveal.classList.remove('is-flipping');
        state.currentCard = null;
        pickBoard.classList.remove('is-hidden');
        pickBoard.removeAttribute('aria-hidden');
        pickBoard.classList.remove('is-returning');
        void pickBoard.offsetWidth;
        pickBoard.classList.add('is-returning');
        try {
          pickBoard.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'center' });
        } catch (err) { /* noop */ }
      });
    }

    if (btnSave) {
      btnSave.addEventListener('click', async function () {
        if (!state.currentCard) return;
        var card = state.currentCard;
        var hint = $('#save-hint');
        var original = btnSave.innerHTML;
        btnSave.disabled = true;
        btnSave.textContent = '결과 카드 만드는 중...';
        try {
          var blob = await renderResultCardBlob(card);
          var filename = '타로우체국_오늘의편지_' + card.kr + '_' + todayIso() + '.png';
          downloadBlob(blob, filename);
          if (hint) {
            hint.textContent = '저장 완료! ' + filename + ' 파일이 다운로드 폴더에 저장됐어요. 인스타 스토리에 올려 보세요.';
            hint.classList.add('is-success');
            hint.classList.remove('is-error');
          }
        } catch (err) {
          console.error('결과 카드 저장 실패', err);
          if (hint) {
            hint.textContent = '이미지를 만들지 못했어요. 잠시 후 다시 눌러 주세요.';
            hint.classList.add('is-error');
            hint.classList.remove('is-success');
          }
        } finally {
          btnSave.disabled = false;
          btnSave.innerHTML = original;
        }
      });
    }
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
      if (a.parentNode) a.parentNode.removeChild(a);
    }, 2000);
  }

  /* ───────────────────────── 결과 카드 Canvas (1080×1920) ───────────────────────── */
  function roundRectPath(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawDiamond(ctx, cx, cy, r, color) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('image load failed: ' + src)); };
      img.src = src;
    });
  }

  function emblemDataUrl(type, stroke) {
    var body = (window.TAROT_EMBLEMS && window.TAROT_EMBLEMS[type]) || '';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="360" height="360" fill="none" stroke="' +
      stroke + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function ensureFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var loads = [];
    try {
      loads.push(document.fonts.load('400 64px Jua', '오늘의 편지'));
      loads.push(document.fonts.load('700 30px NanumSquareRound', '현실 팩폭'));
      loads.push(document.fonts.load('800 30px NanumSquareRound', '타로 우체국'));
    } catch (e) { /* noop */ }
    return Promise.all(loads).catch(function () { /* noop */ });
  }

  function drawTrackedText(ctx, text, cx, y, tracking) {
    var chars = Array.from(String(text));
    var widths = chars.map(function (ch) { return ctx.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + tracking * Math.max(0, chars.length - 1);
    var x = cx - total / 2;
    var prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    chars.forEach(function (ch, i) {
      ctx.fillText(ch, x, y);
      x += widths[i] + tracking;
    });
    ctx.textAlign = prevAlign;
    return total;
  }

  function wrapLines(ctx, text, maxWidth) {
    var lines = [];
    var paras = String(text || '').split('\n');
    paras.forEach(function (para) {
      var words = para.split(' ');
      var line = '';
      words.forEach(function (word) {
        var cand = line ? line + ' ' + word : word;
        if (ctx.measureText(cand).width <= maxWidth) { line = cand; return; }
        if (line) { lines.push(line); line = ''; }
        if (ctx.measureText(word).width > maxWidth) {
          var chunk = '';
          Array.from(word).forEach(function (ch) {
            if (chunk && ctx.measureText(chunk + ch).width > maxWidth) { lines.push(chunk); chunk = ch; }
            else chunk += ch;
          });
          line = chunk;
        } else {
          line = word;
        }
      });
      lines.push(line);
    });
    return lines.length ? lines : [''];
  }

  function drawImageContain(ctx, img, x, y, w, h) {
    // 카드 도안(테두리 포함)을 잘리지 않게 통째로 맞춘다
    var ir = img.width / img.height;
    var r = w / h;
    var dw, dh;
    if (ir > r) { dw = w; dh = w / ir; } else { dh = h; dw = h * ir; }
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function drawPaperSpeckle(ctx, W, H) {
    // 아주 옅은 한지 섬유 느낌 (고정 시드 없이도 부담 없이)
    ctx.save();
    for (var i = 0; i < 520; i++) {
      var x = Math.random() * W, y = Math.random() * H;
      var len = 4 + Math.random() * 14;
      var ang = (Math.random() - 0.5) * 0.9;
      ctx.strokeStyle = 'rgba(150,120,72,' + (0.025 + Math.random() * 0.035).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawResultQuoteBlock(ctx, opt, x, y, w) {
    var fontSize = 36;
    var lineH = 50;
    var lines;
    while (true) {
      ctx.font = '700 ' + fontSize + 'px NanumSquareRound, sans-serif';
      lines = wrapLines(ctx, opt.text, w - 64);
      if (lines.length <= 3 || fontSize <= 28) break;
      fontSize -= 2;
      lineH = Math.round(fontSize * 1.4);
    }
    var padX = 30, padTop = 22, padBottom = 26, labelH = 40, gap = 12;
    var h = padTop + labelH + gap + lines.length * lineH + padBottom - (lineH - fontSize);

    ctx.save();
    roundRectPath(ctx, x, y, w, h, 26);
    var g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, opt.bgTop);
    g.addColorStop(1, opt.bgBottom);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = opt.border;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.font = '800 24px NanumSquareRound, sans-serif';
    var lw = ctx.measureText(opt.label).width + 38;
    ctx.fillStyle = opt.labelBg;
    roundRectPath(ctx, x + padX, y + padTop, lw, labelH, labelH / 2);
    ctx.fill();
    ctx.fillStyle = '#FFF4E4';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(opt.label, x + padX + 19, y + padTop + labelH / 2 + 1);

    ctx.fillStyle = opt.textColor;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 ' + fontSize + 'px NanumSquareRound, sans-serif';
    var ty = y + padTop + labelH + gap + fontSize;
    lines.forEach(function (line) {
      ctx.fillText(line, x + padX, ty);
      ty += lineH;
    });
    ctx.restore();
    return h;
  }

  function drawResultTarotCard(ctx, card, x, y, w, h, artImg, emblemImg) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 26);
    var g = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
    g.addColorStop(0, '#FDF8EC');
    g.addColorStop(1, '#F6EBD6');
    ctx.fillStyle = g;
    ctx.fill();

    ctx.save();
    roundRectPath(ctx, x, y, w, h, 26);
    ctx.clip();

    if (artImg) {
      var pad = 16;
      var boxX = x + pad, boxY = y + pad, boxW = w - pad * 2, boxH = h - 184;
      ctx.save();
      roundRectPath(ctx, boxX, boxY, boxW, boxH, 16);
      ctx.clip();
      ctx.fillStyle = '#F6EBD6';
      ctx.fillRect(boxX, boxY, boxW, boxH);
      drawImageContain(ctx, artImg, boxX, boxY, boxW, boxH);
      ctx.restore();

      // plate divider
      var dy = y + h - 162;
      ctx.strokeStyle = 'rgba(181,148,91,.7)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x + 92, dy); ctx.lineTo(x + w / 2 - 18, dy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + w / 2 + 18, dy); ctx.lineTo(x + w - 92, dy); ctx.stroke();
      drawDiamond(ctx, x + w / 2, dy, 5.5, C.gold);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = C.goldDark;
      ctx.font = '800 21px NanumSquareRound, sans-serif';
      var plateLine = card.suit === 'major' ? (card.roman + ' · ' + card.en) : card.en;
      drawTrackedText(ctx, plateLine, x + w / 2, y + h - 112, 2.2);
      ctx.fillStyle = C.green;
      var krSizeA = 62;
      ctx.font = '400 ' + krSizeA + 'px Jua, NanumSquareRound, sans-serif';
      while (krSizeA > 38 && ctx.measureText(card.kr).width > w - 84) {
        krSizeA -= 2;
        ctx.font = '400 ' + krSizeA + 'px Jua, NanumSquareRound, sans-serif';
      }
      ctx.fillText(card.kr, x + w / 2, y + h - 36);
    } else {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = C.goldDark;
      ctx.font = '400 46px Jua, NanumSquareRound, sans-serif';
      drawTrackedText(ctx, card.roman, x + w / 2, y + 76, 4);

      var mx = x + w / 2, my = y + h * 0.42, mr = 132;
      var mg = ctx.createRadialGradient(mx - 44, my - 54, 18, mx, my, mr);
      mg.addColorStop(0, '#3F785F');
      mg.addColorStop(0.55, '#1B4032');
      mg.addColorStop(1, '#0F2820');
      ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fillStyle = mg; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#D9B87A'; ctx.stroke();
      ctx.beginPath(); ctx.arc(mx, my, mr - 14, 0, Math.PI * 2);
      ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(243,220,166,.35)'; ctx.stroke();
      if (emblemImg) ctx.drawImage(emblemImg, mx - 88, my - 88, 176, 176);

      var ddy = y + h - 196;
      ctx.strokeStyle = 'rgba(181,148,91,.7)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x + 92, ddy); ctx.lineTo(x + w / 2 - 18, ddy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + w / 2 + 18, ddy); ctx.lineTo(x + w - 92, ddy); ctx.stroke();
      drawDiamond(ctx, x + w / 2, ddy, 5.5, C.gold);

      ctx.fillStyle = C.goldDark;
      ctx.font = '800 22px NanumSquareRound, sans-serif';
      drawTrackedText(ctx, card.en, x + w / 2, y + h - 150, 2.4);
      ctx.fillStyle = C.green;
      var krSizeB = 66;
      ctx.font = '400 ' + krSizeB + 'px Jua, NanumSquareRound, sans-serif';
      while (krSizeB > 38 && ctx.measureText(card.kr).width > w - 84) {
        krSizeB -= 2;
        ctx.font = '400 ' + krSizeB + 'px Jua, NanumSquareRound, sans-serif';
      }
      ctx.fillText(card.kr, x + w / 2, y + h - 74);
    }
    ctx.restore();

    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 3;
    roundRectPath(ctx, x, y, w, h, 26);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(181,148,91,.55)';
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, x + 8, y + 8, w - 16, h - 16, 19);
    ctx.stroke();
    ctx.restore();
  }

  async function renderResultCardBlob(card) {
    await ensureFonts();

    var emblemImg = null;
    var artImg = null;
    if (card.art) {
      try { artImg = await loadImage(card.art); } catch (e) { artImg = null; }
    }
    if (!artImg) {
      try { emblemImg = await loadImage(emblemDataUrl(card.emblem, '#F3DCA6')); } catch (e) { emblemImg = null; }
    }

    var W = 1080, H = 1920;
    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas 2d context unavailable');

    // 종이 배경
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#FBF6EB');
    bg.addColorStop(1, '#EFE5D1');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    var rg = ctx.createRadialGradient(800, 200, 40, 800, 200, 760);
    rg.addColorStop(0, 'rgba(255,248,230,.95)');
    rg.addColorStop(1, 'rgba(255,248,230,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);
    drawPaperSpeckle(ctx, W, H);

    // 프레임
    ctx.strokeStyle = C.green;
    ctx.lineWidth = 4;
    roundRectPath(ctx, 44, 44, W - 88, H - 88, 40);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(181,148,91,.75)';
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, 60, 60, W - 120, H - 120, 28);
    ctx.stroke();

    // 날짜 칩
    var chipText = todayShortKR() + ' · 타로 우체국 · ' + (card.suitKr || '메이저');
    ctx.font = '800 30px NanumSquareRound, sans-serif';
    var cw = ctx.measureText(chipText).width + 84;
    ctx.fillStyle = C.green;
    roundRectPath(ctx, W / 2 - cw / 2, 98, cw, 64, 32);
    ctx.fill();
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, W / 2 - cw / 2, 98, cw, 64, 32);
    ctx.stroke();
    ctx.fillStyle = C.goldPale;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(chipText, W / 2, 131);

    // 제목
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = C.inkSoft;
    ctx.font = '400 62px Jua, NanumSquareRound, sans-serif';
    ctx.fillText('오늘 당신에게', W / 2, 230);
    ctx.fillStyle = C.green;
    ctx.font = '400 104px Jua, NanumSquareRound, sans-serif';
    ctx.fillText('도착한 편지', W / 2, 342);

    // 타로 카드
    var cardW = 468, cardH = 708;
    var cx0 = (W - cardW) / 2, cy0 = 388;
    drawResultTarotCard(ctx, card, cx0, cy0, cardW, cardH, artImg, emblemImg);

    // 편지 본문 (현실 팩폭 + 다정한 한 줄)
    var blockX = 110, blockW = 860;
    var yCursor = cy0 + cardH + 46;
    var h1 = drawResultQuoteBlock(ctx, {
      label: '현실 팩폭',
      text: card.reality,
      bgTop: 'rgba(122,36,51,.10)',
      bgBottom: 'rgba(122,36,51,.045)',
      border: 'rgba(122,36,51,.32)',
      labelBg: C.burgundy,
      textColor: '#33202a'
    }, blockX, yCursor, blockW);
    yCursor += h1 + 22;

    var h2 = drawResultQuoteBlock(ctx, {
      label: '다정한 한 줄',
      text: card.letter,
      bgTop: 'rgba(24,55,44,.10)',
      bgBottom: 'rgba(24,55,44,.04)',
      border: 'rgba(24,55,44,.3)',
      labelBg: C.green,
      textColor: '#1D3B30'
    }, blockX, yCursor, blockW);
    yCursor += h2;

    // 푸터 (본문이 길어도 겹치지 않도록 남은 공간 기준)
    var footerY = Math.max(yCursor + 58, 1712);
    footerY = Math.min(footerY, H - 150);
    ctx.strokeStyle = 'rgba(181,148,91,.7)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(310, footerY); ctx.lineTo(W / 2 - 20, footerY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2 + 20, footerY); ctx.lineTo(W - 310, footerY); ctx.stroke();
    drawDiamond(ctx, W / 2, footerY, 6, C.gold);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = C.green;
    ctx.font = '400 44px Jua, NanumSquareRound, sans-serif';
    ctx.fillText('@tarot.post.kr', W / 2, footerY + 62);
    ctx.fillStyle = C.inkSoft;
    ctx.font = '800 23px NanumSquareRound, sans-serif';
    ctx.fillText('타로 우체국 · 78장 중 오늘의 편지 한 장', W / 2, footerY + 106);

    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob);
        else reject(new Error('toBlob failed'));
      }, 'image/png');
    });
  }

  /* ───────────────────────── 02 · 내 띠 오늘의 운세 찾기 ───────────────────────── */
  function dayStamp(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return NaN;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function zodiacDaysOf(data) {
    if (!data) return [];
    if (Array.isArray(data.days) && data.days.length) {
      return data.days.filter(function (d) { return d && Array.isArray(d.items) && d.items.length; });
    }
    // 예전 단일 날짜 형식 호환
    if (Array.isArray(data.items) && data.items.length) return [data];
    return [];
  }

  function pickZodiacDay(days, iso) {
    // 오늘(KST) 날짜와 정확히 맞는 날을 고르고, 없으면 가장 가까운 날짜로 폴백
    var exact = null;
    var nearest = null;
    var nearestDiff = Infinity;
    var target = dayStamp(iso);
    days.forEach(function (d) {
      if (d.date === iso) exact = d;
      var t = dayStamp(d.date);
      if (isNaN(t) || isNaN(target)) return;
      var diff = Math.abs(t - target);
      if (diff < nearestDiff) { nearestDiff = diff; nearest = d; }
    });
    if (exact) return { day: exact, exact: true };
    if (nearest) return { day: nearest, exact: false };
    return { day: days[0], exact: false };
  }

  async function loadZodiac() {
    var url = (state.config && state.config.zodiacDataUrl) || 'data/zodiac.json';
    try {
      var res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var raw = await res.json();
      var days = zodiacDaysOf(raw);
      if (!days.length) throw new Error('zodiac data empty');
      var picked = pickZodiacDay(days, todayIso());
      state.zodiac = picked.day;
      renderZodiac(picked.day, picked.exact);
    } catch (err) {
      console.error('띠별 운세를 불러오지 못했어요.', err);
      var sub = $('#zodiac-sub');
      if (sub) sub.textContent = '띠별 운세를 불러오지 못했어요. 잠시 후 새로고침해 주세요.';
    }
  }

  function renderZodiac(data, isExact) {
    var sub = $('#zodiac-sub');
    var dateLabel = data.dateLabel || data.shortDate || '';
    if (sub) {
      sub.textContent = isExact === false
        ? dateLabel + ' 기준 · 1위부터 12위까지'
        : dateLabel + ' 오늘의 운세 · 1위부터 12위까지';
    }
    var rdate = $('#ranking-date');
    if (rdate) rdate.textContent = data.shortDate || data.dateLabel || '';

    var byShort = {};
    data.items.forEach(function (it) { byShort[it.short] = it; });

    // 12띠 선택 칩 (전통 순서)
    var chips = $('#zodiac-chips');
    if (chips) {
      var order = ZODIAC_ORDER.filter(function (s) { return byShort[s]; });
      data.items.forEach(function (it) { if (order.indexOf(it.short) === -1) order.push(it.short); });
      chips.innerHTML = order.map(function (short) {
        var it = byShort[short];
        return '<button class="zchip" type="button" data-zodiac="' + escapeHtml(it.short) +
          '" aria-pressed="false"><span class="zh" aria-hidden="true">' + escapeHtml(it.hanja) +
          '</span>' + escapeHtml(it.name) + '</button>';
      }).join('');
      chips.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.zchip') : null;
        if (!btn) return;
        selectZodiac(btn.getAttribute('data-zodiac'));
      });
    }

    // 1~12위 전체 순위
    var list = $('#ranking-list');
    if (list) {
      var sorted = data.items.slice().sort(function (a, b) { return a.rank - b.rank; });
      list.innerHTML = sorted.map(function (it) {
        return '<li><button class="rank-row" type="button" data-zodiac="' + escapeHtml(it.short) + '">' +
          '<span class="rr-rank">' + it.rank + '위</span>' +
          '<span class="rr-badge' + (it.rank <= 2 ? ' is-top' : '') + '" aria-hidden="true">' + escapeHtml(it.hanja) + '</span>' +
          '<span class="rr-name">' + escapeHtml(it.name) + '</span>' +
          '<span class="rr-advice">' + escapeHtml(it.advice) + '</span>' +
          '<span class="rr-score">' + it.score + '점</span>' +
          '</button></li>';
      }).join('');
      list.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.rank-row') : null;
        if (!btn) return;
        selectZodiac(btn.getAttribute('data-zodiac'));
      });
    }
  }

  function selectZodiac(short) {
    if (!state.zodiac) return;
    var item = null;
    state.zodiac.items.forEach(function (it) { if (it.short === short) item = it; });
    if (!item) return;
    state.selectedZodiac = short;

    $$('.zchip').forEach(function (chip) {
      var on = chip.getAttribute('data-zodiac') === short;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('.rank-row').forEach(function (row) {
      row.classList.toggle('is-active', row.getAttribute('data-zodiac') === short);
    });

    var spot = $('#zodiac-spot');
    if (!spot) return;
    spot.classList.remove('is-empty');
    spot.innerHTML =
      '<div class="spot-top">' +
        '<div class="spot-badge" aria-hidden="true"><span class="spot-hanja">' + escapeHtml(item.hanja) + '</span></div>' +
        '<div class="spot-title">' +
          '<span class="spot-rank">오늘 <b>' + item.rank + '위</b></span>' +
          '<h3>' + escapeHtml(item.name) + '</h3>' +
        '</div>' +
        '<div class="spot-score" aria-label="오늘의 점수 ' + item.score + '점"><span class="score-num">' + item.score + '</span><span class="score-unit">점</span></div>' +
      '</div>' +
      '<div class="spot-meter" role="img" aria-label="운세 점수 ' + item.score + '점"><div class="meter-fill" style="width:0%"></div></div>' +
      '<div class="spot-advice"><span class="quote-label">오늘의 현실 조언</span><p>' + escapeHtml(item.advice) + '</p></div>';

    spot.classList.remove('is-pop');
    void spot.offsetWidth;
    spot.classList.add('is-pop');

    var fill = $('.meter-fill', spot);
    if (fill) {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () { fill.style.width = item.score + '%'; });
      });
    }
  }

  /* ───────────────────────── 03 · 고민 사연 우체통 ───────────────────────── */
  function readLetters() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function writeLetters(arr) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(arr)); return true; }
    catch (e) { return false; }
  }

  function saveLetter(letter) {
    var arr = readLetters();
    arr = arr.filter(function (l) { return l && l.id !== letter.id; });
    arr.unshift(letter);
    if (arr.length > 30) arr = arr.slice(0, 30);
    var ok = writeLetters(arr);
    renderSentbox();
    return ok;
  }

  function buildCopyText(letter) {
    var lb = (state.config && state.config.letterbox) || DEFAULT_CONFIG.letterbox;
    var tpl = lb.copyTemplate || DEFAULT_CONFIG.letterbox.copyTemplate;
    return String(tpl)
      .replace(/\{category\}/g, letter.category || '기타')
      .replace(/\{nickname\}/g, letter.nickname ? letter.nickname : '익명')
      .replace(/\{message\}/g, letter.message || '')
      .replace(/\{date\}/g, letter.dateLabel || '');
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fallback below */ }
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  async function deliverLetter(letter) {
    var lb = (state.config && state.config.letterbox) || DEFAULT_CONFIG.letterbox;
    try {
      if (lb.endpoint) {
        var res = await fetch(lb.endpoint, {
          method: lb.endpointMethod || 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            category: letter.category,
            nickname: letter.nickname,
            message: letter.message,
            createdAt: letter.createdAt
          })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return { external: true, ok: true };
      }
      if (lb.googleFormUrl && lb.googleFormFields && lb.googleFormFields.message) {
        // 구글 폼(formResponse)은 mode:'no-cors'라 응답 내용을 읽을 수 없어요.
        // 요청이 끝없이 걸리지 않도록 12초 제한을 두고, 시간 안에 끝나지 않으면 실패로 안내합니다.
        var params = new URLSearchParams();
        if (lb.googleFormFields.category) params.append(lb.googleFormFields.category, letter.category);
        if (lb.googleFormFields.nickname) params.append(lb.googleFormFields.nickname, letter.nickname || '');
        params.append(lb.googleFormFields.message, letter.message);

        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var timer = ctrl ? window.setTimeout(function () { ctrl.abort(); }, 12000) : null;
        try {
          await fetch(lb.googleFormUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
            body: params.toString(),
            signal: ctrl ? ctrl.signal : undefined
          });
        } finally {
          if (timer) window.clearTimeout(timer);
        }
        return { external: true, ok: true };
      }
    } catch (err) {
      console.warn('사연 외부 전송에 실패했어요. 기기에 보관합니다.', err);
      return { external: true, ok: false };
    }
    return { external: false, ok: true };
  }

  function formatWhen(letter) {
    return letter.dateLabel || '';
  }

  function renderSentbox() {
    var list = $('#sent-list');
    var count = $('#sent-count');
    var empty = $('#sent-empty');
    if (!list) return;
    var arr = readLetters();
    if (count) count.textContent = arr.length + '통';
    if (empty) empty.hidden = arr.length > 0;
    list.innerHTML = arr.map(function (l) {
      var who = l.nickname ? escapeHtml(l.nickname) : '익명';
      return '<li class="sent-item" data-id="' + escapeHtml(l.id) + '">' +
        '<div class="sent-top">' +
          '<span class="sent-cat">' + escapeHtml(l.category || '기타') + '</span>' +
          '<span class="sent-who">From. ' + who + '</span>' +
          '<span class="sent-when">' + escapeHtml(formatWhen(l)) + '</span>' +
        '</div>' +
        '<p class="sent-text">' + escapeHtml(l.message || '') + '</p>' +
        '<div class="sent-tools">' +
          '<button class="mini-btn" type="button" data-action="copy">사연 복사</button>' +
          '<button class="mini-btn is-danger" type="button" data-action="delete">삭제</button>' +
        '</div>' +
      '</li>';
    }).join('');
  }

  function showFormError(form, msg, focusEl) {
    var err = $('#form-error');
    if (err) { err.textContent = msg; err.hidden = false; }
    form.classList.remove('is-shake');
    void form.offsetWidth;
    form.classList.add('is-shake');
    if (focusEl && focusEl.focus) {
      try { focusEl.focus({ preventScroll: false }); } catch (e) { /* noop */ }
    }
  }

  function hideFormError() {
    var err = $('#form-error');
    if (err) { err.hidden = true; err.textContent = ''; }
  }

  function updateStoryCount() {
    var ta = $('#story');
    var c = $('#story-count');
    if (ta && c) c.textContent = String(ta.value.length);
  }

  function showSealFeedback(letter, delivered) {
    var form = $('#letter-form');
    var fb = $('#seal-feedback');
    if (!form || !fb) return;
    form.hidden = true;
    fb.hidden = false;
    state.currentLetter = letter;

    var desc = $('#seal-desc');
    if (desc) {
      if (delivered && delivered.external && delivered.ok) {
        desc.textContent = '사연이 타로 우체국 우체통으로 안전하게 도착했어요. 답장은 인스타 DM으로 보내드릴게요.';
      } else if (delivered && delivered.external && !delivered.ok) {
        desc.textContent = '지금은 전송이 잘 안 돼서 이 기기의 보낸 사연함에 보관했어요. 사연 복사 버튼으로 복사해서 인스타 DM으로 보내 주세요.';
      } else {
        desc.textContent = '사연이 이 기기의 보낸 사연함에 안전하게 보관됐어요. 인스타 DM으로 보내려면 아래 복사 버튼을 눌러 주세요.';
      }
    }

    var sum = $('#seal-summary');
    if (sum) {
      sum.innerHTML = '<div class="ss-meta"><span class="ss-cat">' + escapeHtml(letter.category) + '</span>' +
        (letter.nickname ? '<span class="ss-nick">From. ' + escapeHtml(letter.nickname) + '</span>' : '') +
        '<span class="ss-nick">' + escapeHtml(formatWhen(letter)) + '</span></div>' +
        '<p class="ss-body" style="margin:0;white-space:pre-wrap;word-break:break-word;">' + escapeHtml(letter.message) + '</p>';
    }

    var cs = $('#copy-status');
    if (cs) { cs.textContent = ''; cs.classList.remove('is-error'); }

    var stamp = $('.seal-stamp', fb);
    if (stamp && !reducedMotion()) {
      stamp.style.animation = 'none';
      void stamp.offsetWidth;
      stamp.style.animation = '';
    }
    try { fb.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) { /* noop */ }
  }

  function initLetterbox() {
    var form = $('#letter-form');
    if (!form) return;
    var story = $('#story');
    var nickname = $('#nickname');
    var btnSubmit = $('#btn-submit');
    var fb = $('#seal-feedback');
    var btnCopy = $('#btn-copy-letter');
    var btnNew = $('#btn-new-letter');
    var copyStatus = $('#copy-status');
    var sentList = $('#sent-list');

    if (story) story.addEventListener('input', updateStoryCount);
    updateStoryCount();

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (state.submitting) return;
      hideFormError();

      var catInput = $('input[name="category"]:checked', form);
      var category = catInput ? catInput.value : '';
      var nick = nickname ? nickname.value.trim().slice(0, 20) : '';
      var message = story ? story.value.trim() : '';

      if (!category) { showFormError(form, '고민 카테고리를 하나 골라 주세요.', $('input[name="category"]', form)); return; }
      if (message.length < 5) { showFormError(form, '사연을 5자 이상 적어 주세요. 짧아도 괜찮아요.', story); return; }
      if (message.length > 600) { showFormError(form, '사연은 600자까지 적을 수 있어요.', story); return; }

      state.submitting = true;
      var originalLabel = btnSubmit ? btnSubmit.textContent : '';
      if (btnSubmit) { btnSubmit.disabled = true; btnSubmit.textContent = '편지를 봉인하는 중...'; }

      var letter = {
        id: 'L' + Date.now() + Math.floor(Math.random() * 1000),
        category: category,
        nickname: nick,
        message: message,
        createdAt: new Date().toISOString(),
        dateLabel: todayShortKR()
      };

      var delivered = await deliverLetter(letter);
      var saved = saveLetter(letter);

      state.submitting = false;
      if (btnSubmit) { btnSubmit.disabled = false; btnSubmit.textContent = originalLabel || '우체통에 편지 넣기 ✉️'; }

      if (!saved) {
        // 저장 공간을 못 쓴 경우에도 복사·DM은 가능하게 피드백을 띄운다
        console.warn('localStorage에 사연을 저장하지 못했어요.');
      }
      showSealFeedback(letter, delivered);
    });

    if (btnCopy) {
      btnCopy.addEventListener('click', async function () {
        if (!state.currentLetter) return;
        var ok = await copyText(buildCopyText(state.currentLetter));
        if (copyStatus) {
          if (ok) {
            copyStatus.textContent = '사연이 복사됐어요! 인스타 DM을 열어 붙여넣어 보내 주세요.';
            copyStatus.classList.remove('is-error');
          } else {
            copyStatus.textContent = '복사가 잘 안 됐어요. 사연을 길게 눌러 직접 복사해 주세요.';
            copyStatus.classList.add('is-error');
          }
        }
      });
    }

    if (btnNew) {
      btnNew.addEventListener('click', function () {
        form.reset();
        updateStoryCount();
        hideFormError();
        state.currentLetter = null;
        fb.hidden = true;
        form.hidden = false;
        try { form.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) { /* noop */ }
        var firstCat = $('input[name="category"]', form);
        if (firstCat) { try { firstCat.focus({ preventScroll: true }); } catch (e2) { /* noop */ } }
      });
    }

    if (sentList) {
      sentList.addEventListener('click', async function (e) {
        var btn = e.target.closest ? e.target.closest('[data-action]') : null;
        if (!btn) return;
        var itemEl = btn.closest('.sent-item');
        if (!itemEl) return;
        var id = itemEl.getAttribute('data-id');
        var arr = readLetters();
        var letter = null;
        arr.forEach(function (l) { if (l && l.id === id) letter = l; });
        if (!letter) return;

        if (btn.getAttribute('data-action') === 'copy') {
          var ok = await copyText(buildCopyText(letter));
          btn.textContent = ok ? '복사됨!' : '복사 실패';
          window.setTimeout(function () { btn.textContent = '사연 복사'; }, 1600);
        } else if (btn.getAttribute('data-action') === 'delete') {
          var next = readLetters().filter(function (l) { return l && l.id !== id; });
          writeLetters(next);
          renderSentbox();
        }
      });
    }
  }

  /* ───────────────────────── 내비게이션 스크롤 스파이 ───────────────────────── */
  function initScrollSpy() {
    var ids = ['letter', 'zodiac', 'letterbox'];
    var links = $$('[data-nav]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var visible = {};
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      var activeId = null;
      ids.forEach(function (id) { if (!activeId && visible[id]) activeId = id; });
      if (!activeId) return;
      links.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('data-nav') === activeId);
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) obs.observe(el); });
  }

  /* ───────────────────────── 시작 ───────────────────────── */
  async function init() {
    var hd = $('#hero-date');
    if (hd) hd.textContent = todayShortKR();
    var ld = $('#letter-date');
    if (ld) ld.textContent = todayShortKR();

    initLetterDraw();
    initLetterbox();
    initScrollSpy();
    renderSentbox();

    try { await loadConfig(); } catch (e) { /* config는 기본값으로 대체됨 */ }
    await loadZodiac();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
