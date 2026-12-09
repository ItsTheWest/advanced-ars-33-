<script lang="ts">
  let { whatsapp, services }: { whatsapp: string; services: string[] } = $props();
  let nombre = $state('');
  let tel = $state('');
  let vehiculo = $state('');
  let servicio = $state('');
  let mensaje = $state('');
  let tried = $state(false);

  const invalidName = $derived(nombre.trim().length < 2);
  const invalidTel = $derived(tel.replace(/\D/g, '').length < 7);

  function submit(e: SubmitEvent) {
    e.preventDefault();
    tried = true;
    if (invalidName || invalidTel) return;
    const text = [
      'Hola Advanced Cars 33, quiero una cotización.',
      `Nombre: ${nombre.trim()}`,
      `WhatsApp: ${tel.trim()}`,
      vehiculo.trim() && `Vehículo: ${vehiculo.trim()}`,
      servicio && `Interés: ${servicio}`,
      mensaje.trim() && `Mensaje: ${mensaje.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
</script>

<form onsubmit={submit} novalidate>
  <h2 class="display">Pide tu cotización</h2>
  <div class="row">
    <label>
      <span>Nombre</span>
      <input name="nombre" autocomplete="name" placeholder="Tu nombre" bind:value={nombre} aria-invalid={tried && invalidName} aria-describedby="e-nombre" />
      {#if tried && invalidName}<em id="e-nombre">Escribe tu nombre.</em>{/if}
    </label>
    <label>
      <span>WhatsApp</span>
      <input name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="0412-0000000" bind:value={tel} aria-invalid={tried && invalidTel} aria-describedby="e-tel" />
      {#if tried && invalidTel}<em id="e-tel">Escribe un número válido.</em>{/if}
    </label>
  </div>
  <div class="row">
    <label>
      <span>Vehículo</span>
      <input name="vehiculo" placeholder="Marca, modelo y año" bind:value={vehiculo} />
    </label>
    <label>
      <span>Servicio de interés</span>
      <select name="servicio" bind:value={servicio}>
        <option value="">Selecciona una opción</option>
        {#each services as s}<option value={s}>{s}</option>{/each}
      </select>
    </label>
  </div>
  <label>
    <span>Mensaje</span>
    <textarea name="mensaje" rows="4" placeholder="Cuéntanos qué accesorios o servicios necesitas…" bind:value={mensaje}></textarea>
  </label>
  <button class="btn btn-primary btn-block" type="submit">
    Enviar por WhatsApp <i class="arr" aria-hidden="true"></i>
  </button>
  <p class="note">Al enviar se abre WhatsApp con tu mensaje listo para el asesor.</p>
</form>

<style>
  form { display: flex; flex-direction: column; gap: 22px; background: var(--cream); color: var(--black); padding: clamp(24px, 4vw, 44px); border-radius: var(--radius); }
  h2 { font-size: clamp(34px, 4vw, 48px); line-height: 1; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  label { display: flex; flex-direction: column; gap: 8px; }
  span { font-weight: 600; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; }
  input, select, textarea {
    width: 100%;
    min-height: 56px;
    padding: 14px 18px;
    background: var(--white);
    border: 2px solid var(--cream-dark);
    border-radius: 6px;
    font-size: 17px;
    color: var(--black);
  }
  textarea { resize: vertical; min-height: 130px; }
  input::placeholder, textarea::placeholder { color: var(--gray); }
  input:focus, select:focus, textarea:focus { outline: none; border-color: var(--black); }
  [aria-invalid='true'] { border-color: #c62828; }
  em { font-style: normal; color: #c62828; font-size: 14px; }
  .note { font-size: 13px; color: #6b6b6b; }
  @media (max-width: 640px) { .row { grid-template-columns: 1fr; } }
</style>
