// Fuente única del catálogo. Hoy es una lista local; luego se reemplaza por una
// consulta a la base de datos manteniendo este mismo tipo `Product`.
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string | null; // null = placeholder con logo
  imageAlt: string;
}

export const categories = ['Accesorios', 'Suspensión', 'Audio', 'Cauchos y rines', 'Protección'];

export const products: Product[] = [
  { id: 'kit-suspension', name: 'Kit de suspensión', category: 'Suspensión', description: 'Amortiguadores y resortes para mejorar control y confort. Consulta compatibilidad.', image: '/img/catalogo/suspension-ome.jpg', imageAlt: 'Amortiguadores con resortes' },
  { id: 'amortiguadores', name: 'Amortiguadores', category: 'Suspensión', description: 'Suspensión y dirección de reposición para tu vehículo.', image: '/img/catalogo/amortiguadores-moog.jpg', imageAlt: 'Amortiguador instalado' },
  { id: 'parachoques', name: 'Parachoques y protecciones', category: 'Accesorios', description: 'Protección frontal según modelo y año.', image: '/img/catalogo/parachoques-arb.jpg', imageAlt: 'Parachoques en camioneta' },
  { id: 'winch', name: 'Winch y recuperación', category: 'Accesorios', description: 'Winches y accesorios de recuperación.', image: '/img/catalogo/winch.jpg', imageAlt: 'Vehículo recuperándose con winch' },
  { id: 'tapa-bateas', name: 'Tapas de batea', category: 'Accesorios', description: 'Tapas para pickups, a la medida.', image: '/img/catalogo/tapa-coverlock.jpg', imageAlt: 'Pickup con tapa de batea' },
  { id: 'cauchos', name: 'Cauchos', category: 'Cauchos y rines', description: 'Cauchos para ciudad y todoterreno con montaje y balanceo.', image: '/img/catalogo/cauchos-todoterreno.jpg', imageAlt: 'Pila de cauchos' },
  { id: 'rines', name: 'Rines deportivos', category: 'Cauchos y rines', description: 'Rines de aleación en varias medidas y acabados.', image: '/img/catalogo/rines-offroad.jpg', imageAlt: 'Rin de aleación' },
  { id: 'subwoofer', name: 'Subwoofer y amplificador', category: 'Audio', description: 'Car audio con instalación a medida.', image: '/img/catalogo/subwoofer-amplificador.jpg', imageAlt: 'Caja con subwoofer y amplificador' },
  { id: 'parlantes', name: 'Parlantes componentes', category: 'Audio', description: 'Sonido claro para tu vehículo.', image: '/img/catalogo/parlantes.jpg', imageAlt: 'Parlantes componentes' },
  { id: 'ceramic-coating', name: 'Ceramic Coating', category: 'Protección', description: 'Protección cerámica: más brillo y limpieza fácil.', image: '/img/catalogo/ceramic-coating.jpg', imageAlt: 'Aplicación de ceramic coating' },
  { id: 'ppf', name: 'Película de protección (PPF)', category: 'Protección', description: 'Blindaje de pintura contra piedras y rayones.', image: null, imageAlt: 'Foto por confirmar' },
];
