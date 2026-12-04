/* ==========================================================================
   717 SOCIAL CREATIVE — INTERACCIONES COMPARTIDAS
   Se carga en las tres páginas. Cada bloque comprueba si su sección existe.

   Índice
   01. Configuración (WhatsApp, correo)
   02. Utilidades
   03. Header (fondo al hacer scroll, se oculta al bajar)
   04. Menú móvil
   05. Modal de contacto
   06. Guilloché (patrón de seguridad generado en SVG)
   07. Tómbola (los dígitos ruedan hasta 717)
   08. Fecha del "sorteo" y año del footer
   09. Animaciones de entrada (IntersectionObserver)
   10. Sello que gira con el scroll
   11. Pizarra de resultados (visor del portafolio)
   12. Talonario de servicios (pestañas)
   13. FAQ / letra pequeña (acordeón)
   ========================================================================== */
(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       01. CONFIGURACIÓN — cambia aquí los datos de contacto
       ---------------------------------------------------------------------- */
    var WHATSAPP = '50767558476';
    var EMAIL = 'gabrielavvs@outlook.com';

    /* ----------------------------------------------------------------------
       02. UTILIDADES
       ---------------------------------------------------------------------- */
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
    var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

    /* ----------------------------------------------------------------------
       03. HEADER
       ---------------------------------------------------------------------- */
    var header = $('.site-header');
    var navLinks = $('#navLinks');
    var lastY = window.scrollY;

    function onScrollHeader() {
        if (!header) return;
        var y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 12);
        // Se oculta al bajar y reaparece al subir (nunca con el menú abierto)
        var menuOpen = navLinks && navLinks.classList.contains('is-open');
        if (!menuOpen && y > 480 && y > lastY + 4) {
            header.classList.add('is-hidden');
        } else if (y < lastY - 4 || y < 480) {
            header.classList.remove('is-hidden');
        }
        lastY = y;
    }

    window.addEventListener('scroll', onScrollHeader, { passive: true });
    onScrollHeader();

    /* ----------------------------------------------------------------------
       04. MENÚ MÓVIL
       ---------------------------------------------------------------------- */
    var menuToggle = $('#menuToggle');
    var menuBackdrop = $('#menuBackdrop');

    function setMenu(open) {
        if (!navLinks || !menuToggle) return;
        navLinks.classList.toggle('is-open', open);
        if (menuBackdrop) menuBackdrop.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            setMenu(!navLinks.classList.contains('is-open'));
        });
        if (menuBackdrop) menuBackdrop.addEventListener('click', function () { setMenu(false); });
        $$('a, button', navLinks).forEach(function (el) {
            el.addEventListener('click', function () { setMenu(false); });
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 860) setMenu(false);
        });
    }

    /* ----------------------------------------------------------------------
       05. MODAL DE CONTACTO
       Cualquier elemento con data-consulta="Servicio" abre el modal y
       prepara los mensajes de WhatsApp y correo con ese servicio.
       ---------------------------------------------------------------------- */
    var modal = $('#contactModal');
    var modalService = $('#modalService');
    var waLink = $('#whatsappLink');
    var mailLink = $('#emailLink');
    var lastFocus = null;

    function openModal(consulta) {
        if (!modal) return;
        lastFocus = document.activeElement;
        if (modalService) modalService.textContent = consulta;

        var waMsg = 'Hola 717, me interesa: "' + consulta + '". Me gustaría recibir más información.';
        if (waLink) waLink.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(waMsg);

        var subject = 'Consulta: ' + consulta;
        var body = 'Hola,\n\nMe interesa "' + consulta + '". ¿Me pueden enviar más detalles?\n\nGracias.';
        if (mailLink) mailLink.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        var closeBtn = $('.modal__close', modal);
        if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 60);
    }

    function closeModal() {
        if (!modal || !modal.classList.contains('is-open')) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    $$('[data-consulta]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            openModal(el.getAttribute('data-consulta'));
        });
    });

    if (modal) {
        $$('[data-close-modal]', modal).forEach(function (el) {
            el.addEventListener('click', closeModal);
        });
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeModal();
        });
        // Mantener el foco dentro del modal
        modal.addEventListener('keydown', function (e) {
            if (e.key !== 'Tab') return;
            var f = $$('a[href], button', modal);
            var first = f[0];
            var last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        closeModal();
        setMenu(false);
    });

    /* ----------------------------------------------------------------------
       06. GUILLOCHÉ
       Genera rosetas de líneas finas como en el papel de seguridad.
       Uso: <div class="guilloche" data-guilloche="rosette" data-draw></div>
       Atributos opcionales: data-rings, data-petals.
       ---------------------------------------------------------------------- */
    // Una "banda" son varias ondas iguales desfasadas: al cruzarse forman
    // la malla típica de los billetes. La roseta junta dos bandas.
    function bandPaths(radius, amp, petals, count, opacity) {
        var paths = [];
        var steps = 900;
        for (var i = 0; i < count; i++) {
            var phase = (i / count) * (Math.PI * 2 / petals) * 2;
            var d = '';
            for (var s = 0; s <= steps; s++) {
                var t = (s / steps) * Math.PI * 2;
                var r = radius + amp * Math.sin(petals * t + phase * petals / 2);
                d += (s === 0 ? 'M' : 'L') + (r * Math.cos(t)).toFixed(2) + ' ' + (r * Math.sin(t)).toFixed(2);
            }
            paths.push('<path d="' + d + 'Z" opacity="' + opacity + '"/>');
        }
        return paths.join('');
    }

    function rosettePaths(rings, petals) {
        var per = Math.max(4, Math.round(rings / 2));
        return bandPaths(74, 15, petals, per, 0.7)
            + bandPaths(44, 9, Math.round(petals * 0.67), per, 0.55)
            + '<circle cx="0" cy="0" r="95" opacity="0.6"/>'
            + '<circle cx="0" cy="0" r="92" opacity="0.4"/>';
    }

    $$('[data-guilloche]').forEach(function (el) {
        var rings = parseInt(el.getAttribute('data-rings'), 10) || 12;
        var petals = parseInt(el.getAttribute('data-petals'), 10) || 18;
        el.innerHTML = '<svg viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">' + rosettePaths(rings, petals) + '</svg>';

        // Dibujo del trazo al cargar (solo donde se pide con data-draw)
        if (el.hasAttribute('data-draw') && !reduceMotion) {
            $$('path', el).forEach(function (p, i) {
                var len = p.getTotalLength();
                p.style.strokeDasharray = len;
                p.style.strokeDashoffset = len;
                p.animate(
                    [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
                    { duration: 2200 + i * 90, delay: 200 + i * 60, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' }
                );
            });
        }
    });

    /* ----------------------------------------------------------------------
       07. TÓMBOLA
       Cada dígito es un carrete vertical que gira y se detiene en su número.
       Haz clic en el número para volver a sortear.
       ---------------------------------------------------------------------- */
    var tombola = $('[data-tombola]');

    function buildReel(digitEl, from, to, spins) {
        var reel = document.createElement('span');
        reel.className = 'tombola__reel';
        var seq = [from];
        for (var i = 0; i < spins; i++) seq.push(Math.floor(Math.random() * 10));
        seq.push(to);
        reel.innerHTML = seq.map(function (n) { return '<span>' + n + '</span>'; }).join('');
        digitEl.innerHTML = '';
        digitEl.appendChild(reel);
        return { reel: reel, steps: seq.length - 1 };
    }

    function roll() {
        if (!tombola) return;
        var digits = $$('.tombola__digit', tombola);
        var target = (tombola.getAttribute('data-tombola') || '717').split('');
        digits.forEach(function (d, i) {
            var current = d.getAttribute('data-current') || String(Math.floor(Math.random() * 10));
            var r = buildReel(d, current, target[i], 14 + i * 5);
            d.setAttribute('data-current', target[i]);
            r.reel.animate(
                [{ transform: 'translateY(0)' }, { transform: 'translateY(-' + (r.steps * 1.04) + 'em)' }],
                { duration: 1300 + i * 420, delay: 250 + i * 90, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
            );
        });
    }

    if (tombola) {
        if (reduceMotion) {
            $$('.tombola__digit', tombola).forEach(function (d, i) {
                d.innerHTML = '<span class="tombola__reel"><span>' + tombola.getAttribute('data-tombola')[i] + '</span></span>';
            });
        } else {
            roll();
            tombola.addEventListener('click', roll);
            tombola.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); roll(); }
            });
        }
    }

    /* ----------------------------------------------------------------------
       08. FECHA DEL SORTEO Y AÑO
       ---------------------------------------------------------------------- */
    var today = new Date();
    $$('[data-today]').forEach(function (el) {
        el.textContent = today.toLocaleDateString('es-PA', { day: '2-digit', month: 'short', year: 'numeric' }).replace('.', '');
    });
    $$('[data-year]').forEach(function (el) { el.textContent = today.getFullYear(); });

    /* ----------------------------------------------------------------------
       09. ANIMACIONES DE ENTRADA
       data-reveal            → sube y aparece
       data-reveal="plate"    → se "imprime" de izquierda a derecha
       data-stagger en el padre reparte retrasos entre sus hijos [data-reveal]
       ---------------------------------------------------------------------- */
    $$('[data-stagger]').forEach(function (group) {
        var gap = parseInt(group.getAttribute('data-stagger'), 10) || 70;
        $$('[data-reveal]', group).forEach(function (el, i) {
            // retraso no uniforme: los primeros salen más seguidos
            el.style.setProperty('--d', Math.round(gap * i * (1 - i * 0.04)) + 'ms');
        });
    });

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
        $$('[data-reveal], [data-inview]').forEach(function (el) { io.observe(el); });
    } else {
        $$('[data-reveal], [data-inview]').forEach(function (el) { el.classList.add('is-in'); });
    }

    /* ----------------------------------------------------------------------
       10. SELLO QUE GIRA CON EL SCROLL
       ---------------------------------------------------------------------- */
    var stamp = $('.stamp');
    if (stamp && !reduceMotion) {
        var ticking = false;
        window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                stamp.style.setProperty('--stamp-rot', (-8 + window.scrollY * 0.06).toFixed(1) + 'deg');
                ticking = false;
            });
        }, { passive: true });
    }

    /* ----------------------------------------------------------------------
       11. PIZARRA DE RESULTADOS
       Cada fila (data-board-row="n") muestra su pieza en el visor.
       Los videos solo se cargan cuando su fila se activa.
       ---------------------------------------------------------------------- */
    var board = $('[data-board]');
    if (board) {
        var rows = $$('[data-board-row]', board);
        var medias = $$('[data-board-media]', board);
        var caption = $('[data-board-caption]', board);
        var counter = $('[data-board-counter]', board);

        var selectRow = function (index, focus) {
            rows.forEach(function (r, i) {
                var on = i === index;
                r.setAttribute('aria-selected', String(on));
                r.tabIndex = on ? 0 : -1;
            });
            if (focus) rows[index].focus();

            medias.forEach(function (m, i) {
                m.classList.remove('was-active');
                if (m.classList.contains('is-active') && i !== index) {
                    m.classList.remove('is-active');
                    m.classList.add('was-active');
                    if (m.tagName === 'VIDEO') m.pause();
                }
            });
            var media = medias[index];
            if (media.tagName === 'VIDEO') {
                if (!media.src) media.src = media.getAttribute('data-src');
                var p = media.play();
                if (p && p.catch) p.catch(function () {});
            }
            // forzar reflow para que el clip-path anime desde abajo
            void media.offsetWidth;
            media.classList.add('is-active');

            if (caption) caption.textContent = rows[index].getAttribute('data-caption');
            if (counter) counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(rows.length).padStart(2, '0');
        };

        rows.forEach(function (row, i) {
            row.addEventListener('click', function () { selectRow(i); });
            row.addEventListener('mouseenter', function () {
                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && row.getAttribute('aria-selected') !== 'true') selectRow(i);
            });
            row.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); selectRow((i + 1) % rows.length, true); }
                if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); selectRow((i - 1 + rows.length) % rows.length, true); }
            });
        });
        selectRow(0);
    }

    /* ----------------------------------------------------------------------
       12. TALONARIO DE SERVICIOS (pestañas accesibles)
       ---------------------------------------------------------------------- */
    var talonario = $('[data-talonario]');
    if (talonario) {
        var tabs = $$('[role="tab"]', talonario);
        var body = $('.service-ticket__body', talonario);
        var serial = $('[data-ticket-serial]', talonario);
        var swapTimer = null;

        var selectTab = function (index, focus) {
            var tab = tabs[index];
            if (tab.getAttribute('aria-selected') === 'true') return;
            tabs.forEach(function (t, i) {
                t.setAttribute('aria-selected', String(i === index));
                t.tabIndex = i === index ? 0 : -1;
            });
            if (focus) tab.focus();
            // En móvil las pestañas están en fila: mantener visible la elegida
            if (tab.parentElement.scrollWidth > tab.parentElement.clientWidth) {
                tab.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
            }

            var show = function () {
                $$('[role="tabpanel"]', talonario).forEach(function (p) {
                    p.hidden = p.id !== tab.getAttribute('aria-controls');
                });
                if (serial) serial.textContent = tab.getAttribute('data-serial');
                body.classList.remove('is-swapping');
            };

            clearTimeout(swapTimer);
            if (reduceMotion) { show(); return; }
            body.classList.add('is-swapping');
            swapTimer = setTimeout(show, 180);
        };

        tabs.forEach(function (tab, i) {
            tab.addEventListener('click', function () { selectTab(i); });
            tab.addEventListener('keydown', function (e) {
                var n = tabs.length;
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); selectTab((i + 1) % n, true); }
                if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); selectTab((i - 1 + n) % n, true); }
                if (e.key === 'Home') { e.preventDefault(); selectTab(0, true); }
                if (e.key === 'End') { e.preventDefault(); selectTab(n - 1, true); }
            });
        });
    }

    /* ----------------------------------------------------------------------
       13. FAQ / LETRA PEQUEÑA
       Una pregunta abierta a la vez.
       ---------------------------------------------------------------------- */
    var faqButtons = $$('.faq__q');
    faqButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var open = btn.getAttribute('aria-expanded') === 'true';
            faqButtons.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
            btn.setAttribute('aria-expanded', String(!open));
        });
    });

    /* Pasos del proceso (servicios): la luz recorre cada paso */
    $$('.process__step').forEach(function (step, i) { step.style.setProperty('--i', i); });
})();
