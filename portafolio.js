/* ==========================================================================
   717 SOCIAL CREATIVE — PORTAFOLIO
   Solo se carga en portafolio.html (después de script.js).

   Índice
   01. Filtros (Todos / Reels / Fotografía)
   02. Vista previa de reels al pasar el cursor
   03. Lightbox (abrir, navegar, teclado y gesto de deslizar)
   ========================================================================== */
(function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var pieces = Array.prototype.slice.call(document.querySelectorAll('.piece'));

    /* ----------------------------------------------------------------------
       01. FILTROS
       Las piezas que salen se desvanecen; luego se ocultan y entran las nuevas.
       ---------------------------------------------------------------------- */
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));

    function applyFilter(filter) {
        pieces.forEach(function (p) {
            var show = filter === 'all' || p.getAttribute('data-category') === filter;
            if (!show) p.classList.add('is-filtering');
        });

        setTimeout(function () {
            pieces.forEach(function (p) {
                var show = filter === 'all' || p.getAttribute('data-category') === filter;
                p.hidden = !show;
                if (show) {
                    p.classList.add('is-filtering');
                    p.classList.add('is-in'); // por si aún no había entrado en pantalla
                    requestAnimationFrame(function () {
                        requestAnimationFrame(function () { p.classList.remove('is-filtering'); });
                    });
                }
            });
        }, reduceMotion ? 0 : 220);
    }

    filterBtns.forEach(function (btn, i) {
        btn.addEventListener('click', function () {
            if (btn.getAttribute('aria-selected') === 'true') return;
            filterBtns.forEach(function (b) { b.setAttribute('aria-selected', String(b === btn)); });
            applyFilter(btn.getAttribute('data-filter'));
        });
        btn.addEventListener('keydown', function (e) {
            var n = filterBtns.length;
            var next = null;
            if (e.key === 'ArrowRight') next = filterBtns[(i + 1) % n];
            if (e.key === 'ArrowLeft') next = filterBtns[(i - 1 + n) % n];
            if (next) { e.preventDefault(); next.focus(); next.click(); }
        });
    });

    /* ----------------------------------------------------------------------
       02. VISTA PREVIA DE REELS
       En escritorio el reel se reproduce mientras el cursor está encima.
       ---------------------------------------------------------------------- */
    if (canHover && !reduceMotion) {
        pieces.forEach(function (p) {
            var v = p.querySelector('video');
            if (!v) return;
            p.addEventListener('mouseenter', function () {
                var r = v.play();
                if (r && r.catch) r.catch(function () {});
            });
            p.addEventListener('mouseleave', function () { v.pause(); });
        });
    }

    /* ----------------------------------------------------------------------
       03. LIGHTBOX
       ---------------------------------------------------------------------- */
    var lightbox = document.getElementById('lightbox');
    var stage = document.getElementById('lightboxStage');
    var titleEl = document.getElementById('lightboxTitle');
    var countEl = document.getElementById('lightboxCount');
    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    var current = 0;
    var visible = [];
    var opener = null;

    if (!lightbox) return;

    function render() {
        var piece = visible[current];
        var type = piece.getAttribute('data-type');
        var src = piece.getAttribute('data-src');
        var el;

        if (type === 'video') {
            el = document.createElement('video');
            el.src = src;
            el.controls = true;
            el.autoplay = true;
            el.loop = true;
            el.playsInline = true;
        } else {
            el = document.createElement('img');
            el.src = src;
            var img = piece.querySelector('img');
            el.alt = img ? img.alt : '';
        }

        stage.innerHTML = '';
        stage.appendChild(el);
        // aparece con un leve zoom (de 0.97 a 1)
        requestAnimationFrame(function () {
            requestAnimationFrame(function () { el.classList.add('is-shown'); });
        });

        titleEl.textContent = piece.getAttribute('data-title');
        countEl.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(visible.length).padStart(2, '0');
    }

    function open(piece) {
        visible = pieces.filter(function (p) { return !p.hidden; });
        current = visible.indexOf(piece);
        opener = piece;
        render();
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(function () { closeBtn.focus(); }, 60);
    }

    function close() {
        if (!lightbox.classList.contains('is-open')) return;
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        var v = stage.querySelector('video');
        if (v) v.pause();
        setTimeout(function () { stage.innerHTML = ''; }, 250);
        if (opener) opener.focus();
    }

    function go(step) {
        current = (current + step + visible.length) % visible.length;
        render();
    }

    pieces.forEach(function (p) {
        p.addEventListener('click', function () { open(p); });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { go(-1); });
    nextBtn.addEventListener('click', function () { go(1); });

    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox || e.target === stage) close();
    });

    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
        // mantener el foco dentro del lightbox
        if (e.key === 'Tab') {
            var f = [closeBtn, prevBtn, nextBtn];
            var i = f.indexOf(document.activeElement);
            e.preventDefault();
            f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
    });

    // Deslizar en móvil: basta un gesto rápido, no hace falta llegar lejos
    var startX = 0;
    var startT = 0;
    stage.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
        startT = Date.now();
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
        var dx = e.changedTouches[0].clientX - startX;
        var velocity = Math.abs(dx) / Math.max(1, Date.now() - startT);
        if (Math.abs(dx) > 60 || velocity > 0.4) go(dx < 0 ? 1 : -1);
    }, { passive: true });
})();
