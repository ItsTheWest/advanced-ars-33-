<script lang="ts">
  import type { Product } from '../data/products';
  let { products, categories, wa }: { products: Product[]; categories: string[]; wa: string } = $props();

  let active = $state('Todo');
  const tabs = $derived(['Todo', ...categories]);
  const count = (c: string) => (c === 'Todo' ? products.length : products.filter((p) => p.category === c).length);
  const list = $derived(products.filter((p) => active === 'Todo' || p.category === active));
</script>

<div class="cat">
  <nav class="tabs" aria-label="Categorías">
    {#each tabs as t}
      <button class:on={active === t} aria-pressed={active === t} onclick={() => (active = t)}>
        <span>{t}</span><sup>{count(t)}</sup>
      </button>
    {/each}
  </nav>

  <ol class="rows" aria-live="polite">
    {#each list as p, i (p.id)}
      <li>
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`Cotizar ${p.name}`}>
          <span class="idx">{String(i + 1).padStart(2, '0')}</span>
          <span class="pic"><img src={p.image} alt={p.imageAlt} loading="lazy" width="520" height="347" /></span>
          <span class="body">
            <em>{p.category}</em>
            <strong>{p.name}</strong>
            <span class="d">{p.description}</span>
            <span class="chips">{#each p.details as d}<i>{d}</i>{/each}</span>
          </span>
          <span class="go"><b>Cotizar</b><i aria-hidden="true">→</i></span>
        </a>
      </li>
    {/each}
  </ol>
</div>

<style>
  .cat { display: flex; flex-direction: column; }
  .tabs { position: sticky; top: 0; z-index: 20; display: flex; gap: 0; overflow-x: auto; background: var(--black); border-block: 1px solid var(--line); padding-inline: var(--pad); scrollbar-width: none; }
  .tabs::-webkit-scrollbar { display: none; }
  .tabs button { position: relative; display: flex; align-items: flex-start; gap: 6px; padding: 22px 28px; background: none; border: 0; cursor: pointer; white-space: nowrap; font-family: var(--font-title); font-weight: 800; font-style: italic; font-size: 22px; text-transform: uppercase; color: var(--gray); transition: color 0.3s; }
  .tabs button sup { font-style: normal; font-weight: 700; font-size: 13px; color: var(--red); }
  .tabs button::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 4px; background: var(--red); transform: scaleX(0); transition: transform 0.45s var(--ease); }
  .tabs button:hover { color: var(--white); }
  .tabs button.on { color: var(--white); }
  .tabs button.on::after { transform: scaleX(1); }

  .rows { padding-inline: var(--pad); }
  .rows li { border-bottom: 1px solid var(--line); animation: in 0.6s var(--ease) both; }
  .rows a { position: relative; display: grid; grid-template-columns: 72px 260px minmax(0, 1fr) auto; gap: 32px; align-items: center; padding: 32px 0; transition: padding 0.45s var(--ease); isolation: isolate; }
  .rows a::before { content: ''; position: absolute; inset: 0 calc(var(--pad) * -1); z-index: -1; background: var(--red); transform: scaleY(0); transform-origin: bottom; transition: transform 0.5s var(--ease); }
  .rows a:hover::before, .rows a:focus-visible::before { transform: scaleY(1); }
  .idx { font-family: var(--font-title); font-weight: 900; font-style: italic; font-size: 48px; line-height: 1; color: var(--red); transition: color 0.3s; }
  .pic { display: block; aspect-ratio: 3 / 2; overflow: hidden; }
  .pic img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.9s var(--ease); }
  .rows a:hover .pic img { transform: scale(1.08); }
  .body { display: flex; flex-direction: column; gap: 8px; }
  .body em { font-style: normal; font-family: var(--font-title); font-weight: 700; font-size: 16px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--red); transition: color 0.3s; }
  .body strong { font-family: var(--font-title); font-weight: 900; font-style: italic; font-size: clamp(30px, 3.6vw, 48px); line-height: 0.98; text-transform: uppercase; }
  .d { color: var(--gray); max-width: 54ch; transition: color 0.3s; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
  .chips i { font-style: normal; padding: 5px 12px; border: 1px solid var(--line); font-size: 13px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; transition: border-color 0.3s; }
  .go { display: inline-flex; align-items: center; gap: 12px; font-family: var(--font-title); font-weight: 800; font-style: italic; font-size: 22px; text-transform: uppercase; }
  .go i { font-style: normal; display: grid; place-items: center; width: 52px; height: 52px; border: 2px solid var(--white); transition: transform 0.4s var(--ease), background 0.3s, color 0.3s; }
  .rows a:hover .go i { transform: translateX(6px); background: var(--white); color: var(--red); }
  .rows a:hover .idx, .rows a:hover .body em, .rows a:hover .d { color: var(--white); }
  .rows a:hover .chips i { border-color: rgba(255, 255, 255, 0.6); }
  @keyframes in { from { opacity: 0; transform: translateY(20px); } }

  @media (max-width: 1000px) {
    .rows a { grid-template-columns: 48px 200px minmax(0, 1fr); }
    .go { display: none; }
  }
  @media (max-width: 680px) {
    .tabs button { padding: 18px 18px; font-size: 19px; }
    .rows a { grid-template-columns: 1fr; gap: 16px; padding: 28px 0; }
    .idx { font-size: 36px; }
    .pic { aspect-ratio: 16 / 10; }
    .go { display: inline-flex; }
  }
</style>
