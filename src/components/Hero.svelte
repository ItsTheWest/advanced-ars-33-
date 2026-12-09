<script lang="ts">
  interface Slide { img: string; title: string; sub: string; alt: string }
  let { slides, wa }: { slides: Slide[]; wa: string } = $props();

  let idx = $state(0);
  let prev = $state(-1);
  let paused = $state(false);
  let offscreen = $state(false);
  let root: HTMLElement | undefined = $state();
  const DURATION = 5500;

  $effect(() => {
    if (!root) return;
    const io = new IntersectionObserver(([e]) => (offscreen = !e.isIntersecting), { threshold: 0.15 });
    io.observe(root);
    return () => io.disconnect();
  });

  function go(n: number) {
    const next = (n + slides.length) % slides.length;
    if (next === idx) return;
    prev = idx;
    idx = next;
  }
  const next = () => go(idx + 1);
  const back = () => go(idx - 1);
  const pad = (n: number) => String(n).padStart(2, '0');
</script>

<section bind:this={root} class="hero" aria-label="Advanced Cars" onpointerenter={() => (paused = true)} onpointerleave={() => (paused = false)}>
  <div class="bg" aria-hidden="true">
    {#each slides as s, i}<img src={s.img} alt="" class:on={i === idx} decoding="async" />{/each}
  </div>
  <div class="copy">
    <p class="chip"><i></i>+20 años de experiencia · Boleita, Caracas</p>
    <h1 class="display title">
      <span class="ln"><span style="--d:0.15s">Latonería y pintura</span></span>
      <span class="ln red"><span style="--d:0.28s">de nivel experto</span></span>
    </h1>
    <p class="sub">Devolvemos tu vehículo a su mejor versión: reparación de carrocería, pintura con acabado de agencia y protección PPF.</p>
    <div class="btns">
      <span class="pw"><a class="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">Cotizar ahora</a></span>
      <a class="btn btn-outline" href="/catalogo">Ver catálogo PPF</a>
    </div>
    <dl class="stats">
      <div><dt>20+</dt><dd>Años de experiencia</dd></div>
      <div><dt>PPF</dt><dd>Protección certificada</dd></div>
      <div><dt>40K</dt><dd>Comunidad en Instagram</dd></div>
    </dl>
  </div>

  <div class="visual" aria-roledescription="carrusel" aria-label="Trabajos del taller">
    {#each slides as s, i}
      <div class="slide" class:active={i === idx} class:prev={i === prev}>
        <img src={s.img} alt={s.alt} width="560" height="680" decoding="async" fetchpriority={i === 0 ? 'high' : 'auto'} draggable="false" />
      </div>
    {/each}
    <span class="slab" aria-hidden="true"></span>
    {#key idx}
      <div class="card" aria-live="polite"><strong>{slides[idx].title}</strong><span>{slides[idx].sub}</span></div>
    {/key}
    <div class="ui">
      <div class="count" aria-hidden="true"><b>{pad(idx + 1)}</b><i></i><span>{pad(slides.length)}</span></div>
      <ol class="bars" aria-label="Elegir imagen">
        {#each slides as s, i}
          <li>
            <button class:done={i < idx} onclick={() => go(i)} aria-label={`Ir a: ${s.title}`} aria-current={i === idx}>
              <span class="trk">
                {#if i === idx}{#key idx}<span class="fill" class:paused={paused || offscreen} style="--dur:{DURATION}ms" onanimationend={next}></span>{/key}{/if}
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
  </div>
</section>

<style>
  .hero { position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 560px); gap: clamp(32px, 4vw, 48px); align-items: center; padding: 40px var(--pad) 80px; }
  .bg { position: absolute; inset: 0; z-index: -1; background: var(--black); }
  .bg img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; filter: grayscale(0.4) brightness(0.55); transform: scale(1.06); transition: opacity 1.2s ease; }
  .bg img.on { opacity: 1; }
  .bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(10, 10, 11, 0.96) 0%, rgba(10, 10, 11, 0.82) 45%, rgba(10, 10, 11, 0.45) 100%), linear-gradient(0deg, var(--black) 0%, transparent 25%); }
  .copy { display: flex; flex-direction: column; align-items: flex-start; gap: 28px; }
  .chip { display: inline-flex; align-items: center; gap: 10px; padding: 8px 16px; border: 1.5px solid var(--red); border-radius: 100px; font-weight: 600; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; animation: rise 0.8s var(--ease) both; }
  .chip i { width: 8px; height: 8px; border-radius: 50%; background: var(--red); }
  .title { font-size: clamp(40px, 5.6vw, 84px); line-height: 0.92; }
  .ln { display: block; overflow: hidden; padding: 0.04em 0.08em 0.1em 0; margin-bottom: -0.04em; }
  .ln > span { display: block; animation: lineUp 0.9s var(--ease) var(--d) both; }
  .ln.red { color: var(--red); }
  .sub { max-width: 560px; font-size: clamp(17px, 1.6vw, 20px); line-height: 1.5; color: var(--gray); animation: rise 0.8s var(--ease) 0.5s both; }
  .btns { display: flex; flex-wrap: wrap; gap: 16px; animation: rise 0.8s var(--ease) 0.65s both; }
  .stats { display: flex; flex-wrap: wrap; gap: 24px 56px; margin: 0; padding-top: 16px; animation: rise 0.8s var(--ease) 0.8s both; }
  .stats dt { font-family: var(--font-title); font-weight: 900; font-style: italic; font-size: clamp(40px, 4.4vw, 56px); line-height: 1; text-transform: uppercase; }
  .stats dd { margin: 4px 0 0; color: var(--gray); font-weight: 500; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; }
  @keyframes lineUp { from { transform: translateY(105%); } }
  @keyframes rise { from { opacity: 0; transform: translateY(26px); } }

  .visual { position: relative; width: 100%; aspect-ratio: 560 / 680; max-height: 680px; overflow: hidden; border-radius: 6px; background: var(--ink); isolation: isolate; }
  .slide { position: absolute; inset: 0; clip-path: inset(0 0 0 100%); z-index: 0; }
  .slide.prev { clip-path: inset(0); z-index: 1; }
  .slide.active { clip-path: inset(0); z-index: 2; animation: wipe 0.9s var(--ease) both; }
  .slide img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.1); }
  .slide.active img { animation: kb 7s ease-out both; }
  @keyframes wipe { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0); } }
  @keyframes kb { from { transform: scale(1.12); } to { transform: scale(1); } }
  .slab { position: absolute; z-index: 3; top: -26%; left: -6%; width: 60px; height: 150%; background: var(--red); transform: rotate(24deg); pointer-events: none; animation: slab 1.1s var(--ease) 0.2s both; }
  @keyframes slab { from { transform: translateY(-40%) rotate(24deg); opacity: 0; } }
  .card { position: absolute; z-index: 4; left: 32px; bottom: 96px; width: min(300px, calc(100% - 64px)); display: flex; flex-direction: column; gap: 6px; padding: 20px 24px; background: var(--black); border-radius: 4px; animation: rise 0.7s var(--ease) 0.25s both; }
  .card strong { font-family: var(--font-title); font-weight: 800; font-style: italic; font-size: 26px; line-height: 1.05; text-transform: uppercase; }
  .card span { color: var(--gray); font-size: 14px; font-weight: 500; }
  .ui { position: absolute; z-index: 4; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 16px; padding: 18px 24px; background: linear-gradient(0deg, rgba(10, 10, 11, 0.9), transparent); }
  .count { display: flex; align-items: baseline; gap: 8px; font-family: var(--font-title); font-weight: 700; }
  .count b { font-size: 28px; line-height: 1; }
  .count i { width: 20px; height: 2px; background: rgba(255, 255, 255, 0.4); align-self: center; }
  .count span { color: var(--gray); }
  .bars { flex: 1; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 8px; }
  .bars button { width: 100%; padding: 10px 0; background: none; border: 0; cursor: pointer; }
  .trk { position: relative; display: block; height: 3px; background: rgba(255, 255, 255, 0.28); overflow: hidden; }
  .done .trk { background: var(--red); }
  .fill { position: absolute; inset: 0; background: var(--red); transform-origin: left; animation: fill var(--dur) linear both; }
  .fill.paused { animation-play-state: paused; }
  @keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .arrows { display: flex; gap: 8px; }
  .arrows button { display: grid; place-items: center; width: 40px; height: 40px; border: 1.5px solid rgba(255, 255, 255, 0.4); background: rgba(10, 10, 11, 0.4); cursor: pointer; transition: background 0.3s, border-color 0.3s; }
  .arrows button:hover { background: var(--red); border-color: var(--red); }
  .a { width: 16px; height: 16px; background: var(--white); -webkit-mask: url(/icons/arrow-dark.svg) center / contain no-repeat; mask: url(/icons/arrow-dark.svg) center / contain no-repeat; }
  .a.l { transform: scaleX(-1); }

  @media (max-width: 980px) {
    .hero { grid-template-columns: 1fr; padding-top: 28px; padding-bottom: 56px; }
    .visual { max-height: none; aspect-ratio: 4 / 5; }
  }
  @media (max-width: 560px) {
    .btns, .btns .pw, .btns .btn { width: 100%; }
    .stats { gap: 16px 28px; }
    .stats dt { font-size: 34px; }
    .stats dd { font-size: 12px; }
    .arrows { display: none; }
    .card { bottom: 72px; left: 16px; padding: 14px 18px; }
    .card strong { font-size: 22px; }
  }
</style>
