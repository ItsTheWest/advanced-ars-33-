// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

// Sitio estático. Cuando el catálogo venga de una base de datos, añadir
// `@astrojs/vercel` y `output: 'server'` (o render bajo demanda por página).
export default defineConfig({
  site: 'https://advanced-cars-33.vercel.app',
  integrations: [svelte()],
});
