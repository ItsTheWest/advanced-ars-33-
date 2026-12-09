// Catálogo de servicios y películas. Las fotos vienen del diseño de Figma;
// reemplazar/añadir más cuando el taller entregue su material.
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const categories = ['Latonería', 'Pintura', 'PPF', 'Mecánica ligera'];

export const products: Product[] = [
  { id: 'ppf-completo', name: 'PPF carrocería completa', category: 'PPF', description: 'Película de protección en todo el vehículo contra rayones, piedras y desgaste.', details: ['Instalación por especialistas', 'Acabado limpio y brillante'], image: '/img/ppf-capot.png', imageAlt: 'Técnico instalando película PPF en el capó' },
  { id: 'ppf-frontal', name: 'PPF frontal', category: 'PPF', description: 'Capó, parachoques y espejos: la zona que más impactos recibe.', details: ['Capó · parachoques · espejos', 'Consulta opciones disponibles'], image: '/img/ppf.png', imageAlt: 'Manos desprendiendo película PPF' },
  { id: 'ppf-detalles', name: 'PPF por zonas', category: 'PPF', description: 'Protege solo lo que necesitas: umbrales, manijas, spoilers o piezas específicas.', details: ['A la medida del vehículo', 'Cotización por zona'], image: '/img/ppf.png', imageAlt: 'Película PPF transparente' },
  { id: 'pintura-completa', name: 'Pintura completa', category: 'Pintura', description: 'Igualación de color, cabina de pintura y acabado de brillo espejo.', details: ['Acabado de cabina', 'Igualación de color'], image: '/img/cabina.png', imageAlt: 'Carrocería roja dentro de la cabina de pintura' },
  { id: 'pintura-parcial', name: 'Pintura por piezas', category: 'Pintura', description: 'Repintado de puertas, capó, guardafangos o parachoques con color igualado.', details: ['Retoques y piezas sueltas', 'Brillo espejo'], image: '/img/about.png', imageAlt: 'Pistola de pintura aplicando color' },
  { id: 'latoneria-estructural', name: 'Latonería estructural', category: 'Latonería', description: 'Reparación de golpes, abolladuras y alineación de carrocería.', details: ['Diagnóstico de daños', 'Forma original de fábrica'], image: '/img/cabina.png', imageAlt: 'Carrocería en proceso de reparación' },
  { id: 'latoneria-estetica', name: 'Latonería estética', category: 'Latonería', description: 'Corrección de abolladuras y detalles previos a la pintura.', details: ['Preparación de superficie', 'Listo para pintar'], image: '/img/about.png', imageAlt: 'Preparación de superficie para pintura' },
  { id: 'mecanica-ligera', name: 'Mecánica ligera', category: 'Mecánica ligera', description: 'Mantenimiento y ajustes rápidos para dejar tu vehículo listo para la vía.', details: ['Mantenimiento básico', 'Ajustes y revisión'], image: '/img/hero.png', imageAlt: 'Vehículo en el taller' },
];
