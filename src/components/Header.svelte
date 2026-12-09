<script lang="ts">
  import { onMount, tick } from 'svelte';

  let { links, wa }: { links: { href: string; label: string }[]; wa: string } = $props();

  let current = $state('/');
  let open = $state(false);
  let hidden = $state(false);
  let solid = $state(false);
  let navEl: HTMLElement | undefined = $state();
  let pill = $state({ x: 0, w: 0, on: false });
  let burger: HTMLButtonElement | undefined = $state();

  const norm = (p: string) => p.replace(/\/$/, '') || '/';

  function movePill(target?: HTMLElement | null) {
    if (!navEl || !target) return (pill.on = false);
    const a = navEl.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    pill = { x: b.left - a.left, w: b.width, on: true };
  }
  function syncActive() {
    movePill(navEl?.querySelector<HTMLElement>('a[aria-current="page"]'));
  }

  function close() {
    if (!open) return;
    open = false;
    burger?.focus();
  }

  $effect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (open)
      tick().then(() =>
        document.querySelector<HTMLElement>('#mobile-menu nav a')?.focus({ preventScroll: true }),
      );
  });

  onMount(() => {
    const setCurrent = () => {
      current = norm(location.pathname);
      tick().then(syncActive);
    };
    setCurrent();
    document.addEventListener('astro:page-load', setCurrent);

    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      solid = y > 30;
      if (!open) hidden = y > last && y > 240;
      last = y;
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', syncActive);
    document.fonts?.ready.then(syncActive);
    const mq = matchMedia('(min-width: 1001px)');
    const mqFn = () => mq.matches && (open = false);
    mq.addEventListener('change', mqFn);

    return () => {
      document.removeEventListener('astro:page-load', setCurrent);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', syncActive);
      mq.removeEventListener('change', mqFn);
      document.documentElement.classList.remove('menu-open');
    };
  });
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && close()} />

<header class="nav" class:hidden class:solid class:open>
  <a class="brand" href="/" aria-label="Advanced Cars 33 - inicio" onclick={() => (open = false)}>
    <img src="/img/logo.svg" alt="" width="60" height="60" />
    <span>
      <strong>ADVANCED CARS 33</strong>
      <small>AUTO STUDIO</small>
    </span>
  </a>

  <nav class="links" aria-label="Principal" bind:this={navEl} onpointerleave={syncActive}>
    <span class="pill" class:on={pill.on} style="transform:translateX({pill.x}px);width:{pill.w}px" aria-hidden="true"></span>
    {#each links as l}
      <a
        href={l.href}
        aria-current={current === l.href ? 'page' : undefined}
        onpointerenter={(e) => movePill(e.currentTarget)}
        onfocus={(e) => movePill(e.currentTarget)}
      >
        <span class="roll"><span class="rl"><span>{l.label}</span><span class="b">{l.label}</span></span></span>
      </a>
    {/each}
  </nav>

  <a class="btn btn-primary cta" href={wa} target="_blank" rel="noopener noreferrer">
    Cotizar por WhatsApp <i class="arr" aria-hidden="true"></i>
  </a>

  <button
    bind:this={burger}
    class="burger"
    aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
    aria-expanded={open}
    aria-controls="mobile-menu"
    onclick={() => (open = !open)}
  >
    <span class="bars" class:x={open}></span>
  </button>
</header>

<div id="mobile-menu" class="menu" class:open inert={!open} aria-hidden={!open}>
  <div class="layer l1"></div>
  <div class="layer l2"></div>
  <div class="panel">
    <span class="ghost" aria-hidden="true">33</span>
    <p class="cap">Menú</p>
    <nav aria-label="Menú móvil">
      {#each links as l, i}
        <a
          href={l.href}
          aria-current={current === l.href ? 'page' : undefined}
          onclick={() => (open = false)}
          style="--i:{i}"
        >
          <em>{String(i + 1).padStart(2, '0')}</em>
          <span class="mask"><span class="t">{l.label}</span></span>
        </a>
      {/each}
    </nav>
    <div class="foot" style="--i:{links.length}">
      <a class="btn btn-primary btn-block" href={wa} target="_blank" rel="noopener noreferrer" data-no-magnet>
        Cotizar por WhatsApp <i class="arr" aria-hidden="true"></i>
      </a>
      <div class="info">
        <a href="tel:+580000000000">0000-0000000</a>
        <a href="https://www.instagram.com/advancedcars33/" target="_blank" rel="noopener noreferrer">@advancedcars33</a>
      </div>
      <p>Caracas, Venezuela · Dirección por confirmar</p>
    </div>
  </div>
</div>

<style>
  .nav {
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    height: var(--header-h);
    padding-inline: var(--pad);
    background: linear-gradient(180deg, rgba(10, 10, 10, 0.85), rgba(10, 10, 10, 0.35));
    border-bottom: 1px solid transparent;
    transition: transform 0.5s var(--ease), background 0.3s, border-color 0.3s, height 0.3s;
    animation: down 0.9s var(--ease) both;
  }
  .nav.solid { background: rgba(10, 10, 10, 0.96); border-color: var(--line); }
  .nav.hidden { transform: translateY(-100%); }
  @keyframes down { from { transform: translateY(-100%); } }
  .brand { display: flex; align-items: center; gap: 14px; }
  .brand img { width: 60px; height: 60px; object-fit: contain; transition: transform 0.6s var(--ease); }
  .brand:hover img { transform: rotate(-8deg) scale(1.06); }
  .brand span { display: flex; flex-direction: column; line-height: 1.05; }
  .brand strong { font-family: var(--font-title); font-weight: 800; font-size: 28px; letter-spacing: 0.04em; }
  .brand small { font-weight: 600; font-size: 12px; letter-spacing: 0.24em; color: var(--yellow); }

  .links { position: relative; display: flex; gap: 6px; }
  .pill { position: absolute; left: 0; top: 50%; height: 42px; margin-top: -21px; border-radius: 100px; background: rgba(255, 90, 31, 0.14); border: 1px solid rgba(255, 90, 31, 0.5); opacity: 0; transition: transform 0.5s var(--ease), width 0.5s var(--ease), opacity 0.3s; pointer-events: none; }
  .pill.on { opacity: 1; }
  .links a { position: relative; z-index: 1; padding: 8px 22px; font-family: var(--font-title); font-weight: 600; font-size: 20px; letter-spacing: 0.08em; text-transform: uppercase; }
  .roll { display: block; height: 1.25em; overflow: hidden; line-height: 1.25; }
  .rl { display: flex; flex-direction: column; transition: transform 0.45s var(--ease); }
  .rl > span { display: block; height: 1.25em; }
  .rl > .b { color: var(--yellow); }
  .links a:hover .rl, .links a:focus-visible .rl { transform: translateY(-50%); }
  .links a[aria-current='page'] { color: var(--yellow); }
  .burger { display: none; }

  @media (max-width: 1000px) {
    .brand img { width: 46px; height: 46px; }
    .brand strong { font-size: 22px; }
    .brand small { font-size: 10px; }
    .links, .cta { display: none; }
    .burger { display: grid; place-items: center; width: 50px; height: 50px; background: var(--yellow); border: 0; border-radius: 50%; cursor: pointer; transition: transform 0.3s var(--ease); }
    .burger:active { transform: scale(0.92); }
    .bars, .bars::before { display: block; width: 22px; height: 2.5px; background: var(--black); border-radius: 2px; transition: transform 0.4s var(--ease); }
    .bars { position: relative; transform: translateY(-4px); }
    .bars::before { content: ''; position: absolute; top: 8px; left: 0; width: 22px; }
    .bars.x { transform: rotate(45deg); }
    .bars.x::before { transform: translateY(-8px) rotate(-90deg); }
  }

  /* ---- panel móvil ---- */
  .menu { position: fixed; inset: 0; z-index: 90; visibility: hidden; transition: visibility 0s 0.9s; }
  .menu.open { visibility: visible; transition: none; }
  .layer { position: absolute; inset: 0; clip-path: inset(0 0 100% 0); transition: clip-path 0.7s var(--ease); }
  .l1 { background: var(--yellow); }
  .l2 { background: var(--ink); transition-delay: 0.08s; }
  .open .layer { clip-path: inset(0); }
  .open .l1 { transition-delay: 0s; }
  .open .l2 { transition-delay: 0.12s; }
  .menu:not(.open) .l1 { transition-delay: 0.1s; }
  .menu:not(.open) .l2 { transition-delay: 0s; }
  .panel { position: relative; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: calc(var(--header-h) + 40px + 28px) var(--pad) 28px; overflow: hidden auto; overscroll-behavior: contain; }
  .ghost { position: absolute; right: 0; bottom: 22%; font-family: var(--font-title); font-weight: 800; font-size: 46vw; line-height: 0.8; color: transparent; -webkit-text-stroke: 1.5px rgba(255, 90, 31, 0.16); pointer-events: none; user-select: none; }
  .cap { font-weight: 700; font-size: 13px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--yellow); opacity: 0; transition: opacity 0.4s; }
  .open .cap { opacity: 1; transition-delay: 0.35s; }
  .panel nav { display: flex; flex-direction: column; margin-block: auto; position: relative; }
  .panel nav a { display: flex; align-items: baseline; gap: 16px; padding: 10px 0; border-bottom: 1px solid var(--line); }
  .panel nav em { font-style: normal; font-weight: 600; font-size: 14px; letter-spacing: 0.1em; color: var(--yellow); }
  .mask { display: block; overflow: hidden; }
  .t { display: block; font-family: var(--font-title); font-weight: 800; font-size: clamp(54px, 17vw, 96px); line-height: 1; text-transform: uppercase; transform: translateY(110%); transition: transform 0.5s var(--ease), color 0.2s; }
  .open .t { transform: none; transition-duration: 0.9s; transition-delay: calc(0.3s + var(--i) * 0.08s); }
  .panel nav a[aria-current='page'] .t { color: var(--yellow); }
  .panel nav a:active .t { color: var(--yellow); }
  .foot { position: relative; display: flex; flex-direction: column; gap: 16px; opacity: 0; transform: translateY(24px); transition: opacity 0.3s, transform 0.3s; }
  .open .foot { opacity: 1; transform: none; transition: opacity 0.7s var(--ease), transform 0.7s var(--ease); transition-delay: calc(0.35s + var(--i) * 0.08s); }
  .info { display: flex; justify-content: space-between; gap: 16px; font-family: var(--font-title); font-weight: 700; font-size: 22px; }
  .foot p { color: var(--gray); font-size: 14px; }
  @media (min-width: 1001px) { .menu { display: none; } }
</style>
