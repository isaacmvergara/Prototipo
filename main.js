/* ==========================================================================
   717 SOCIAL CREATIVE — interacciones del sitio (dirección "Cartelera")
   Índice: utilidades · palabra gigante a la medida · listo para animar
   · enlaces de WhatsApp · año · header · menú · WhatsApp flotante · revelado
   · hero (foto con parallax y resorte) · proceso (pasos tipo stories)
   · nosotros (abanico de fotos, frase que se enciende, tira deslizante)
   · botón magnético · carril arrastrable · preguntas frecuentes
   · servicios (selector) · portafolio (filtros y visor)
   Para cambiar el número de WhatsApp, edita WA_NUMBER.
   ========================================================================== */
(() => {
  /* ---------- Utilidades ---------- */
  const WA_NUMBER = "50767558476";
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const waUrl = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  /* ---------- Palabra gigante: ocupa exactamente el ancho de la columna ---------- */
  const giants = $$(".giant, .footer__word");
  const fitGiants = () => giants.forEach((g) => {
    g.style.fontSize = "";
    const base = parseFloat(getComputedStyle(g).fontSize);
    const avail = g.parentElement.clientWidth;
    if (g.scrollWidth) g.style.fontSize = `${(base * avail / g.scrollWidth).toFixed(2)}px`;
  });
  fitGiants();

  /* ---------- Listo para animar (cuando cargan las fuentes) ---------- */
  const ready = () => { fitGiants(); requestAnimationFrame(() => root.classList.add("is-ready")); };
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]).then(ready);
  } else ready();
  let resizeT;
  addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(fitGiants, 80); });

  /* ---------- Enlaces de WhatsApp con mensaje ---------- */
  $$("[data-wa]").forEach((a) => {
    a.href = waUrl(a.dataset.wa || "Hola 717, quiero información sobre sus servicios.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Año ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Header: fondo al bajar, tono según la sección, se esconde al bajar ---------- */
  const header = $(".site-header");
  const toneSections = $$("main [data-tone], footer[data-tone]");
  let lastY = scrollY;
  const updateHeader = () => {
    if (!header) return;
    const y = scrollY;
    header.classList.toggle("is-scrolled", y > 24);
    if (!root.classList.contains("menu-open")) {
      if (y > 480 && y > lastY + 2) header.classList.add("is-hidden");
      else if (y < lastY - 2 || y <= 480) header.classList.remove("is-hidden");
    }
    lastY = y;
    const probe = 36;
    let tone = "dark";
    for (const s of toneSections) {
      const r = s.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { tone = s.dataset.tone; break; }
    }
    header.dataset.tone = tone;
  };

  /* ---------- Menú a pantalla completa ---------- */
  const toggle = $(".nav__toggle");
  const menu = $(".menu");
  if (toggle && menu) {
    const setMenu = (open) => {
      root.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.toggleAttribute("inert", !open);
      if (open) header.classList.remove("is-hidden");
    };
    menu.setAttribute("inert", "");
    toggle.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); toggle.focus(); } });
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }

  /* ---------- Botón flotante de WhatsApp ---------- */
  const waFloat = $(".wa-float");
  if (waFloat) {
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      waFloat.classList.toggle("is-hidden", visible.size > 0);
    }, { threshold: 0.12 });
    $$("[data-hide-float]").forEach((h) => io.observe(h));
  }

  /* ---------- Revelado al entrar en pantalla ---------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      revealIO.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
  $$("[data-reveal]").forEach((el) => revealIO.observe(el));
  // Un elemento recortado por completo con clip-path no reporta intersección: se observa a su padre
  $$("[data-wipe]").forEach((el) => {
    new IntersectionObserver(([e], obs) => {
      if (e.isIntersecting) { el.classList.add("is-in"); obs.disconnect(); }
    }, { threshold: 0.25 }).observe(el.parentElement);
  });

  /* ---------- Hero: foto con parallax de scroll y resorte del cursor ---------- */
  const photo = $(".hero__photo");
  let heroTick = null;
  if (photo && !reduceMotion.matches) {
    const img = $("img", photo);
    const hero = photo.closest(".hero");
    const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    let visible = true;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);
    if (finePointer.matches) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        s.tx = ((e.clientX - r.left) / r.width - 0.5) * -18;
        s.ty = ((e.clientY - r.top) / r.height - 0.5) * -12;
      });
      hero.addEventListener("pointerleave", () => { s.tx = 0; s.ty = 0; });
    }
    heroTick = () => {
      if (!visible) return;
      s.vx += (s.tx - s.x) * 0.05; s.vx *= 0.82; s.x += s.vx;
      s.vy += (s.ty - s.y) * 0.05; s.vy *= 0.82; s.y += s.vy;
      const p = clamp(scrollY / hero.offsetHeight, 0, 1);
      img.style.transform = `translate3d(${s.x.toFixed(2)}px, ${(p * 90 + s.y).toFixed(2)}px, 0) scale(${(1.08 + p * 0.06).toFixed(4)})`;
    };
  }

  /* ---------- Proceso: pasos tipo stories (avanzan solos, se pueden tocar) ---------- */
  const proc = $("[data-process]");
  if (proc) {
    const steps = $$(".step", proc);
    const bars = steps.map((st) => $(".step__bar i", st));
    const DURATION = 4500;
    let index = 0, elapsed = 0, last = 0, inView = false, hovering = false;
    const paint = (p) => steps.forEach((st, k) => {
      st.classList.toggle("is-on", k === index);
      st.classList.toggle("is-done", k < index);
      bars[k].style.setProperty("--p", k < index ? 1 : k === index ? p.toFixed(3) : 0);
    });
    const go = (i) => { index = (i + steps.length) % steps.length; elapsed = 0; paint(0); };
    steps.forEach((st, i) => $(".step__hit", st).addEventListener("click", () => go(i)));
    if (finePointer.matches) {
      const track = $(".process__track", proc);
      track.addEventListener("pointerenter", () => (hovering = true));
      track.addEventListener("pointerleave", () => (hovering = false));
    }
    new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.4 }).observe(proc);
    if (reduceMotion.matches) { index = steps.length - 1; paint(1); }
    else {
      paint(0);
      const tick = (now) => {
        const dt = last ? now - last : 0;
        last = now;
        if (inView && !hovering && !document.hidden) {
          elapsed += dt;
          const p = clamp(elapsed / DURATION, 0, 1);
          bars[index].style.setProperty("--p", p.toFixed(3));
          if (p >= 1) go(index + 1);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  /* ---------- Nosotros: abanico de fotos (se abre con el scroll, resorte del cursor) ---------- */
  const fan = $(".fan");
  let fanTick = null;
  if (fan) {
    const rig = $(".fan__rig", fan);
    const frames = $$(".frame", fan);
    const sec = fan.closest("section");
    const base = [{ x: -62, y: 7, r: -9 }, { x: 0, y: -2, r: 0 }, { x: 62, y: 9, r: 8 }];
    const spring = { rx: 0, ry: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    let visible = false, intro = reduceMotion.matches ? 1 : 0, introStart = 0;
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !introStart) introStart = performance.now();
    }, { threshold: 0.2 }).observe(fan);
    if (finePointer.matches && !reduceMotion.matches) {
      sec.addEventListener("pointermove", (e) => {
        const r = fan.getBoundingClientRect();
        spring.ty = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1.4, 1.4) * 9;
        spring.tx = -clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1.4, 1.4) * 6;
      });
      sec.addEventListener("pointerleave", () => { spring.tx = 0; spring.ty = 0; });
    }
    const easeOut = (t) => 1 - Math.pow(1 - t, 4);
    fanTick = (now) => {
      if (!visible) return;
      if (intro < 1) intro = clamp((now - introStart) / 1300, 0, 1);
      const t = easeOut(intro);
      const r = fan.getBoundingClientRect();
      // p: 0 cuando el abanico entra por abajo, 1 cuando sale por arriba
      const p = reduceMotion.matches ? 0.5 : clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
      const spread = 0.75 + p * 0.6;
      frames.forEach((el, i) => {
        const b = base[i];
        const x = b.x * t * spread;
        const y = b.y * t + (i === 1 ? -p * 10 : p * 8) + (1 - t) * 18;
        const rot = b.r * t * (0.7 + p * 0.8);
        el.style.transform = `translate(${x.toFixed(2)}%, ${y.toFixed(2)}%) rotate(${rot.toFixed(2)}deg)`;
        el.style.opacity = (0.2 + 0.8 * t).toFixed(3);
      });
      spring.vx += (spring.tx - spring.rx) * 0.06; spring.vx *= 0.8; spring.rx += spring.vx;
      spring.vy += (spring.ty - spring.ry) * 0.06; spring.vy *= 0.8; spring.ry += spring.vy;
      rig.style.transform = `rotateX(${spring.rx.toFixed(2)}deg) rotateY(${spring.ry.toFixed(2)}deg)`;
    };
  }

  /* ---------- Nosotros: frase que se enciende palabra por palabra ---------- */
  const statement = $(".statement");
  let statementTick = null;
  if (statement && !reduceMotion.matches) {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const w = document.createElement("span");
            w.className = "w" + (node.classList && node.classList.contains("is-accent") ? " is-accent" : "");
            w.textContent = part;
            frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(statement);
    const words = $$(".w", statement);
    statementTick = () => {
      const r = statement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const start = innerHeight * 0.9, end = innerHeight * 0.4;
      const p = clamp((start - r.top) / (start - end + r.height * 0.6), 0, 1);
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
    };
  }

  /* ---------- Tira de fotos con deriva horizontal ---------- */
  const strip = $(".strip__track");
  let stripTick = null;
  if (strip && !reduceMotion.matches) {
    stripTick = () => {
      const r = strip.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
      const max = Math.max(0, strip.scrollWidth - strip.parentElement.clientWidth);
      strip.style.transform = `translate3d(${(-p * max).toFixed(1)}px, 0, 0)`;
    };
  }

  /* ---------- Loop de scroll ---------- */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; updateHeader(); statementTick && statementTick(); stripTick && stripTick(); });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  updateHeader(); statementTick && statementTick(); stripTick && stripTick();
  if (heroTick || fanTick) {
    const loop = (now) => { heroTick && heroTick(now); fanTick && fanTick(now); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  /* ---------- Botón magnético (cierre): sigue al cursor con un resorte ---------- */
  $$("[data-magnet]").forEach((btn) => {
    if (!finePointer.matches || reduceMotion.matches) return;
    const zone = btn.parentElement;
    const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    let raf = null;
    const run = () => {
      s.vx += (s.tx - s.x) * 0.12; s.vx *= 0.72; s.x += s.vx;
      s.vy += (s.ty - s.y) * 0.12; s.vy *= 0.72; s.y += s.vy;
      btn.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
      const moving = Math.abs(s.x - s.tx) + Math.abs(s.y - s.ty) + Math.abs(s.vx) + Math.abs(s.vy) > 0.05;
      raf = moving ? requestAnimationFrame(run) : null;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(run); };
    zone.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      s.tx = (e.clientX - (r.left - s.x + r.width / 2)) * 0.22;
      s.ty = (e.clientY - (r.top - s.y + r.height / 2)) * 0.3;
      kick();
    });
    zone.addEventListener("pointerleave", () => { s.tx = 0; s.ty = 0; kick(); });
  });

  /* ---------- Carril arrastrable con el mouse ---------- */
  $$(".rail").forEach((rail) => {
    if (!finePointer.matches) return;
    let down = false, startX = 0, startScroll = 0, moved = 0;
    rail.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || rail.scrollWidth <= rail.clientWidth) return;
      down = true; moved = 0; startX = e.clientX; startScroll = rail.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 6) rail.classList.add("is-dragging");
      rail.scrollLeft = startScroll - dx;
    });
    addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      requestAnimationFrame(() => rail.classList.remove("is-dragging"));
    });
    rail.addEventListener("click", (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* ---------- Preguntas frecuentes: una abierta a la vez ---------- */
  const faqBtns = $$(".faq__q");
  faqBtns.forEach((b) => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") === "true";
    faqBtns.forEach((x) => x.setAttribute("aria-expanded", "false"));
    b.setAttribute("aria-expanded", String(!open));
  }));

  /* ---------- Servicios: selector ---------- */
  const plans = $("[data-plans]");
  if (plans) {
    const tabs = $$(".plan-tab", plans);
    const panels = $$(".plan-panel", plans);
    const list = $(".plan-picker", plans);
    const select = (i, { focus = false } = {}) => {
      tabs.forEach((t, k) => {
        const on = k === i;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p, k) => {
        const on = k === i;
        p.hidden = !on;
        if (on) { p.classList.remove("is-entering"); void p.offsetWidth; p.classList.add("is-entering"); }
      });
      if (focus) tabs[i].focus({ preventScroll: true });
      // En móvil las pestañas son un carril horizontal: se centra la elegida sin mover la página
      if (list.scrollWidth > list.clientWidth) {
        const li = tabs[i].parentElement;
        list.scrollTo({ left: li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2, behavior: reduceMotion.matches ? "auto" : "smooth" });
      }
      history.replaceState(null, "", "#" + panels[i].id);
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        if (["ArrowDown", "ArrowRight"].includes(e.key)) { e.preventDefault(); select((i + 1) % tabs.length, { focus: true }); }
        if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, { focus: true }); }
      });
    });
    const fromHash = panels.findIndex((p) => "#" + p.id === location.hash);
    if (fromHash >= 0) {
      select(fromHash);
      requestAnimationFrame(() => scrollTo({ top: plans.getBoundingClientRect().top + scrollY - 90, behavior: "auto" }));
    } else { select(0); history.replaceState(null, "", location.pathname); }
  }

  /* ---------- Portafolio: filtros (con #categoria en la URL) ---------- */
  const gallery = $(".gallery");
  const filters = $(".filters");
  if (gallery && filters) {
    const items = $$(".g-item", gallery);
    const btns = $$(".filter", filters);
    const pill = $(".filters__pill", filters);
    items.forEach((it, i) => (it.style.viewTransitionName = `g${i}`));
    btns.forEach((b) => {
      const f = b.dataset.filter;
      $("small", b).textContent = f === "all" ? items.length : items.filter((it) => it.dataset.kind === f).length;
    });
    const placePill = (b) => {
      pill.style.width = b.offsetWidth + "px";
      pill.style.height = b.offsetHeight + "px";
      pill.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px)`;
    };
    const apply = (f) => items.forEach((it) => it.classList.toggle("is-hidden", f !== "all" && it.dataset.kind !== f));
    const choose = (b, animate = true) => {
      btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      placePill(b);
      const f = b.dataset.filter;
      if (animate && document.startViewTransition && !reduceMotion.matches) document.startViewTransition(() => apply(f));
      else apply(f);
      history.replaceState(null, "", f === "all" ? location.pathname : "#" + f);
    };
    btns.forEach((b) => b.addEventListener("click", () => choose(b)));
    const pressed = () => btns.find((b) => b.getAttribute("aria-pressed") === "true");
    const initial = btns.find((b) => "#" + b.dataset.filter === location.hash);
    if (initial) choose(initial, false);
    requestAnimationFrame(() => placePill(pressed()));
    addEventListener("resize", () => placePill(pressed()));
    document.fonts && document.fonts.ready.then(() => placePill(pressed()));
  }

  /* ---------- Portafolio: visor de imágenes ---------- */
  const lb = $(".lightbox");
  if (lb && gallery) {
    const media = $(".lightbox__media", lb);
    const count = $(".lightbox__count", lb);
    const caption = $(".lightbox__bottom", lb);
    let list = [], pos = 0, opener = null;
    const render = () => {
      const it = list[pos];
      const img = document.createElement("img");
      img.src = it.dataset.full; img.alt = $("img", it).alt;
      media.replaceChildren(img);
      count.textContent = `${pos + 1} / ${list.length}`;
      caption.textContent = it.dataset.caption;
    };
    const open = (it) => {
      list = $$(".g-item:not(.is-hidden)", gallery);
      pos = list.indexOf(it);
      opener = it;
      render();
      lb.showModal();
      root.style.overflow = "hidden";
    };
    const step = (d) => { pos = (pos + d + list.length) % list.length; render(); };
    lb.addEventListener("close", () => { media.replaceChildren(); root.style.overflow = ""; opener && opener.focus(); });
    $$(".g-item", gallery).forEach((it) => it.addEventListener("click", () => open(it)));
    $(".lightbox__close", lb).addEventListener("click", () => lb.close());
    $(".lightbox__nav--prev", lb).addEventListener("click", () => step(-1));
    $(".lightbox__nav--next", lb).addEventListener("click", () => step(1));
    lb.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target === media || e.target.classList.contains("lightbox__stage")) lb.close(); });
    // Deslizar para navegar en táctil
    const stage = $(".lightbox__stage", lb);
    let sx = null, st = 0;
    stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { sx = e.clientX; st = performance.now(); } });
    stage.addEventListener("pointerup", (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx, v = Math.abs(dx) / (performance.now() - st);
      if (Math.abs(dx) > 60 || v > 0.4) step(dx < 0 ? 1 : -1);
      sx = null;
    });
  }
})();
