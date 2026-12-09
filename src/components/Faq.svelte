<script lang="ts">
  let { items }: { items: { q: string; a: string }[] } = $props();
  let openIdx = $state(0);
</script>

<ul class="faq">
  {#each items as it, i}
    <li>
      <h3>
        <button
          aria-expanded={openIdx === i}
          aria-controls={`faq-${i}`}
          onclick={() => (openIdx = openIdx === i ? -1 : i)}
        >
          <span>{it.q}</span>
          <b aria-hidden="true">{openIdx === i ? '−' : '+'}</b>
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
  button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 24px 0;
    background: none;
    border: 0;
    cursor: pointer;
    text-align: left;
    font-family: var(--font-title);
    font-weight: 700;
    font-size: clamp(22px, 2.4vw, 30px);
    text-transform: uppercase;
    line-height: 1.1;
  }
  button:hover span { color: var(--yellow); }
  b { font-size: 36px; color: var(--yellow); line-height: 1; flex: none; }
  .panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.3s var(--ease); }
  .panel.open { grid-template-rows: 1fr; }
  .panel > div { overflow: hidden; }
  p { padding-bottom: 24px; color: var(--cream-dark); font-size: 18px; line-height: 1.55; }
</style>
