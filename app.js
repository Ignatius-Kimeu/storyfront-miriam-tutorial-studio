/* MIRIAM TUTORIAL STUDIO — shared behaviour. Vanilla, no libraries. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Splash ---------- */
  var splash = document.getElementById('splash');
  if (splash) {
    var hide = function () { setTimeout(function () { splash.classList.add('gone'); }, reduced ? 0 : 620); };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide);
    setTimeout(hide, 2600);
  }

  /* ---------- Smart sticky header ---------- */
  /* Comes back on any upward scroll, from anywhere on the page. */
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var last = window.pageYOffset, ticking = false;
    var onScroll = function () {
      var y = window.pageYOffset;
      if (y > last && y > 220) hdr.classList.add('up');
      else hdr.classList.remove('up');
      last = y;
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
  }

  /* ---------- Mobile nav ---------- */
  var burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.classList.toggle('x', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open'); burger.classList.remove('x');
        burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var rv = document.querySelectorAll('.rv');
  if (rv.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      rv.forEach(function (el) { el.classList.add('in'); });
    } else {
      /* threshold 0, not a ratio: the gallery grid is taller than the viewport, and
         any ratio above 0 can never be satisfied for an element that big. Fire on the
         top edge crossing instead, held back slightly by the bottom rootMargin. */
      var ro = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
      }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
      rv.forEach(function (el) { ro.observe(el); });
    }
  }

  /* ---------- Photo lightbox ---------- */
  var lb = document.getElementById('lb');
  if (lb) {
    var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile'));
    var img = lb.querySelector('.lb-stage img'),
        cap = lb.querySelector('.lb-cap'),
        counter = lb.querySelector('.lb-count'),
        idx = 0, opener = null;

    /* One-off WebP check so the lightbox can serve the lighter file where it's
       supported and fall back to JPEG where it isn't. */
    var canWebp = (function () {
      try {
        var c = document.createElement('canvas');
        return c.toDataURL('image/webp').indexOf('data:image/webp') === 0;
      } catch (e) { return false; }
    })();

    var show = function (i) {
      idx = (i + tiles.length) % tiles.length;
      var t = tiles[idx];
      img.classList.remove('ready');
      var full = (canWebp && t.getAttribute('data-webp')) || t.getAttribute('data-full');
      var title = t.getAttribute('data-title') || '', detail = t.getAttribute('data-detail') || '';
      var pre = new Image();
      pre.onload = function () { img.src = full; img.alt = title; img.classList.add('ready'); };
      pre.src = full;
      cap.innerHTML = '<b></b><span></span>';
      cap.querySelector('b').textContent = title;
      cap.querySelector('span').textContent = detail;
      counter.textContent = (idx + 1) + ' / ' + tiles.length;
    };
    var open = function (i, from) {
      opener = from || null;
      lb.classList.add('open'); show(i);
      requestAnimationFrame(function () { lb.classList.add('show'); });
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus();
    };
    var close = function () {
      lb.classList.remove('show');
      setTimeout(function () { lb.classList.remove('open'); img.removeAttribute('src'); }, 340);
      document.body.style.overflow = '';
      if (opener) opener.focus();
    };

    tiles.forEach(function (t, i) { t.addEventListener('click', function () { open(i, t); }); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-nav.prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.lb-nav.next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ---------- Films ---------- */
  var films = document.querySelectorAll('.film');
  if (films.length) {
    var current = null; /* only one reel may have sound at a time */

    var muteAll = function (except) {
      films.forEach(function (f) {
        if (f === except) return;
        var v = f.querySelector('video'), b = f.querySelector('.snd');
        v.muted = true;
        if (b) { b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Turn sound on'); b.innerHTML = ICON_MUTE; }
      });
    };

    if ('IntersectionObserver' in window) {
      var vo = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target.querySelector('video');
          if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          else {
            v.pause();
            if (!v.muted) { v.muted = true; var b = e.target.querySelector('.snd');
              if (b) { b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Turn sound on'); b.innerHTML = ICON_MUTE; } }
          }
        });
      }, { threshold: 0.45 });
      films.forEach(function (f) { vo.observe(f); });
    }

    films.forEach(function (f) {
      var v = f.querySelector('video'), snd = f.querySelector('.snd'), fs = f.querySelector('.fs');
      if (snd) snd.addEventListener('click', function () {
        var on = v.muted;
        if (on) { muteAll(f); v.muted = false; var p = v.play(); if (p && p.catch) p.catch(function () {}); current = f; }
        else { v.muted = true; current = null; }
        snd.setAttribute('aria-pressed', on ? 'true' : 'false');
        snd.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
        snd.innerHTML = on ? ICON_SOUND : ICON_MUTE;
      });
      if (fs) fs.addEventListener('click', function () { openVideo(v.currentSrc || v.querySelector('source').src); });
      v.addEventListener('click', function () { openVideo(v.currentSrc || v.querySelector('source').src); });
    });
  }

  var ICON_MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m17 9 4 6m0-6-4 6"/></svg>';
  var ICON_SOUND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/></svg>';

  /* ---------- Fullscreen video overlay ---------- */
  var vlb = document.getElementById('vlb');
  function openVideo(src) {
    if (!vlb) return;
    var v = vlb.querySelector('video');
    document.querySelectorAll('.film video').forEach(function (x) { x.pause(); });
    v.src = src; v.muted = false; v.currentTime = 0;
    vlb.classList.add('open'); document.body.style.overflow = 'hidden';
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    vlb.querySelector('.lb-btn').focus();
  }
  if (vlb) {
    var closeVideo = function () {
      var v = vlb.querySelector('video');
      v.pause(); v.removeAttribute('src'); v.load();
      vlb.classList.remove('open'); document.body.style.overflow = '';
    };
    vlb.querySelector('.lb-btn').addEventListener('click', closeVideo);
    vlb.addEventListener('click', function (e) { if (e.target === vlb) closeVideo(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && vlb.classList.contains('open')) closeVideo();
    });
  }

  /* ---------- Booking wizard ---------- */
  var bk = document.getElementById('bk');
  if (bk) {
    var WA = '255797792115';
    var MAIL = 'Miriam.muhamba@gmail.com';
    var panes = Array.prototype.slice.call(bk.querySelectorAll('.bk-pane'));
    var bars = Array.prototype.slice.call(bk.querySelectorAll('.bk-steps div'));
    var back = bk.querySelector('.bk-back'), next = bk.querySelector('.bk-next');
    var countEl = bk.querySelector('.bk-count');
    var step = 0;
    var data = { occasion: '', date: '', time: '', where: '', venue: '', name: '', phone: '', faces: '1', notes: '' };

    var paint = function () {
      panes.forEach(function (p, i) { p.classList.toggle('on', i === step); });
      bars.forEach(function (b, i) {
        b.classList.toggle('done', i < step);
        b.classList.toggle('now', i === step);
      });
      countEl.textContent = 'Step ' + (step + 1) + ' of ' + panes.length;
      back.style.visibility = step === 0 ? 'hidden' : 'visible';
      next.hidden = step === panes.length - 1;
      if (step === panes.length - 1) fillSummary();
      var h = panes[step].querySelector('h3');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    };

    /* Occasion chips */
    bk.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        bk.querySelectorAll('.chip').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
        c.setAttribute('aria-pressed', 'true');
        data.occasion = c.getAttribute('data-val');
        var e = bk.querySelector('#err-occasion'); if (e) e.classList.remove('on');
      });
    });

    /* Clear a field's error the moment it's edited */
    bk.querySelectorAll('input,select,textarea').forEach(function (f) {
      f.addEventListener('input', function () {
        var w = f.closest('.fld');
        if (w) { w.classList.remove('bad'); var e = w.querySelector('.err'); if (e) e.classList.remove('on'); }
      });
    });

    var fail = function (id, msg) {
      var f = bk.querySelector('#' + id), w = f.closest('.fld'), e = w.querySelector('.err');
      w.classList.add('bad'); e.textContent = msg; e.classList.add('on');
      f.focus();
      return false;
    };

    var validate = function () {
      if (step === 0) {
        if (!data.occasion) {
          var e = bk.querySelector('#err-occasion');
          e.textContent = 'Pick an occasion to carry on.'; e.classList.add('on');
          return false;
        }
        return true;
      }
      if (step === 1) {
        var d = bk.querySelector('#f-date'), t = bk.querySelector('#f-time');
        if (!d.value) return fail('f-date', 'Miriam needs the date of the event.');
        if (!t.value) return fail('f-time', 'What time should she be ready for you?');
        data.date = d.value; data.time = t.value;
        return true;
      }
      if (step === 2) {
        var w = bk.querySelector('#f-where'), v = bk.querySelector('#f-venue');
        if (!w.value) return fail('f-where', 'Choose where the makeup is happening.');
        if (w.value !== 'At the studio in Sinza' && !v.value.trim())
          return fail('f-venue', 'Add the area or venue so she can plan travel.');
        data.where = w.value; data.venue = v.value.trim();
        return true;
      }
      if (step === 3) {
        var n = bk.querySelector('#f-name'), p = bk.querySelector('#f-phone');
        if (!n.value.trim()) return fail('f-name', 'Please add your name.');
        if (p.value.replace(/\D/g, '').length < 9) return fail('f-phone', 'Add a number she can reach you on.');
        data.name = n.value.trim(); data.phone = p.value.trim();
        data.faces = bk.querySelector('#f-faces').value;
        data.notes = bk.querySelector('#f-notes').value.trim();
        return true;
      }
      return true;
    };

    var prettyDate = function (iso) {
      if (!iso) return '';
      var p = iso.split('-');
      var d = new Date(+p[0], +p[1] - 1, +p[2]);
      if (isNaN(d)) return iso;
      return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    };
    var prettyTime = function (t) {
      if (!t) return '';
      var p = t.split(':'), h = +p[0], m = p[1];
      var ap = h >= 12 ? 'pm' : 'am', hh = h % 12 || 12;
      return hh + ':' + m + ' ' + ap;
    };

    var place = function () {
      if (data.where === 'At the studio in Sinza') return data.where;
      return data.where + (data.venue ? ' — ' + data.venue : '');
    };

    function fillSummary() {
      var set = function (k, v) { var el = bk.querySelector('[data-sum="' + k + '"]'); if (el) el.textContent = v || '—'; };
      set('occasion', data.occasion);
      set('date', prettyDate(data.date));
      set('time', prettyTime(data.time));
      set('where', place());
      set('name', data.name);
      set('phone', data.phone);
      set('faces', data.faces + (data.faces === '1' ? ' person' : ' people'));
      set('notes', data.notes);
    }

    /* Built in the order her own booking policy asks for it */
    var message = function () {
      return 'Hello Miriam,\n\n' +
        'I would like to book Miriam Tutorial Studio.\n\n' +
        'Name: ' + data.name + '\n' +
        'Occasion: ' + data.occasion + '\n' +
        'Date: ' + prettyDate(data.date) + '\n' +
        'Time: ' + prettyTime(data.time) + '\n' +
        'Location: ' + place() + '\n' +
        'Faces to make up: ' + data.faces + '\n' +
        'Phone: ' + data.phone + '\n' +
        (data.notes ? 'Notes: ' + data.notes + '\n' : '') +
        '\nI understand a 50% deposit confirms the booking.\n\n' +
        'Sent from the Miriam Tutorial Studio website.';
    };

    next.addEventListener('click', function () {
      if (!validate()) return;
      if (step < panes.length - 1) { step++; paint(); }
    });
    back.addEventListener('click', function () { if (step > 0) { step--; paint(); } });

    var wa = bk.querySelector('.send-wa'), em = bk.querySelector('.send-mail');
    if (wa) wa.addEventListener('click', function () {
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(message()), '_blank', 'noopener');
    });
    if (em) em.addEventListener('click', function () {
      var subj = 'Booking request — ' + data.occasion + ' on ' + prettyDate(data.date);
      window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(message());
    });

    /* No dates in the past */
    var dEl = bk.querySelector('#f-date');
    if (dEl) dEl.min = new Date().toISOString().split('T')[0];

    var wEl = bk.querySelector('#f-where');
    if (wEl) wEl.addEventListener('change', function () {
      var vw = bk.querySelector('#venue-wrap');
      var studio = wEl.value === 'At the studio in Sinza';
      vw.style.display = studio ? 'none' : '';
    });

    paint();
  }

  /* ---------- Year ---------- */
  document.querySelectorAll('.yr').forEach(function (e) { e.textContent = new Date().getFullYear(); });
})();
