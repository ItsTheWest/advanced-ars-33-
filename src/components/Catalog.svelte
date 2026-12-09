<script lang="ts">
  import type { Product } from '../data/products';
  let {
    products,
    categories,
    whatsapp,
  }: { products: Product[]; categories: string[]; whatsapp: string } = $props();

  let active = $state('Todo');
  let query = $state('');

  const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const list = $derived(
    products.filter(
      (p) =>
        (active === 'Todo' || p.category === active) &&
        (!query.trim() || norm(`${p.name} ${p.category} ${p.description}`).includes(norm(query.trim()))),
    ),
  );
  function tilt(node: HTMLElement) {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      node.style.transition = 'transform 0.08s linear, border-color 0.3s';
      node.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-4px)`;
      node.style.setProperty('--mx', `${x * 100}%`);
      node.style.setProperty('--my', `${y * 100}%`);
    };
    const leave = () => {
      node.style.transition = '';
      node.style.transform = '';
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return { destroy() { node.removeEventListener('pointermove', move); node.removeEventListener('pointerleave', leave); } };
  }
  const link = (p: Product) =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hola Advanced Cars 33, quiero cotizar: ${p.name}.`)}`;
</script>

<div class="filters">
  <div class="chips" role="group" aria-label="Categorías">
    {#each ['Todo', ...categories] as c}
      <button class:on={active === c} aria-pressed={active === c} onclick={() => (active = c)}>{c}</button>
    {/each}
  </div>
  <label class="search">
    <span class="sr">Buscar producto o marca</span>
    <input type="search" placeholder="Buscar producto o marca" bind:value={query} />
  </label>
</div>

<div class="results" aria-live="polite">
  <p>{list.length} {list.length === 1 ? 'producto' : 'productos'} · contenido de ejemplo por confirmar con el catálogo del negocio</p>
</div>

{#if list.length}
  <ul class="grid">
    {#each list as p (p.id)}
      <li class="card" use:tilt>
        <span class="glare" aria-hidden="true"></span>
        <div class="ph">
          {#if p.image}
            <img src={p.image} alt={p.imageAlt} loading="lazy" width="480" height="320" />
          {:else}
            <div class="placeholder"><img src="/img/logo.png" alt="" /></div>
          {/if}
        </div>
        <div class="body">
          <span class="cat">{p.category}</span>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <a class="btn btn-outline btn-block" href={link(p)} target="_blank" rel="noopener noreferrer">
            Cotizar por WhatsApp <i class="arr" aria-hidden="true"></i>
          </a>
        </div>
      </li>
    {/each}
  </ul>
{:else}
  <p class="empty">No encontramos productos con ese filtro. <button onclick={() => { active = 'Todo'; query = ''; }}>Ver todo</button></p>
{/if}

<style>
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .filters {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 20px var(--pad);
    background: var(--ink);
    position: sticky;
    top: var(--header-h);
    z-index: 20;
    transition: top 0.5s var(--ease);
    border-block: 1px solid var(--line);
  }
  :global(html:has(.nav.hidden)) .filters { top: 0; }
  .glare { position: absolute; inset: 0; z-index: 2; background: radial-gradient(circle at var(--mx, 50%) var(--my, 0%), rgba(255, 90, 31, 0.18), transparent 55%); opacity: 0; transition: opacity 0.3s; pointer-events: none; }
  .card:hover .glare { opacity: 1; }
  .chips { display: flex; gap: 10px; overflow-x: auto; scrollbar-width: none; padding-block: 2px; }
  .chips::-webkit-scrollbar { display: none; }
  .chips button {
    flex: none;
    padding: 10px 18px;
    min-height: 44px;
    border-radius: 100px;
    border: 2px solid var(--line);
    background: transparent;
    cursor: pointer;
    font-family: var(--font-title);
    font-weight: 700;
    font-size: 18px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }
  .chips button:hover { border-color: var(--yellow); }
  .chips button.on { background: var(--yellow); border-color: var(--yellow); color: var(--black); }
  .search input {
    width: 280px;
    max-width: 100%;
    height: 46px;
    padding: 0 18px;
    border-radius: var(--radius);
    border: 2px solid var(--line);
    background: transparent;
    font-size: 16px;
  }
  .search input::placeholder { color: var(--gray); }
  .search input:focus { border-color: var(--yellow); outline: none; }
  .results { padding: 40px var(--pad) 0; color: var(--gray); font-size: 16px; }
  .grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    padding: 32px var(--pad) 64px;
  }
  .card { position: relative; display: flex; flex-direction: column; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; transition: transform 0.3s var(--ease), border-color 0.3s; }
  .card:hover { transform: translateY(-4px); border-color: var(--yellow); }
  .ph { height: 220px; background: var(--ink); overflow: hidden; }
  .ph > img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s var(--ease); }
  .card:hover .ph > img { transform: scale(1.05); }
  .placeholder { height: 100%; display: grid; place-items: center; background: var(--ink); }
  .placeholder img { width: 70%; height: 70%; object-fit: contain; opacity: 0.28; }
  .body { display: flex; flex-direction: column; gap: 10px; padding: 20px; flex: 1; }
  .cat { font-weight: 700; font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--yellow); }
  h3 { font-family: var(--font-title); font-weight: 700; font-size: 26px; line-height: 1.08; text-transform: uppercase; }
  .body p { color: var(--gray); font-size: 15px; line-height: 1.4; flex: 1; }
  .body .btn { font-size: 17px; padding: 14px 16px; }
  .empty { padding: 64px var(--pad); color: var(--gray); }
  .empty button { color: var(--yellow); background: none; border: 0; text-decoration: underline; cursor: pointer; }
  @media (max-width: 1200px) { .grid { grid-template-columns: repeat(3, 1fr); } }
  @media (max-width: 900px) {
    .grid { grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .filters { flex-direction: column; align-items: stretch; top: var(--header-h); }
    .search input { width: 100%; }
  }
  @media (max-width: 520px) { .grid { grid-template-columns: 1fr; } }
</style>
