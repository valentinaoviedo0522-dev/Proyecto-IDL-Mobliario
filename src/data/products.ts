import { Product, ProductFinish } from '../types';

export const AVAILABLE_FINISHES: ProductFinish[] = [
  {
    id: 'blanco-clinico',
    name: 'Blanco Clínico & Acero',
    colorHex: '#f8fafc',
    accentHex: '#94a3b8',
    materialLabel: 'Termolaminado Antibacterial + Acero Inox',
    description: 'Acabado aséptico de grado farmacéutico con sellado hermético contra humedad y bacterias.'
  },
  {
    id: 'negro-grafito',
    name: 'Negro Grafito & Roble',
    colorHex: '#1e293b',
    accentHex: '#b45309',
    materialLabel: 'Pintura Electrostática Mate + Roble Natural',
    description: 'Estilo contemporáneo industrial con veta de madera cálida para ópticas y tiendas boutique.'
  },
  {
    id: 'roble-nordico',
    name: 'Roble Escandinavo & Blanco',
    colorHex: '#d4b996',
    accentHex: '#ffffff',
    materialLabel: 'Melamina Estructurada 18mm + Perfiles Blancos',
    description: 'Sensación de calidez y amplitud visual recomendada para zonas de atención y belleza.'
  },
  {
    id: 'titanio-antracita',
    name: 'Titanio Antracita & Cristal',
    colorHex: '#334155',
    accentHex: '#38bdf8',
    materialLabel: 'Aluminio Anodizado + Cristal Templado 8mm',
    description: 'Máxima resistencia y elegancia de alta gama con perfilería ultra-delgada iluminada.'
  }
];

export const PRODUCTS_CATALOG: Product[] = [
  {
    id: 'idl-gondola-farmacia-01',
    sku: 'IDL-GON-FARM-01',
    name: 'Góndola Central Farmacéutica con Luz LED',
    tagline: 'Exhibición doble faz de alta rotación con iluminación cenital integrada',
    sector: 'droguerias',
    categoryName: 'Góndolas & Estanterías',
    priceCop: 2450000,
    originalPriceCop: 2790000,
    dimensions: {
      widthMm: 1200,
      heightMm: 1650,
      depthMm: 850
    },
    leadTimeDays: 7,
    modelType: 'gondola',
    inStock: true,
    isPopular: true,
    description: 'Góndola central de doble cara diseñada bajo estándares de ergonomía farmacéutica. Permite graduación de bandejas cada 50mm, con cenefa publicitaria retroiluminada LED para categorías de medicamentos (OTC, Cuidado Personal, Bebés). Estructura en chapa de acero doblada en frío y recubrimiento electrostático horneado a 200°C.',
    specs: [
      { label: 'Estructura', value: 'Lámina de acero calibre 16 y 18' },
      { label: 'Capacidad de carga', value: '75 kg uniformes por bandeja' },
      { label: 'Bandejas', value: '8 bandejas graduables (4 por cara)' },
      { label: 'Iluminación', value: 'Canaleta LED 4000K Neutro 12V con difusor opal' },
      { label: 'Portaprecios', value: 'Acrílico cristal de cambio rápido incluido' },
      { label: 'Acabado', value: 'Pintura electrostática micro-pulverizada' }
    ],
    features: [
      'Bandejas con inclinación regulable (0°, 15° y 30°)',
      'Cenefa superior con acrílico difusor para señalética de marca',
      'Pintura antibacterial certificada para salud',
      'Niveladores de piso ajustables de alta resistencia'
    ],
    finishes: AVAILABLE_FINISHES,
    defaultFinishId: 'blanco-clinico'
  },
  {
    id: 'idl-mostrador-dispensador-02',
    sku: 'IDL-MOS-DISP-02',
    name: 'Mostrador Ergonómico de Dispensación con Vitrina',
    tagline: 'Atención personalizada, vitrina frontal de seguridad y pasamanos antibacteriano',
    sector: 'droguerias',
    categoryName: 'Mostradores & Recepciones',
    priceCop: 3180000,
    originalPriceCop: 3500000,
    dimensions: {
      widthMm: 1500,
      heightMm: 1050,
      depthMm: 650
    },
    leadTimeDays: 9,
    modelType: 'mostrador',
    inStock: true,
    isPopular: true,
    isNew: true,
    description: 'Módulo de atención al usuario ideal para droguerías y farmacias hospitalarias. Cuenta con vitrina superior frontal de cristal templado para exhibir productos de impulso de alto valor, repisa de servicio superior, pasacables para computador/datáfono y cajón con chapa de seguridad para recaudación.',
    specs: [
      { label: 'Superficie', value: 'Termoformado antibacterial anti-manchas' },
      { label: 'Cristal', value: 'Templado de 6mm con cantos pulidos' },
      { label: 'Almacenamiento', value: '2 cajones con rieles telescópicos pesados + repisa' },
      { label: 'Seguridad', value: 'Cerradura de cilindro con llave maestra' },
      { label: 'Paso tecnológico', value: 'Ojillo pasacables integrado en cubierta' },
      { label: 'Zócalo', value: 'Acero inoxidable anti-impactos de calzado' }
    ],
    features: [
      'Ergonomía certificada para jornadas continuas de pie/sentado',
      'Frente con vitrina iluminada para promociones OTC',
      'Espacio interior para CPU, estabilizador e impresora térmica',
      'Diseñado para fácil limpieza y desinfección química'
    ],
    finishes: AVAILABLE_FINISHES,
    defaultFinishId: 'blanco-clinico'
  },
  {
    id: 'idl-gavetero-farmacia-03',
    sku: 'IDL-GAV-FARM-03',
    name: 'Gavetero Dispensador de Medicamentos 24 Bahías',
    tagline: 'Organización de alta densidad para medicamentos con separadores regulables',
    sector: 'droguerias',
    categoryName: 'Gaveteros & Dispensadores',
    priceCop: 4890000,
    originalPriceCop: 5400000,
    dimensions: {
      widthMm: 1000,
      heightMm: 2000,
      depthMm: 600
    },
    leadTimeDays: 12,
    modelType: 'gavetero',
    inStock: true,
    description: 'Torre dispensadora vertical con 24 gavetas de extracción total y fondo transparente. Permite clasificar por principio activo o laboratorio, reduciendo los tiempos de dispensación y errores hasta en un 40%. Equipado con guías de rodamiento suizo de cierre suave amortiguado.',
    specs: [
      { label: 'Gavetas', value: '24 cajones modulares de alta extracción' },
      { label: 'Rieles', value: 'Telescópicos industriales con soft-close' },
      { label: 'Divisores', value: 'Set de 96 separadores acrílicos ajustables' },
      { label: 'Tarjetero', value: 'Porta-etiqueta frontal en aluminio anodizado' },
      { label: 'Estructura interna', value: 'Columna reforzada antivuelco fijable a muro' }
    ],
    features: [
      'Ahorra hasta 60% de espacio en trastienda o detrás de mostrador',
      'Extracción suave y silenciosa sin esfuerzo',
      'Identificación cromática por tipo de medicamento',
      'Capacidad de 18 kg por cajón'
    ],
    finishes: AVAILABLE_FINISHES,
    defaultFinishId: 'titanio-antracita'
  },
  {
    id: 'idl-optica-panel-04',
    sku: 'IDL-OPT-PANEL-04',
    name: 'Panel Expositor Óptico Retroiluminado LED',
    tagline: 'Capacidad para 72 monturas con varillas de seguridad magnéticas',
    sector: 'opticas',
    categoryName: 'Exhibidores Ópticos',
    priceCop: 2890000,
    originalPriceCop: 3200000,
    dimensions: {
      widthMm: 1200,
      heightMm: 1900,
      depthMm: 220
    },
    leadTimeDays: 8,
    modelType: 'optica-panel',
    inStock: true,
    isPopular: true,
    description: 'Mural especializado para ópticas de alto standing. Su panel posterior cuenta con retroiluminación perimetral difusa que realza las monturas de acetato y metal sin generar reflejos molestos. Incluye soportes ergonómicos para gafas y espejo biselado central para prueba del paciente.',
    specs: [
      { label: 'Capacidad', value: '72 monturas ópticas / gafas de sol' },
      { label: 'Soportes', value: 'Policarbonato anti-rayaduras con seguro' },
      { label: 'Iluminación', value: 'Panel backlight LED regulable 3500K - 4500K' },
      { label: 'Espejo', value: 'Cristal flotado de 4mm con bisel perimetral' },
      { label: 'Instalación', value: 'Sistema de anclaje flotante oculto French Cleat' }
    ],
    features: [
      'Iluminación uniforme sin puntos oscuros ni sombras duras',
      'Espejo central ergonómico de cuerpo medio para prueba rápida',
      'Disponible con llave de bloqueo centralizada para todas las varillas',
      'Diseño ultra-slim para no saturar los pasillos de la óptica'
    ],
    finishes: AVAILABLE_FINISHES,
    defaultFinishId: 'negro-grafito'
  },
  {
    id: 'idl-checkout-minimercado-05',
    sku: 'IDL-CHK-MINI-05',
    name: 'Módulo Checkout Tecnológico Punto de Pago',
    tagline: 'Estación de cobro con soportes para datáfono, báscula y pantalla cliente',
    sector: 'minimercados',
    categoryName: 'Puntos de Pago & Cajas',
    priceCop: 3750000,
    originalPriceCop: 4100000,
    dimensions: {
      widthMm: 1800,
      heightMm: 950,
      depthMm: 900
    },
    leadTimeDays: 10,
    modelType: 'checkout',
    inStock: true,
    isNew: true,
    description: 'Punto de cobro de alta velocidad diseñado para minimercados modernos, droguerías 24h y tiendas de conveniencia. Integra canaleta para empaque de bolsas, soporte giratorio para datáfono, orificio para escáner omnidireccional y cajón de dinero con interfaz RJ11.',
    specs: [
      { label: 'Tolva / Cubierta', value: 'Acero inoxidable satinado AISI 304' },
      { label: 'Soporte POS', value: 'Brazo articulado VESA para monitor y datáfono' },
      { label: 'Canaleta de embolse', value: 'Doble compartimento con tope frontal' },
      { label: 'Protección', value: 'Bumper perimetral en PVC de alta densidad contra carritos' },
      { label: 'Cableado', value: 'Ductería interna con regleta eléctrica protegida' }
    ],
    features: [
      'Chapa inoxidable resistente a salpicaduras y desinfectantes',
      'Canal de descarga rápida para evitar congestión en filas',
      'Compartimento cerrado para respaldo de batería (UPS)',
      'Diseño modular reversible (derecho o izquierdo)'
    ],
    finishes: AVAILABLE_FINISHES,
    defaultFinishId: 'negro-grafito'
  },
  {
    id: 'idl-vitrina-seguridad-06',
    sku: 'IDL-VIT-SEG-06',
    name: 'Vitrina Modular de Seguridad con Foco Micro-Spot',
    tagline: 'Protección de medicamentos controlados y productos dermocosméticos',
    sector: 'droguerias',
    categoryName: 'Vitrinas de Exhibición',
    priceCop: 2650000,
    originalPriceCop: 2950000,
    dimensions: {
      widthMm: 900,
      heightMm: 1950,
      depthMm: 450
    },
    leadTimeDays: 7,
    modelType: 'vitrina',
    inStock: true,
    description: 'Vitrina de columna vertical con puertas corredizas en cristal de seguridad templado y cerradura tipo sierra de alta precisión. Incorpora focos micro-spot orientables en cada nivel para destacar productos de dermocosmética o perfumería fina.',
    specs: [
      { label: 'Puertas', value: 'Cristal templado de 8mm corredizo sobre rodamientos' },
      { label: 'Repisas', value: '4 entrepaños de cristal flotado de 10mm regulables' },
      { label: 'Iluminación', value: '4 micro-spots LED cálido/neutro orientables 360°' },
      { label: 'Base y techo', value: 'Madera de alta densidad con canto rígido de 2mm' },
      { label: 'Cerradura', value: 'Chapa con cilindro computarizado' }
    ],
    features: [
      'Sellado antipolvo perimetral con felpa de polipropileno',
      'Regulación milimétrica de altura de entrepaños',
      'Excelente visibilidad a 4 lados',
      'Base inferior con compartimento ciego para stock de reserva'
    ],
    finishes: AVAILABLE_FINISHES,
    defaultFinishId: 'blanco-clinico'
  }
];

export const COLOMBIAN_CITIES = [
  { name: 'Bogotá D.C. (Sede Principal)', shippingCost: 0, estimatedDays: '2 - 3 días' },
  { name: 'Medellín / Valle de Aburrá', shippingCost: 180000, estimatedDays: '3 - 5 días' },
  { name: 'Cali / Valle del Cauca', shippingCost: 210000, estimatedDays: '4 - 6 días' },
  { name: 'Barranquilla / Costa Caribe', shippingCost: 260000, estimatedDays: '5 - 7 días' },
  { name: 'Bucaramanga / Santanderes', shippingCost: 190000, estimatedDays: '3 - 5 días' },
  { name: 'Pereira / Manizales / Armenia (Eje Cafetero)', shippingCost: 195000, estimatedDays: '3 - 5 días' },
  { name: 'Cartagena de Indias', shippingCost: 270000, estimatedDays: '5 - 7 días' },
  { name: 'Otras ciudades de Colombia', shippingCost: 310000, estimatedDays: '6 - 9 días' }
];

export const PSE_BANKS = [
  'Bancolombia',
  'Davivienda',
  'Banco de Bogotá',
  'Nequi',
  'Daviplata',
  'BBVA Colombia',
  'Banco de Occidente',
  'Scotiabank Colpatria',
  'Banco Popular',
  'Banco AV Villas',
  'Banco Itaú',
  'Lulo Bank',
  'Nu Colombia',
  'RappiPay / Davivienda',
  'Dale! (Grupo Aval)'
];
