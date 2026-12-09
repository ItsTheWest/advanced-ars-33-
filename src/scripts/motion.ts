import gsap from 'gsap';

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

let cleanups: Array<() => void> = [];

/** Envuelve cada palabra en una máscara para animarla subiendo. */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return Array.from(el.querySelectorAll<HTMLElement>('.wi'));
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const parts = (n.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) frag.append(' ');
          else {
            const w = document.createElement('span');
            w.className = 'w';
            const i = document.createElement('span');
            i.className = 'wi';
            i.textContent = p;
            w.append(i);
            frag.append(w);
          }
        });
        n.parentNode?.replaceChild(frag, n);
      } else if (n.nodeType === 1 && (n as HTMLElement).tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
  return Array.from(el.querySelectorAll<HTMLElement>('.wi'));
}

/** Observa elementos y avisa cuando entran (o ya quedaron por encima) del viewport. */
function onView(els: Element[], cb: (ready: Element[]) => void, margin = '0px 0px 12% 0px') {
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      const ready = entries.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0).map((e) => e.target);
      if (!ready.length) return;
      ready.forEach((t) => io.unobserve(t));
      cb(ready);
    },
    { rootMargin: margin },
  );
  els.forEach((e) => io.observe(e));
  cleanups.push(() => io.disconnect());
}

/**
 * Un único manejador de scroll (rAF) para la barra de progreso y el parallax.
 * Solo toca transform y solo actualiza lo que está visible.
 */
function initScrollEffects(still: boolean) {
  const bar = document.getElementById('progress');
  const items = still
    ? []
    : Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]')).map((el) => ({
        el,
        host: (el.parentElement as HTMLElement) ?? el,
        amt: parseFloat(el.dataset.parallax || '0.1'),
        on: false,
      }));

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const it = items.find((i) => i.host === e.target);
        if (it) it.on = e.isIntersecting;
      }),
    { rootMargin: '100px 0px' },
  );
  items.forEach((i) => io.observe(i.host));

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    if (bar && !still) {
      const max = document.documentElement.scrollHeight - vh;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    }
    for (const it of items) {
      if (!it.on) continue;
      const r = it.host.getBoundingClientRect();
      const p = (vh - r.top) / (vh + r.height);
      it.el.style.transform = `translate3d(0, ${((p - 0.5) * 2 * it.amt * r.height).toFixed(1)}px, 0)`;
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  update();
  cleanups.push(() => {
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onScroll);
    io.disconnect();
  });
}

export function initPage() {
  const still = reduce();

  initScrollEffects(still);

  // Titulares: palabras que suben desde una máscara
  const titles = Array.from(document.querySelectorAll<HTMLElement>('[data-split]'));
  const wordsOf = new Map<Element, HTMLElement[]>();
  titles.forEach((el) => {
    const words = splitWords(el);
    wordsOf.set(el, words);
    if (!still) gsap.set(words, { yPercent: 115 });
  });
  if (!still) {
    const play = (el: Element, delay = 0) =>
      gsap.to(wordsOf.get(el) ?? [], { yPercent: 0, duration: 0.85, ease: 'power3.out', stagger: 0.045, delay });
    titles.filter((t) => t.hasAttribute('data-split-now')).forEach((t) => play(t, 0.25));
    onView(titles.filter((t) => !t.hasAttribute('data-split-now')), (els) => els.forEach((e) => play(e)), '0px 0px 8% 0px');
  }

  // Elementos que entran al hacer scroll (escalonados por lote)
  const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  if (still) reveals.forEach((e) => (e.style.opacity = '1'));
  else {
    gsap.set(reveals, { y: 24 });
    onView(reveals, (els) =>
      gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.07, overwrite: true, clearProps: 'transform' }),
    );
  }

  // Contadores
  const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
  const fmtFor = (el: HTMLElement) => {
    const end = parseFloat(el.dataset.count || '0');
    const suffix = el.dataset.suffix || '';
    return { end, fmt: (v: number) => (end >= 1000 ? Math.round(v).toLocaleString('en-US') : String(Math.round(v))) + suffix };
  };
  if (still)
    counters.forEach((el) => {
      const { end, fmt } = fmtFor(el);
      el.textContent = fmt(end);
    });
  else {
    counters.forEach((el) => (el.textContent = fmtFor(el).fmt(0)));
    onView(counters, (els) =>
      els.forEach((el) => {
        const { end, fmt } = fmtFor(el as HTMLElement);
        const o = { v: 0 };
        gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: () => (el.textContent = fmt(o.v)) });
      }),
    );
  }

  if (still || !fine()) return;

  // Botones magnéticos (suave)
  document.querySelectorAll<HTMLElement>('.btn:not([data-no-magnet])').forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' });
    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.18);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.26);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    btn.addEventListener('pointermove', move);
    btn.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      btn.removeEventListener('pointermove', move);
      btn.removeEventListener('pointerleave', leave);
    });
  });

  // Tarjetas con inclinación y brillo que sigue al cursor
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const max = parseFloat(card.dataset.tilt || '6');
    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.classList.add('tilting');
      card.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
      card.style.setProperty('--mx', `${px * 100}%`);
      card.style.setProperty('--my', `${py * 100}%`);
    };
    const leave = () => {
      card.classList.remove('tilting');
      card.style.transform = '';
    };
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', leave);
    });
  });
}

export function cleanupPage() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
}

export function scrollTop() {
  window.scrollTo(0, 0);
}
