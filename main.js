/* ==========================================================================
   717 SOCIAL CREATIVE — interacciones del sitio (escenario vertical)
   Índice: listo para animar · enlaces de WhatsApp · año · header · menú móvil
   · WhatsApp flotante · revelado · videos · hero (abanico) · frase que se
   enciende · tira de fotos · bucle de scroll · pasos tipo stories · carril
   · preguntas frecuentes · servicios (selector) · portafolio (filtros, lightbox)
   Para cambiar el número de WhatsApp, edita WA_NUMBER.
   ========================================================================== */
(() => {
  const WA_NUMBER = "50767558476";
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const waUrl = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  /* ---------- Listo para animar ---------- */
  const ready = () => root.classList.add("is-ready");
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]).then(() => requestAnimationFrame(ready));
  } else ready();

  /* ---------- Enlaces de WhatsApp con mensaje ---------- */
  $$("[data-wa]").forEach((a) => {
    a.href = waUrl(a.dataset.wa || "Hola 717, quiero información sobre sus servicios.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Año ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Header: estado y tono según la sección ---------- */
  const header = $(".site-header");
  const toneSections = $$("[data-tone]").filter((el) => el !== header);
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", scrollY > 24);
    const probe = 40;
    let tone = "dark";
    for (const s of toneSections) {
      const r = s.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { tone = s.dataset.tone; break; }
    }
    header.dataset.tone = tone;
  };

  /* ---------- Menú móvil ---------- */
  const toggle = $(".nav__toggle");
  const menu = $(".mobile-menu");
  if (toggle && menu) {
    const setMenu = (open) => {
      root.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.toggleAttribute("inert", !open);
    };
    menu.setAttribute("inert", "");
    toggle.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); toggle.focus(); } });
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }

  /* ---------- Botón flotante de WhatsApp ---------- */
  const waFloat = $(".wa-float");
  if (waFloat) {
    const hiders = $$("[data-hide-float]");
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      waFloat.classList.toggle("is-hidden", visible.size > 0);
    }, { threshold: 0.15 });
    hiders.forEach((h) => io.observe(h));
  }

  /* ---------- Revelado al entrar en pantalla ---------- */
  // Los elementos con clip-path no reportan intersección: se observa a su contenedor.
  const clipGroups = new Map();
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const group = clipGroups.get(e.target);
      (group || [e.target]).forEach((el) => el.classList.add("is-in"));
      revealIO.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  $$("[data-reveal]").forEach((el) => {
    if (el.dataset.reveal === "clip") {
      const host = el.parentElement;
      if (!clipGroups.has(host)) { clipGroups.set(host, []); revealIO.observe(host); }
      clipGroups.get(host).push(el);
    } else revealIO.observe(el);
  });

  /* ---------- Videos: carga diferida y reproducción ---------- */
  const loadVideo = (v) => {
    if (v.dataset.src && !v.src) { v.src = v.dataset.src; v.load(); }
  };
  const tryPlay = (v) => { loadVideo(v); const p = v.play(); if (p) p.catch(() => {}); };

  // Autoplay al ser visible (hero, stories gestionan los suyos)
  const autoIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting && !reduceMotion.matches) tryPlay(v);
      else v.pause();
    });
  }, { threshold: 0.2 });
  $$("video[data-autoplay]").forEach((v) => autoIO.observe(v));

  // Reproducir al pasar el cursor (desktop) o al quedar centrado (táctil)
  const hoverVideos = $$("[data-hoverplay]");
  if (hoverVideos.length) {
    if (finePointer.matches) {
      hoverVideos.forEach((host) => {
        const v = $("video", host);
        if (!v) return;
        host.addEventListener("pointerenter", () => { tryPlay(v); v.classList.add("is-playing"); });
        host.addEventListener("pointerleave", () => { v.pause(); });
        host.addEventListener("focus", () => { tryPlay(v); v.classList.add("is-playing"); });
        host.addEventListener("blur", () => v.pause());
      });
    } else if (!reduceMotion.matches) {
      const touchIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          const v = $("video", e.target);
          if (!v) return;
          if (e.isIntersecting) { tryPlay(v); v.classList.add("is-playing"); } else v.pause();
        });
      }, { threshold: 0.8 });
      hoverVideos.forEach((h) => touchIO.observe(h));
    }
  }

  /* ---------- Hero: abanico de reels ---------- */
  const fan = $(".fan");
  let heroTick = null;
  if (fan) {
    const rig = $(".fan__rig", fan);
    const reels = $$(".reel", fan);
    const hero = fan.closest(".hero");
    const base = [
      { x: -62, y: 7, r: -9 },
      { x: 0, y: -2, r: 0 },
      { x: 62, y: 9, r: 8 },
    ];
    const bars = reels.map((r) => ({ v: $("video", r), fill: $(".reel__bar i", r) }));
    let intro = reduceMotion.matches ? 1 : 0;
    const introStart = performance.now() + 250;
    const spring = { rx: 0, ry: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    let heroVisible = true;

    new IntersectionObserver(([e]) => {
      heroVisible = e.isIntersecting;
      bars.forEach(({ v }) => (heroVisible && !reduceMotion.matches ? tryPlay(v) : v.pause()));
    }, { threshold: 0 }).observe(hero);

    if (finePointer.matches && !reduceMotion.matches) {
      hero.addEventListener("pointermove", (e) => {
        const r = fan.getBoundingClientRect();
        const nx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1.4, 1.4);
        const ny = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1.4, 1.4);
        spring.ty = nx * 9;
        spring.tx = -ny * 6;
      });
      hero.addEventListener("pointerleave", () => { spring.tx = 0; spring.ty = 0; });
    }

    const easeOut = (t) => 1 - Math.pow(1 - t, 4);
    heroTick = (now) => {
      if (!heroVisible) return;
      if (intro < 1) intro = clamp((now - introStart) / 1300, 0, 1);
      const t = easeOut(intro);
      const p = reduceMotion.matches ? 0 : clamp(scrollY / (hero.offsetHeight * 0.9), 0, 1);
      reels.forEach((el, i) => {
        const b = base[i];
        const spread = 1 + p * 0.55;
        const x = b.x * t * spread;
        const y = b.y * t + (i === 1 ? -p * 14 : p * 10) + (1 - t) * 18;
        const r = b.r * t * (1 + p * 0.9);
        el.style.transform = `translate(${x}%, ${y}%) rotate(${r}deg)`;
      });
      // resorte del cursor
      spring.vx += (spring.tx - spring.rx) * 0.06; spring.vx *= 0.8; spring.rx += spring.vx;
      spring.vy += (spring.ty - spring.ry) * 0.06; spring.vy *= 0.8; spring.ry += spring.vy;
      rig.style.transform = `rotateX(${spring.rx.toFixed(2)}deg) rotateY(${spring.ry.toFixed(2)}deg)`;
      // barras de progreso reales
      bars.forEach(({ v, fill }) => {
        if (fill && v.duration) fill.style.transform = `scaleX(${(v.currentTime / v.duration).toFixed(4)})`;
      });
    };
  }

  /* ---------- Quiénes somos: palabras que se encienden ---------- */
  const statement = $(".about__statement");
  let statementTick = null;
  if (statement && !reduceMotion.matches) {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.append(part);
            else {
              const s = document.createElement("span");
              s.className = "w" + (node.classList && node.classList.contains("is-accent") ? " is-accent" : "");
              s.textContent = part;
              frag.append(s);
            }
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
      const start = innerHeight * 0.85, end = innerHeight * 0.35;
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
      const max = Math.max(0, strip.scrollWidth - strip.clientWidth);
      strip.style.transform = `translate3d(${(-p * max * 0.9).toFixed(1)}px,0,0)`;
    };
  }

  /* ---------- Loop de scroll / frame ---------- */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      updateHeader();
      statementTick && statementTick();
      stripTick && stripTick();
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  updateHeader(); statementTick && statementTick(); stripTick && stripTick();

  if (heroTick) {
    const loop = (now) => { heroTick(now); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  /* ---------- Tres formas: reproductor tipo stories ---------- */
  const stories = $("[data-stories]");
  if (stories) {
    const tabs = $$(".story-tab", stories);
    const videos = $$(".stories__stage video", stories);
    const segs = $$(".stories__stage .reel__bar", stories);
    const card = $(".story-card", stories);
    const who = $(".story-card__who span", stories);
    const text = $(".story-card__text", stories);
    const cta = $(".stories__cta", stories);
    const pauseBtn = $(".stories__pause", stories);
    const DURATION = 7500;
    let index = 0, elapsed = 0, last = 0, paused = reduceMotion.matches, inView = false, held = false, holdTimer = null, didHold = false;

    const setPauseUI = () => {
      pauseBtn.setAttribute("aria-label", paused ? "Reproducir" : "Pausar");
      pauseBtn.innerHTML = paused
        ? '<svg class="icon icon--fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>'
        : '<svg class="icon icon--fill" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="3.6" height="14" rx="1"/><rect x="13.9" y="5" width="3.6" height="14" rx="1"/></svg>';
    };

    const go = (i, focus = false) => {
      index = (i + tabs.length) % tabs.length;
      elapsed = 0;
      tabs.forEach((t, k) => {
        const on = k === index;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        $(".story-tab__progress i", t).style.transform = "scaleX(0)";
      });
      if (focus) tabs[index].focus();
      segs.forEach((s, k) => {
        s.classList.toggle("is-done", k < index);
        $("i", s).style.transform = k < index ? "scaleX(1)" : "scaleX(0)";
      });
      videos.forEach((v, k) => {
        const on = k === index;
        v.classList.toggle("is-active", on);
        if (on && inView && !reduceMotion.matches) { v.currentTime = 0; tryPlay(v); }
        else v.pause();
      });
      const t = tabs[index];
      card.classList.add("is-swapping");
      setTimeout(() => {
        who.textContent = t.dataset.who;
        text.textContent = t.dataset.card;
        card.classList.remove("is-swapping");
      }, 200);
      // El botón cambia solo si el paso trae su propio mensaje
      if (t.dataset.msg) cta.href = waUrl(t.dataset.msg);
      if (t.dataset.cta) $("span", cta).textContent = t.dataset.cta;
    };

    tabs.forEach((t, i) => {
      t.addEventListener("click", () => go(i));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(index + 1, true); }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(index - 1, true); }
      });
    });
    $(".stories__tap--prev", stories).addEventListener("click", () => { if (!didHold) go(index - 1); });
    $(".stories__tap--next", stories).addEventListener("click", () => { if (!didHold) go(index + 1); });
    $(".stories__prev", stories).addEventListener("click", () => go(index - 1));
    $(".stories__next", stories).addEventListener("click", () => go(index + 1));
    pauseBtn.addEventListener("click", () => {
      paused = !paused; setPauseUI();
      const v = videos[index];
      paused ? v.pause() : tryPlay(v);
    });

    // Mantener presionado pausa, como en stories
    const stage = $(".stories__stage .reel", stories);
    stage.addEventListener("pointerdown", () => {
      didHold = false;
      holdTimer = setTimeout(() => { held = true; didHold = true; videos[index].pause(); }, 220);
    });
    const release = () => {
      clearTimeout(holdTimer);
      if (held) { held = false; if (!paused) tryPlay(videos[index]); }
      setTimeout(() => (didHold = false), 50);
    };
    stage.addEventListener("pointerup", release);
    stage.addEventListener("pointerleave", release);
    stage.addEventListener("pointercancel", release);

    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      const v = videos[index];
      if (inView && !paused && !reduceMotion.matches) tryPlay(v); else v.pause();
      if (inView) videos.forEach(loadVideo);
    }, { threshold: 0.35 }).observe(stories);

    const tick = (now) => {
      const dt = last ? now - last : 0;
      last = now;
      if (inView && !paused && !held && !document.hidden) {
        elapsed += dt;
        const p = clamp(elapsed / DURATION, 0, 1);
        $("i", segs[index]).style.transform = `scaleX(${p})`;
        $(".story-tab__progress i", tabs[index]).style.transform = `scaleX(${p})`;
        if (p >= 1) go(index + 1);
      }
      requestAnimationFrame(tick);
    };
    setPauseUI();
    go(0);
    requestAnimationFrame(tick);
  }

  /* ---------- Carril arrastrable ---------- */
  $$(".rail").forEach((rail) => {
    if (!finePointer.matches) return;
    let down = false, startX = 0, startScroll = 0, moved = 0;
    rail.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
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

  /* ---------- Servicios: selector de planes ---------- */
  const plans = $("[data-plans]");
  if (plans) {
    const tabs = $$(".plan-tab", plans);
    const panels = $$(".plan-panel", plans);
    plans.classList.add("is-tabs");

    const buildTiles = (panel) => {
      $$(".tiles", panel).forEach((wrap) => {
        const n = +wrap.dataset.count, kind = wrap.dataset.kind;
        wrap.innerHTML = "";
        for (let i = 0; i < n; i++) {
          const t = document.createElement("span");
          t.className = `tile tile--${kind}`;
          t.style.setProperty("--n", i);
          wrap.append(t);
        }
      });
    };
    panels.forEach(buildTiles);

    const countUp = (panel) => {
      $$(".deliver__label b", panel).forEach((b) => {
        const to = +b.dataset.to;
        if (reduceMotion.matches) { b.textContent = to; return; }
        const t0 = performance.now();
        const step = (now) => {
          const p = clamp((now - t0) / 600, 0, 1);
          b.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };

    const select = (i, { focus = false, scroll = false } = {}) => {
      tabs.forEach((t, k) => {
        const on = k === i;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p, k) => {
        const on = k === i;
        p.hidden = !on;
        if (on) {
          p.classList.remove("is-entering"); void p.offsetWidth; p.classList.add("is-entering");
          $$(".tiles", p).forEach((w) => { w.classList.remove("is-animating"); void w.offsetWidth; w.classList.add("is-animating"); });
          countUp(p);
        }
      });
      if (focus) tabs[i].focus();
      tabs[i].scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion.matches ? "auto" : "smooth" });
      if (scroll) plans.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
      history.replaceState(null, "", "#" + panels[i].id);
    };

    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        if (["ArrowDown", "ArrowRight"].includes(e.key)) { e.preventDefault(); select((i + 1) % tabs.length, { focus: true }); }
        if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, { focus: true }); }
      });
    });
    $$("[data-plan-link]").forEach((a) => {
      a.addEventListener("click", (e) => {
        const idx = panels.findIndex((p) => p.id === a.dataset.planLink);
        if (idx < 0) return;
        e.preventDefault();
        select(idx, { scroll: true });
      });
    });
    const fromHash = panels.findIndex((p) => "#" + p.id === location.hash);
    select(fromHash >= 0 ? fromHash : 0);
    if (fromHash < 0) history.replaceState(null, "", location.pathname);
  }

  /* ---------- Portafolio: filtros ---------- */
  const gallery = $(".gallery");
  const filters = $(".filters");
  if (gallery && filters) {
    const items = $$(".g-item", gallery);
    const btns = $$(".filter", filters);
    const pill = $(".filters__pill", filters);
    items.forEach((it, i) => (it.style.viewTransitionName = `g${i}`));
    btns.forEach((b) => {
      const f = b.dataset.filter;
      const n = f === "all" ? items.length : items.filter((it) => it.dataset.kind === f).length;
      $("small", b).textContent = n;
    });
    const placePill = (b) => {
      pill.style.width = b.offsetWidth + "px";
      pill.style.transform = `translateX(${b.offsetLeft}px)`;
    };
    const apply = (f) => {
      items.forEach((it) => it.classList.toggle("is-hidden", f !== "all" && it.dataset.kind !== f));
    };
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      placePill(b);
      const f = b.dataset.filter;
      if (document.startViewTransition && !reduceMotion.matches) document.startViewTransition(() => apply(f));
      else apply(f);
    }));
    const current = btns.find((b) => b.getAttribute("aria-pressed") === "true") || btns[0];
    requestAnimationFrame(() => placePill(current));
    addEventListener("resize", () => placePill(btns.find((b) => b.getAttribute("aria-pressed") === "true")));
    document.fonts && document.fonts.ready.then(() => placePill(btns.find((b) => b.getAttribute("aria-pressed") === "true")));
  }

  /* ---------- Portafolio: lightbox ---------- */
  const lb = $(".lightbox");
  if (lb && gallery) {
    const media = $(".lightbox__media", lb);
    const count = $(".lightbox__count", lb);
    const caption = $(".lightbox__bottom", lb);
    let list = [], pos = 0, opener = null;

    const render = () => {
      const it = list[pos];
      media.innerHTML = "";
      if (it.dataset.kind === "video") {
        const v = document.createElement("video");
        v.src = it.dataset.full; v.poster = it.dataset.poster || "";
        v.controls = true; v.playsInline = true; v.autoplay = true; v.loop = true;
        v.setAttribute("aria-label", it.dataset.caption);
        media.append(v);
        v.play().catch(() => {});
      } else {
        const img = document.createElement("img");
        img.src = it.dataset.full; img.alt = $("img", it).alt;
        media.append(img);
      }
      count.textContent = `${pos + 1} / ${list.length}`;
      caption.textContent = it.dataset.caption;
    };
    const open = (it) => {
      list = $$(".g-item:not(.is-hidden)", gallery);
      pos = list.indexOf(it);
      opener = it;
      $$("video", gallery).forEach((v) => v.pause());
      render();
      lb.showModal();
      root.style.overflow = "hidden";
    };
    const close = () => lb.close();
    lb.addEventListener("close", () => { media.innerHTML = ""; root.style.overflow = ""; opener && opener.focus(); });
    const step = (d) => { pos = (pos + d + list.length) % list.length; render(); };

    $$(".g-item", gallery).forEach((it) => it.addEventListener("click", () => open(it)));
    $(".lightbox__close", lb).addEventListener("click", close);
    $(".lightbox__nav--prev", lb).addEventListener("click", () => step(-1));
    $(".lightbox__nav--next", lb).addEventListener("click", () => step(1));
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox__stage") || e.target === media) close(); });

    // Deslizar para navegar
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
