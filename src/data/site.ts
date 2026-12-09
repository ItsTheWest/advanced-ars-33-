// Datos reales tomados del diseño de Figma "Advanced Cars - Landing".
export const site = {
  name: 'Advanced Cars',
  tagline: 'Latonería · Pintura · PPF',
  rif: 'J-29368921-0',
  whatsappUrl: 'https://walink.co/6dc6ee',
  instagram: '@advanced.cars',
  instagramUrl: 'https://www.instagram.com/advanced.cars/',
  addressShort: 'Av. Las Palmas, Boleita · Caracas',
  addressLong: 'Av. Las Palmas, Boleita, Caracas, Venezuela',
  mapsQuery: 'Av. Las Palmas, Boleita, Caracas, Venezuela',
  hours: [
    ['Lunes a viernes', '8:00 – 17:00'],
    ['Sábado', '8:00 – 12:00'],
  ],
};

// El enlace de WhatsApp es un enlace corto (walink) sin texto prellenado.
export function waLink(_text?: string) {
  return site.whatsappUrl;
}

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/#servicios', label: 'Servicios' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/#proceso', label: 'Proceso' },
  { href: '/#preguntas', label: 'Preguntas' },
  { href: '/contacto', label: 'Contacto' },
];
