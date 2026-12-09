<script lang="ts">
  let { items }: { items: { q: string; a: string }[] } = $props();
  let openIdx = $state(0);
</script>

<ul class="faq">
  {#each items as it, i}
    <li>
      <h3>
        <button aria-expanded={openIdx === i} aria-controls={`faq-${i}`} onclick={() => (openIdx = openIdx === i ? -1 : i)}>
          <span>{it.q}</span>
          <b aria-hidden="true" class:on={openIdx === i}>+</b>
        </button>
      </h3>
      <div id={`faq-${i}`} class="panel" class:open={openIdx === i} role="region">
        <div><p>{it.a}</p></div>
      </div>
    </li>
  {/each}
</ul>

<style>
  .faq { border-bottom: 1px solid var(--line); }
  li { border-top: 1px solid var(--line); }
  button { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 28px 0; background: none; border: 0; cursor: pointer; text-align: left; font-family: var(--font-title); font-weight: 800; font-style: italic; font-size: clamp(22px, 2.6vw, 28px); text-transform: uppercase; line-height: 1.1; transition: color 0.3s; }
  button:hover { color: var(--red); }
  b { font-family: var(--font-title); font-weight: 700; font-style: normal; font-size: 36px; line-height: 1; color: var(--red); transition: transform 0.4s var(--ease); }
  b.on { transform: rotate(45deg); }
  .panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.45s var(--ease); }
  .panel.open { grid-template-rows: 1fr; }
  .panel > div { overflow: hidden; }
  .panel p { padding: 0 0 28px; max-width: 60ch; color: var(--gray); font-size: 17px; line-height: 1.5; }
</style>
