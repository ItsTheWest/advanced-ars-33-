<script lang="ts">
  interface Slide {
    img: string;
    kicker: string;
    lines: string[];
    sub: string;
    tag: string;
  }
  let { slides, wa }: { slides: Slide[]; wa: string } = $props();

  let idx = $state(0);
  let prev = $state(-1);
  let paused = $state(false);
  let offscreen = $state(false);
  let root: HTMLElement | undefined = $state();
  $effect(() => {
    if (!root) return;
    const io = new IntersectionObserver(([e]) => (offscreen = !e.isIntersecting), { threshold: 0.15 });
    io.observe(root);
    return () => io.disconnect();
  });
  let startX = 0;
  const DURATION = 6500;
  // Solo se montan la diapositiva actual, la siguiente y las ya vistas: evita decodificar 6 fotos HD a la vez.
  let seen = $state(new Set<number>([0, 1]));

  function go(n: number) {
    const next = (n + slides.length) % slides.length;
    if (next === idx) return;
    prev = idx;
    idx = next;
    seen = new Set([...seen, next, (next + 1) % slides.length]);
  }
  const next = () => go(idx + 1);
  const back = () => go(idx - 1);

  function key(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') back();
  }
  function down(e: PointerEvent) {
    startX = e.clientX;
  }
  function up(e: PointerEvent) {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 50) dx < 0 ? next() : back();
  }
  const pad = (n: number) => String(n).padStart(2, '0');
</script>

<section
  bind:this={root}
  class="hero" class:off={offscreen}
  aria-roledescription="carrusel"
  aria-label="Proyectos y servicios destacados"
  onpointerenter={() => (paused = true)}
  onpointerleave={() => (paused = false)}
  onfocusin={() => (paused = true)}
  onfocusout={() => (paused = false)}
  onkeydown={key}
  onpointerdown={down}
  onpointerup={up}
>
  <div class="media" aria-hidden="true">
    {#each slides as s, i}
      <div class="slide" class:active={i === idx} class:prev={i === prev} class:odd={i % 2 === 1}>
        {#if seen.has(i)}
          <img src={s.img} alt="" width="1920" height="1280" decoding="async" fetchpriority={i === 0 ? 'high' : 'auto'} draggable="false" />
        {/if}
      </div>
    {/each}
    <div class="shade"></div>
    <div class="grain"></div>
  </div>

  {#key idx}
    <div class="content" aria-live="polite">
      <p class="kicker"><span>{slides[idx].kicker}</span></p>
      <h1 class="display title">
        {#each slides[idx].lines as ln, i}
          <span class="ln"><span style="--d:{0.2 + i * 0.1}s">{ln}</span></span>
        {/each}
      </h1>
      <p class="sub">{slides[idx].sub}</p>
      <div class="btns">
        <span class="pw"><a class="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">Cotizar mi proyecto <i class="arr" aria-hidden="true"></i></a></span>
        <a class="btn btn-outline" href="/catalogo">Ver catálogo <i class="arr" aria-hidden="true"></i></a>
      </div>
    </div>
  {/key}

  <div class="ui">
    <div class="count" aria-hidden="true"><b>{pad(idx + 1)}</b><i></i><span>{pad(slides.length)}</span></div>
    <ol class="bars" aria-label="Elegir diapositiva">
      {#each slides as s, i}
        <li>
          <button class:done={i < idx} class:cur={i === idx} onclick={() => go(i)} aria-label={`Ir a: ${s.tag}`} aria-current={i === idx}>
            <span class="tg">{s.tag}</span>
            <span class="trk">
              {#if i === idx}
                {#key idx}<span class="fill" class:paused={paused || offscreen} style="--dur:{DURATION}ms" onanimationend={next}></span>{/key}
              {/if}
            </span>
          </button>
        </li>
      {/each}
    </ol>
    <div class="arrows">
      <button onclick={back} aria-label="Anterior"><i class="a l"></i></button>
      <button onclick={next} aria-label="Siguiente"><i class="a"></i></button>
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: min(calc(100svh - var(--header-h) - 40px), 940px);
    min-height: min(calc(100svh - var(--header-h) - 40px), 940px);
    margin-top: calc(var(--header-h) * -1);
    padding: calc(var(--header-h) + 56px) var(--pad) 36px;
    overflow: hidden;
    isolation: isolate;
    touch-action: pan-y;
  }
  .hero.off .slide img, .hero.off .grain { animation-play-state: paused; }
  .media, .slide, .shade, .grain { position: absolute; inset: 0; }
  .media { z-index: -1; background: var(--black); }
  .slide { clip-path: inset(0 0 0 100%); z-index: 0; }
  .slide.prev { clip-path: inset(0); z-index: 1; }
  .slide.active { clip-path: inset(0); z-index: 2; animation: wipe 1s var(--ease) both; }
  .slide img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.14); }
  .slide.active img { animation: kb 8s ease-out both; }
  .slide.active.odd img { animation-name: kb2; }
  @keyframes wipe { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0); } }
  @keyframes kb { from { transform: scale(1.14) translate(1.5%, 0); } to { transform: scale(1.02) translate(0, 0); } }
  @keyframes kb2 { from { transform: scale(1.14) translate(-1.5%, 0); } to { transform: scale(1.02) translate(0, 0); } }
  .shade { z-index: 3; background: linear-gradient(90deg, rgba(10, 10, 10, 0.88) 0%, rgba(10, 10, 10, 0.55) 45%, rgba(10, 10, 10, 0.1) 100%), linear-gradient(0deg, rgba(10, 10, 10, 0.95) 0%, transparent 38%), linear-gradient(180deg, rgba(10, 10, 10, 0.7) 0%, transparent 22%); }
  .grain { z-index: 3; opacity: 0.06; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

  .content { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 22px; max-width: 980px; margin-bottom: 44px; }
  .kicker { display: flex; align-items: center; gap: 14px; font-family: var(--font-title); font-weight: 700; font-size: clamp(15px, 1.7vw, 20px); letter-spacing: 0.18em; text-transform: uppercase; color: var(--yellow); animation: rise 0.8s var(--ease) 0.15s both; }
  .kicker::before { content: ''; width: 48px; height: 4px; background: var(--yellow); animation: grow 0.9s var(--ease) 0.15s both; transform-origin: left; }
  .title { font-size: clamp(54px, 11.2vw, 150px); line-height: 0.88; }
  .ln { display: block; overflow: hidden; padding-bottom: 0.06em; }
  .ln > span { display: block; animation: lineUp 0.9s var(--ease) var(--d) both; }
  .ln:last-child { color: var(--yellow); }
  .sub { max-width: 560px; font-size: clamp(17px, 1.7vw, 21px); line-height: 1.5; color: var(--cream-dark); animation: rise 0.8s var(--ease) 0.55s both; }
  .btns { display: flex; flex-wrap: wrap; gap: 14px; animation: rise 0.8s var(--ease) 0.7s both; }
  @keyframes lineUp { from { transform: translateY(105%); } }
  @keyframes rise { from { opacity: 0; transform: translateY(26px); } }
  @keyframes grow { from { transform: scaleX(0); } }

  .ui { position: relative; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.18); }
  .count { display: flex; align-items: baseline; gap: 10px; font-family: var(--font-title); font-weight: 700; }
  .count b { font-size: 44px; line-height: 1; color: var(--white); }
  .count i { width: 36px; height: 2px; background: rgba(255, 255, 255, 0.4); align-self: center; }
  .count span { font-size: 20px; color: var(--gray); }
  .bars { flex: 1; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 14px; max-width: 760px; }
  .bars button { display: flex; flex-direction: column; gap: 10px; width: 100%; padding: 8px 0; background: none; border: 0; cursor: pointer; text-align: left; }
  .tg { font-family: var(--font-title); font-weight: 700; font-size: 15px; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255, 255, 255, 0.55); transition: color 0.3s; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cur .tg, .bars button:hover .tg { color: var(--white); }
  .trk { position: relative; height: 3px; background: rgba(255, 255, 255, 0.22); overflow: hidden; }
  .done .trk { background: var(--yellow); }
  .fill { position: absolute; inset: 0; background: var(--yellow); transform-origin: left; animation: fill var(--dur) linear both; }
  .fill.paused { animation-play-state: paused; }
  @keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .arrows { display: flex; gap: 10px; }
  .arrows button { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, 0.35); background: rgba(10, 10, 10, 0.3); backdrop-filter: blur(6px); cursor: pointer; transition: background 0.3s, border-color 0.3s, transform 0.3s var(--ease); }
  .arrows button:hover { background: var(--yellow); border-color: var(--yellow); transform: scale(1.08); }
  .a { width: 18px; height: 18px; background: var(--white); -webkit-mask: url(/icons/arrow-dark.svg) center / contain no-repeat; mask: url(/icons/arrow-dark.svg) center / contain no-repeat; }
  .a.l { transform: scaleX(-1); }
  .arrows button:hover .a { background: var(--black); }

  @media (max-width: 760px) {
    .kicker { align-items: flex-start; gap: 10px; line-height: 1.3; }
    .kicker::before { width: 28px; margin-top: 0.55em; flex: none; }
    .hero { padding-top: calc(var(--header-h) + 32px); padding-bottom: 20px; min-height: min(calc(100svh - var(--header-h) - 40px), 780px); }
    .shade { background: linear-gradient(0deg, rgba(10, 10, 10, 0.96) 8%, rgba(10, 10, 10, 0.55) 55%, rgba(10, 10, 10, 0.4) 100%), linear-gradient(180deg, rgba(10, 10, 10, 0.75) 0%, transparent 25%); }
    .content { gap: 16px; margin-bottom: 28px; }
    .btns { width: 100%; }
    .btns .pw, .btns .btn { flex: 1 1 100%; width: 100%; }
    .arrows, .count { display: none; }
    .tg { display: none; }
    .bars { gap: 8px; }
  }
</style>
