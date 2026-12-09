// Datos de contacto: reemplazar los valores marcados "por confirmar" con los reales.
export const site = {
  name: 'Advanced Cars 33',
  legal: 'Auto Studio',
  phone: '0000-0000000', // por confirmar
  phoneHref: 'tel:+580000000000',
  whatsapp: '0000-0000000', // por confirmar
  whatsappNumber: '580000000000',
  instagram: '@advancedcars33', // por confirmar
  instagramUrl: 'https://www.instagram.com/advancedcars33/',
  addressShort: 'Caracas, Venezuela · Dirección por confirmar',
  addressLong: 'Caracas, Venezuela. Dirección por confirmar.',
  mapsQuery: 'Caracas, Venezuela',
};

export function waLink(text = 'Hola Advanced Cars 33, quiero cotizar un proyecto.') {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/contacto', label: 'Contacto' },
];
