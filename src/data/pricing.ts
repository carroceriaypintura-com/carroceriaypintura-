// ÚNICA fuente de precios del sitio (aprobados por Diego, 2026-12-13).
// Paquetes, lista de servicios, asistente de ayuda y cotizador leen de aquí:
// para cambiar un precio se edita solo este archivo.
// Paquetes y precios aprobados por Diego (2026-12-13). Vista previa:
// no publicar sin su aprobación viendo esta sección.
export const PACKAGES = [
  {
    label: 'Paquete 1',
    labelEn: 'Package 1',
    name: 'Interior completo',
    nameEn: 'Full interior',
    price: 1500,
    items: [
      'Lavado de alfombra y asientos',
      'Detallado interior',
      'Limpieza de plásticos y vidrios',
    ],
    itemsEn: ['Carpet and seat wash', 'Interior detailing', 'Plastic and glass cleaning'],
  },
  {
    label: 'Paquete 2',
    labelEn: 'Package 2',
    name: 'Pulido y faros',
    nameEn: 'Polish and headlights',
    price: 1800,
    items: ['Pulido espejo', 'Restauración de faros', 'Brillo en llantas y plásticos'],
    itemsEn: ['Mirror polish', 'Headlight restoration', 'Tire and plastic shine'],
  },
  {
    label: 'Paquete 3',
    labelEn: 'Package 3',
    name: 'Lavado, pulida y cerámica',
    nameEn: 'Wash, polish and ceramic',
    price: 2500,
    items: [
      'Lavado de alfombra y asientos',
      'Pulida',
      'Cerámica',
      'Brillo en llantas y plásticos',
    ],
    itemsEn: ['Carpet and seat wash', 'Polish', 'Ceramic', 'Tire and plastic shine'],
  },
  {
    label: 'Paquete 4',
    labelEn: 'Package 4',
    name: 'Corrección y detallado',
    nameEn: 'Paint correction and detailing',
    price: 3000,
    items: [
      'Corrección de pintura',
      'Cerámica',
      'Detallado interior completo',
      'Pulida de faros',
    ],
    itemsEn: ['Paint correction', 'Ceramic', 'Full interior detailing', 'Headlight polish'],
  },
  {
    label: 'Paquete 5',
    labelEn: 'Package 5',
    name: 'Motor y chasis',
    nameEn: 'Engine and chassis',
    price: 4000,
    items: ['Lavado de motor', 'Lavado de chasis', 'Brillo en plásticos del motor'],
    itemsEn: ['Engine wash', 'Chassis wash', 'Engine plastic shine'],
  },
  {
    label: 'Paquete 6',
    labelEn: 'Package 6',
    name: 'Cerámico',
    nameEn: 'Ceramic',
    price: 4500,
    items: [
      'Corrección de pintura',
      'Recubrimiento cerámico',
      'Detallado interior',
      'Pulida de faros',
    ],
    itemsEn: ['Paint correction', 'Ceramic coating', 'Interior detailing', 'Headlight polish'],
  },
];

// Precios de servicios dictados por Diego (2026-12-13).
export const SERVICE_PRICES: {
  id: string;
  name: string;
  nameEn: string;
  price?: number;
  note?: string;
  noteEn?: string;
  priceMax?: number;
}[] = [
  { id: 'faros', name: 'Restauración de faros', nameEn: 'Headlight restoration', price: 500 },
  {
    id: 'pulido', name: 'Pulido profesional',
    nameEn: 'Professional polish',
    note: 'Incluye eliminación de rayones con la pulida.',
    noteEn: 'Scratch removal included with the polish.',
    price: 1700,
    priceMax: 2500,
  },
  {
    id: 'ceramico', name: 'Recubrimiento cerámico',
    nameEn: 'Ceramic coating',
    price: 800,
    priceMax: 1500,
  },
  {
    id: 'texturizado', name: 'Recubrimiento texturizado para caja de pickup',
    nameEn: 'Textured pickup bed coating',
    price: 3500,
  },
  {
    id: 'interior', name: 'Detallado interior',
    nameEn: 'Interior detailing',
    price: 1500,
    priceMax: 2000,
  },
  { id: 'motor', name: 'Limpieza de motor', nameEn: 'Engine cleaning', price: 800 },
  {
    id: 'cotizacion-escrito', name: 'Cotización por escrito para choque o comprobante',
    nameEn: 'Written quote for a crash or proof of damage',
    note: 'Si realizas la reparación con nosotros, ese monto se te descuenta del total.',
    noteEn: 'If you have the repair done with us, that amount is deducted from the total.',
    price: 500,
  },
];

export const formatMXN = (n: number) => `$${n.toLocaleString('es-MX')}`;

export const servicePrice = (id: string) => {
  const svc = SERVICE_PRICES.find((s) => s.id === id);
  if (!svc || svc.price == null) throw new Error(`Precio no encontrado: ${id}`);
  return { min: svc.price, max: svc.priceMax ?? svc.price };
};

export const packagePrice = (label: string) => {
  const pkg = PACKAGES.find((p) => p.label === label);
  if (!pkg) throw new Error(`Paquete no encontrado: ${label}`);
  return pkg.price;
};

// Rangos del cotizador. Pulido, cerámico y faros salen de SERVICE_PRICES
// (misma lista aprobada); los de carrocería/pintura son rangos orientativos
// propios del cotizador y viven solo aquí.
const quoteRange = (id: string) => {
  const { min, max } = servicePrice(id);
  return { minMxn: min, maxMxn: max };
};

export const QUOTE_SERVICES = [
  { id: 'facia', nameEs: 'Fascia / Defensa', nameEn: 'Bumper Repair & Paint', minMxn: 1800, maxMxn: 2600, badge: 'Popular' },
  { id: 'salpicadera', nameEs: 'Salpicadera / Puerta', nameEn: 'Fender / Door Repair', minMxn: 1700, maxMxn: 2400 },
  { id: 'cofre', nameEs: 'Cofre / Cajuela', nameEn: 'Hood / Trunk Panel', minMxn: 2200, maxMxn: 3200 },
  { id: 'pulido', nameEs: 'Pulido Espejo Genesis', nameEn: 'Mirror Polish Detailing', ...quoteRange('pulido'), badge: 'Genesis' },
  { id: 'ceramico', nameEs: 'Recubrimiento Cerámico 9H', nameEn: '9H Ceramic Coating', ...quoteRange('ceramico') },
  { id: 'faros', nameEs: 'Restauración de Faros (Par)', nameEn: 'Headlight Restoration', ...quoteRange('faros') },
  { id: 'general', nameEs: 'Pintura General', nameEn: 'Complete Repaint', minMxn: 16000, maxMxn: 26000 },
  { id: 'chasis', nameEs: 'Hojalatería de Colisión', nameEn: 'Collision Bodywork', minMxn: 3000, maxMxn: 6500 },
];
