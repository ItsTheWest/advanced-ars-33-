<script lang="ts">
  let { wa, services }: { wa: string; services: string[] } = $props();
  let nombre = $state('');
  let vehiculo = $state('');
  let servicio = $state('');
  let mensaje = $state('');
  let tried = $state(false);
  let copied = $state(false);

  const invalid = $derived(nombre.trim().length < 2);

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    tried = true;
    if (invalid) return;
    const text = [
      'Hola Advanced Cars, quiero una cotización.',
      `Nombre: ${nombre.trim()}`,
      vehiculo.trim() && `Vehículo: ${vehiculo.trim()}`,
      servicio && `Servicio: ${servicio}`,
      mensaje.trim() && `Mensaje: ${mensaje.trim()}`,
    ].filter(Boolean).join('\n');
    // El enlace de WhatsApp es corto y no admite texto: lo copiamos para pegarlo en el chat.
    try { await navigator.clipboard.writeText(text); copied = true; } catch { copied = false; }
    window.open(wa, '_blank', 'noopener');
  }
</script>

<form onsubmit={submit} novalidate>
  <p class="k">Cuéntanos tu caso</p>
  <label>
    <span>Nombre</span>
    <input name="nombre" autocomplete="name" placeholder="Tu nombre" bind:value={nombre} aria-invalid={tried && invalid} />
    {#if tried && invalid}<em>Escribe tu nombre.</em>{/if}
  </label>
  <label>
    <span>Vehículo</span>
    <input name="vehiculo" placeholder="Marca, modelo y año" bind:value={vehiculo} />
  </label>
  <fieldset>
    <legend>Servicio</legend>
    <div class="opts">
      {#each services as s}
        <label class="opt" class:on={servicio === s}>
          <input type="radio" name="servicio" value={s} bind:group={servicio} />{s}
        </label>
      {/each}
    </div>
  </fieldset>
  <label>
    <span>Mensaje</span>
    <textarea name="mensaje" rows="3" placeholder="Cuéntanos qué necesitas" bind:value={mensaje}></textarea>
  </label>
  <button class="btn btn-primary" type="submit">Enviar por WhatsApp</button>
  {#if copied}<p class="note" role="status">Mensaje copiado: pégalo en el chat de WhatsApp.</p>{/if}
</form>

<style>
  form { display: flex; flex-direction: column; gap: 28px; }
  .k { font-family: var(--font-title); font-weight: 900; font-style: italic; font-size: clamp(32px, 4vw, 48px); line-height: 1; text-transform: uppercase; }
  label > span, legend { display: block; margin-bottom: 6px; font-family: var(--font-title); font-weight: 700; font-size: 15px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gray); padding: 0; }
  input:not([type='radio']), textarea { width: 100%; padding: 10px 0 12px; background: none; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; font-size: 20px; outline: 0; resize: vertical; transition: border-color 0.3s; }
  input:not([type='radio']):focus, textarea:focus { border-color: var(--red); }
  input[aria-invalid='true'] { border-color: var(--red); }
  em { display: block; margin-top: 6px; font-style: normal; font-size: 14px; color: var(--red-hi); }
  fieldset { border: 0; padding: 0; margin: 0; min-width: 0; }
  .opts { display: flex; flex-wrap: wrap; gap: 10px; }
  .opt { position: relative; padding: 10px 18px; border: 1.5px solid var(--line); cursor: pointer; font-weight: 600; font-size: 15px; letter-spacing: 0.04em; text-transform: uppercase; transition: background 0.3s, border-color 0.3s; }
  .opt input { position: absolute; opacity: 0; pointer-events: none; }
  .opt:hover { border-color: var(--white); }
  .opt.on { background: var(--red); border-color: var(--red); }
  .opt:focus-within { outline: 3px solid var(--red); outline-offset: 3px; }
  .note { color: var(--gray); font-size: 15px; }
</style>
