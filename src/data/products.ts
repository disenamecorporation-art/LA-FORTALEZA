import { PRODUCT_IMAGES } from './images';

export interface ProductVariant {
  label: string;
  options: { name: string; priceDelta?: number }[];
}

export interface CompatibleModelEntry {
  model: string;
  yearFrom: number;
  yearTo: number;
}

export interface ProductReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  bikeModel?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortCompatibility: string;
  categorySlug: string;
  subcategory: string;
  brand: 'Suzuki Original' | 'NGK' | 'Yoshimura' | 'DID' | 'ECSTAR' | 'Brembo' | 'Yuasa';
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  sku: string;
  stock: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  isNew?: boolean;
  tags: string[];
  compatibleModels: string[];
  compatibilityMatrix: CompatibleModelEntry[];
  variants?: ProductVariant;
  images: string[];
  shortDescription: string;
  description: string;
  specs: { label: string; value: string }[];
  reviews: ProductReview[];
}

export const SUZUKI_MODELS = [
  'GSX-R600',
  'GSX-R750',
  'GSX-R1000',
  'GSX-750',
  'DR-Z400',
  'V-Strom 650',
  'Hayabusa',
  'GSX-S750',
  'Gixxer 250',
  'GN 125',
] as const;

export const PRODUCT_BRANDS = [
  'Suzuki Original',
  'NGK',
  'ECSTAR',
  'DID',
  'Yoshimura',
  'Brembo',
  'Yuasa',
] as const;

export const POPULAR_TAGS = [
  'Original OEM',
  'Alto Rendimiento',
  'Racing',
  'Oferta',
  'Larga Duración',
  'Sinterizado',
  'Iridium',
  'Sintético',
] as const;

export const PRODUCTS: Product[] = [
  // =======================================================
  // 4 FEATURED PRODUCTS (EXACT MATCH TO SCREENSHOT)
  // =======================================================
  {
    id: 'prod-1',
    slug: 'filtro-de-aire-suzuki',
    name: 'Filtro de Aire Suzuki',
    shortCompatibility: 'GSX-R600 / GSX-R750',
    categorySlug: 'filtros',
    subcategory: 'Filtros de Aire',
    brand: 'Suzuki Original',
    price: 24.99,
    originalPrice: 29.99,
    discountPercent: 15,
    sku: 'SZK-13780-14J00',
    stock: 18,
    rating: 4.9,
    reviewCount: 42,
    featured: true,
    tags: ['Original OEM', 'Alto Rendimiento', 'Oferta'],
    compatibleModels: ['GSX-R600', 'GSX-R750'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2011, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2011, yearTo: 2025 },
    ],
    variants: {
      label: 'Presentación',
      options: [
        { name: 'Unidad Individual', priceDelta: 0 },
        { name: 'Pack x2 (Ahorro)', priceDelta: 21 },
      ],
    },
    images: [
      PRODUCT_IMAGES.filtroAire,
      PRODUCT_IMAGES.filtroAceite,
      PRODUCT_IMAGES.filtroAire,
    ],
    shortDescription:
      'Filtro de aire de alto flujo con malla plisada de algodón y marco de sellado hermético diseñado bajo especificaciones oficiales Suzuki.',
    description:
      'Maximiza la respiración de tu motor tetracilíndrico sin sacrificar protección contra polvo fino ni partículas abrasivas. Este filtro de aire original para Suzuki GSX-R600 y GSX-R750 mantiene el flujo laminar óptimo a altas revoluciones, mejora la respuesta del acelerador y prolonga la vida útil del cuerpo de inyección.',
    specs: [
      { label: 'Código OEM', value: '13780-14J00-000' },
      { label: 'Material filtrante', value: 'Gasa de algodón plisada de 4 capas' },
      { label: 'Marco', value: 'Elastómero termo-sellado anti-fugas' },
      { label: 'Eficiencia de filtración', value: '99.2% hasta 5 micras' },
      { label: 'Intervalo recomendado', value: '12,000 km o 12 meses' },
      { label: 'Origen', value: 'Japón' },
    ],
    reviews: [
      {
        id: 'rev-101',
        author: 'Carlos Mendoza',
        date: '14 Oct 2025',
        rating: 5,
        title: 'Calce milimétrico en mi GSX-R600 K18',
        comment: 'Se nota de inmediato que es original. El sello de goma encaja perfecto en la caja filtro y el motor responde mucho más limpio.',
        verified: true,
        bikeModel: 'GSX-R600 2018',
      },
      {
        id: 'rev-102',
        author: 'Andrés Salazar',
        date: '02 Nov 2025',
        rating: 5,
        title: 'Envío súper rápido y bien empacado',
        comment: 'Llegó en menos de 24 horas en caja sellada. Excelente precio con el descuento.',
        verified: true,
        bikeModel: 'GSX-R750 2021',
      },
    ],
  },
  {
    id: 'prod-2',
    slug: 'pastillas-de-freno-suzuki-gsx-750',
    name: 'Pastillas de Freno Suzuki',
    shortCompatibility: 'GSX-750',
    categorySlug: 'frenos',
    subcategory: 'Pastillas de Freno',
    brand: 'Suzuki Original',
    price: 34.99,
    sku: 'SZK-59100-29850',
    stock: 24,
    rating: 4.8,
    reviewCount: 36,
    featured: true,
    tags: ['Original OEM', 'Sinterizado', 'Racing'],
    compatibleModels: ['GSX-750', 'GSX-S750', 'GSX-R750'],
    compatibilityMatrix: [
      { model: 'GSX-750', yearFrom: 2012, yearTo: 2025 },
      { model: 'GSX-S750', yearFrom: 2015, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2011, yearTo: 2024 },
    ],
    variants: {
      label: 'Eje de instalación',
      options: [
        { name: 'Juego Delantero (4 piezas)', priceDelta: 0 },
        { name: 'Kit Completo Del. + Tras.', priceDelta: 24 },
      ],
    },
    images: [
      PRODUCT_IMAGES.pastillasFreno,
      PRODUCT_IMAGES.discoFreno,
      PRODUCT_IMAGES.pastillasFreno,
    ],
    shortDescription:
      'Juego de pastillas sinterizadas de compuesto cobre-cerámico que entregan mordida progresiva en seco y mojado sin fatiga térmica.',
    description:
      'Desarrolladas para soportar frenadas intensas en carretera y ciudad, estas pastillas sinterizadas Suzuki ofrecen un coeficiente de fricción HH estable incluso por encima de 450 °C. Reducen el desgaste prematuro del disco y eliminan ruidos molestos gracias a su placa posterior con ranura disipadora.',
    specs: [
      { label: 'Código OEM', value: '59100-29850-000' },
      { label: 'Compuesto', value: 'Metal sinterizado HH con cobre' },
      { label: 'Temperatura máxima', value: '520 °C continua' },
      { label: 'Incluye', value: '4 pastillas (2 cálipers delanteros)' },
      { label: 'Homologación', value: 'ECE R90 / JIS D4411' },
    ],
    reviews: [
      {
        id: 'rev-201',
        author: 'Diego Villalobos',
        date: '20 Oct 2025',
        rating: 5,
        title: 'Frenado firme desde frío',
        comment: 'Las instalé en mi GSX-750 antes de un viaje a montaña y la modulación en la maneta es espectacular. Cero chillidos.',
        verified: true,
        bikeModel: 'GSX-750 2020',
      },
    ],
  },
  {
    id: 'prod-3',
    slug: 'bujia-ngk-suzuki-dr-z400',
    name: 'Bujía NGK Suzuki',
    shortCompatibility: 'DR-Z400',
    categorySlug: 'encendido',
    subcategory: 'Bujías Iridium',
    brand: 'NGK',
    price: 12.99,
    sku: 'NGK-CR8EIX-4218',
    stock: 48,
    rating: 4.9,
    reviewCount: 64,
    featured: true,
    tags: ['Iridium', 'Alto Rendimiento', 'Larga Duración'],
    compatibleModels: ['DR-Z400', 'V-Strom 650', 'GSX-R600'],
    compatibilityMatrix: [
      { model: 'DR-Z400', yearFrom: 2000, yearTo: 2025 },
      { model: 'V-Strom 650', yearFrom: 2007, yearTo: 2024 },
      { model: 'GSX-R600', yearFrom: 2006, yearTo: 2016 },
    ],
    variants: {
      label: 'Cantidad',
      options: [
        { name: '1 Unidad', priceDelta: 0 },
        { name: 'Pack x2 Unidades', priceDelta: 11.5 },
        { name: 'Pack x4 Unidades', priceDelta: 34 },
      ],
    },
    images: [
      PRODUCT_IMAGES.bujiaNGK,
      PRODUCT_IMAGES.bujiasPar,
      PRODUCT_IMAGES.bujiaNGK,
    ],
    shortDescription:
      'Bujía NGK Iridium IX CR8EIX con electrodo central de iridio de 0.6 mm soldado con láser para arranque instantáneo y combustión eficiente.',
    description:
      'La elección de fábrica para la legendaria Suzuki DR-Z400. Su punta ultrafina de iridio requiere menor voltaje de encendido, estabiliza el ralentí en altura y resiste la carbonización incluso en recorridos off-road exigentes.',
    specs: [
      { label: 'Referencia NGK', value: 'CR8EIX (Stock #4218)' },
      { label: 'Diámetro de rosca', value: '10 mm (Paso 1.0 mm)' },
      { label: 'Alcance de rosca', value: '19.0 mm (3/4")' },
      { label: 'Hexágono', value: '16 mm (5/8")' },
      { label: 'Calibración luz', value: '0.8 mm pre-calibrada' },
    ],
    reviews: [
      {
        id: 'rev-301',
        author: 'Mateo Rincón',
        date: '05 Nov 2025',
        rating: 5,
        title: 'Arranca al primer toque en frío',
        comment: 'Mi DR-Z400SM ahora enciende a la primera incluso en mañanas frías. Producto 100% genuino japonés.',
        verified: true,
        bikeModel: 'DR-Z400SM 2019',
      },
    ],
  },
  {
    id: 'prod-4',
    slug: 'kit-de-arrastre-suzuki-gsx-r1000',
    name: 'Kit de Arrastre Suzuki',
    shortCompatibility: 'GSX-R1000',
    categorySlug: 'transmision',
    subcategory: 'Kits de Arrastre',
    brand: 'DID',
    price: 79.99,
    sku: 'DID-525ZVMX-GSXR1K',
    stock: 11,
    rating: 5.0,
    reviewCount: 29,
    featured: true,
    tags: ['Racing', 'Larga Duración', 'Alto Rendimiento'],
    compatibleModels: ['GSX-R1000', 'Hayabusa'],
    compatibilityMatrix: [
      { model: 'GSX-R1000', yearFrom: 2009, yearTo: 2025 },
      { model: 'Hayabusa', yearFrom: 2013, yearTo: 2025 },
    ],
    variants: {
      label: 'Relación de dientes',
      options: [
        { name: 'Estándar OEM (17T / 45T)', priceDelta: 0 },
        { name: 'Aceleración Racing (16T / 45T)', priceDelta: 6 },
      ],
    },
    images: [
      PRODUCT_IMAGES.kitArrastre,
      PRODUCT_IMAGES.cadenaDorada,
      PRODUCT_IMAGES.kitArrastre,
    ],
    shortDescription:
      'Kit completo de transmisión secundaria: cadena reforzada paso 525 X-Ring, corona mecanizada en acero C45 y piñón templado por inducción.',
    description:
      'Diseñado para transferir los casi 200 HP de la Suzuki GSX-R1000 sin estiramiento prematuro. Incluye cadena sellada de ultra baja fricción, corona trasera CNC aligerada y piñón delantero en acero cromo-molibdeno SCM420 con eslabón de remache incluido.',
    specs: [
      { label: 'Paso de cadena', value: '525 (120 eslabones)' },
      { label: 'Tipo de sello', value: 'X-Ring de baja fricción' },
      { label: 'Resistencia a tracción', value: '4,720 kgf' },
      { label: 'Material corona', value: 'Acero carbono C45 CNC' },
      { label: 'Material piñón', value: 'Acero cromo-molibdeno SCM420' },
    ],
    reviews: [
      {
        id: 'rev-401',
        author: 'Fernando Ruiz',
        date: '18 Nov 2025',
        rating: 5,
        title: 'Transmisión silenciosa y brutal',
        comment: 'Llevo 4,000 km de ruta y pista y apenas he tenido que tensarla una vez. Acabado impecable.',
        verified: true,
        bikeModel: 'GSX-R1000R 2022',
      },
    ],
  },

  // =======================================================
  // ACEITES Y LUBRICANTES
  // =======================================================
  {
    id: 'prod-5',
    slug: 'aceite-ecstar-r9000-10w40-sintetico',
    name: 'Aceite ECSTAR R9000 10W-40 Full Sintético',
    shortCompatibility: 'Todas las Suzuki 4T',
    categorySlug: 'aceites-y-lubricantes',
    subcategory: 'Aceite 4T Sintético',
    brand: 'ECSTAR',
    price: 54.99,
    originalPrice: 62.0,
    discountPercent: 11,
    sku: 'ECS-99000-21E80-4L',
    stock: 32,
    rating: 4.9,
    reviewCount: 51,
    featured: false,
    isNew: true,
    tags: ['Original OEM', 'Sintético', 'Oferta'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-R1000', 'GSX-750', 'V-Strom 650', 'Hayabusa', 'GSX-S750'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2006, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2006, yearTo: 2025 },
      { model: 'GSX-R1000', yearFrom: 2005, yearTo: 2025 },
      { model: 'V-Strom 650', yearFrom: 2004, yearTo: 2025 },
      { model: 'Hayabusa', yearFrom: 2008, yearTo: 2025 },
      { model: 'GSX-S750', yearFrom: 2015, yearTo: 2025 },
    ],
    variants: {
      label: 'Viscosidad / Envase',
      options: [
        { name: '10W-40 (Garrafa 4L)', priceDelta: 0 },
        { name: '10W-50 (Garrafa 4L)', priceDelta: 5 },
        { name: '10W-40 (Botella 1L)', priceDelta: -39 },
      ],
    },
    images: [PRODUCT_IMAGES.aceiteBidon, PRODUCT_IMAGES.aceiteGold, PRODUCT_IMAGES.aceiteBidon],
    shortDescription:
      'Lubricante oficial 100% sintético Suzuki ECSTAR R9000 desarrollado junto a los ingenieros de MotoGP para máxima protección del embrague y caja.',
    description:
      'Formulado específicamente para los exigentes motores Suzuki de 4 tiempos. Garantiza una película lubricante inquebrantable a altas temperaturas, cambios suaves y menor consumo de combustible bajo norma JASO MA2.',
    specs: [
      { label: 'Viscosidad SAE', value: '10W-40 / 10W-50' },
      { label: 'Normativa', value: 'API SN / JASO MA2' },
      { label: 'Base', value: '100% Sintética de alto índice' },
      { label: 'Contenido', value: '4 Litros' },
    ],
    reviews: [
      {
        id: 'rev-501',
        author: 'Luis Alberto Paredes',
        date: '11 Nov 2025',
        rating: 5,
        title: 'La caja de cambios queda como seda',
        comment: 'Desde que cambié a ECSTAR R9000 en mi V-Strom 650 el paso de primera a segunda es ultra suave.',
        verified: true,
        bikeModel: 'V-Strom 650 XT 2021',
      },
    ],
  },
  {
    id: 'prod-6',
    slug: 'aceite-sintetico-ester-4t-10w50-racing',
    name: 'Aceite Sintético Ester 4T 10W-50 Racing',
    shortCompatibility: 'GSX-R1000 / Hayabusa',
    categorySlug: 'aceites-y-lubricantes',
    subcategory: 'Aceite 4T Sintético',
    brand: 'ECSTAR',
    price: 64.5,
    sku: 'ECS-R9500-10W50-4L',
    stock: 19,
    rating: 4.8,
    reviewCount: 19,
    featured: false,
    tags: ['Sintético', 'Racing', 'Alto Rendimiento'],
    compatibleModels: ['GSX-R1000', 'Hayabusa', 'GSX-R750'],
    compatibilityMatrix: [
      { model: 'GSX-R1000', yearFrom: 2009, yearTo: 2025 },
      { model: 'Hayabusa', yearFrom: 2008, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2011, yearTo: 2025 },
    ],
    variants: {
      label: 'Viscosidad',
      options: [
        { name: '10W-50 (4 Litros)', priceDelta: 0 },
        { name: '15W-50 (4 Litros)', priceDelta: 2 },
      ],
    },
    images: [PRODUCT_IMAGES.aceiteGold, PRODUCT_IMAGES.aceiteBidon, PRODUCT_IMAGES.aceiteGold],
    shortDescription:
      'Aceite con tecnología de doble éster para superbikes de alta cilindrada sometidas a altas RPM y climas cálidos.',
    description:
      'Brinda resistencia extrema al cizallamiento en motores de más de 150 HP, evitando el patinamiento del embrague antirrebote bajo aceleraciones fuertes.',
    specs: [
      { label: 'Viscosidad', value: '10W-50 Ester' },
      { label: 'Punto de inflamación', value: '238 °C' },
      { label: 'Estándar', value: 'JASO MA2 · API SP' },
      { label: 'Presentación', value: '4 Litros' },
    ],
    reviews: [],
  },
  {
    id: 'prod-7',
    slug: 'liquido-de-frenos-dot4-racing-suzuki',
    name: 'Líquido de Frenos DOT 4 Racing Alto Punto de Ebullición',
    shortCompatibility: 'Universal Suzuki ABS / No-ABS',
    categorySlug: 'aceites-y-lubricantes',
    subcategory: 'Líquido de Frenos',
    brand: 'Brembo',
    price: 16.5,
    sku: 'BRM-DOT4-500ML',
    stock: 40,
    rating: 4.9,
    reviewCount: 27,
    featured: false,
    tags: ['Racing', 'Alto Rendimiento'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-R1000', 'GSX-750', 'DR-Z400', 'V-Strom 650', 'Hayabusa', 'GSX-S750'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2000, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2000, yearTo: 2025 },
      { model: 'GSX-R1000', yearFrom: 2001, yearTo: 2025 },
      { model: 'V-Strom 650', yearFrom: 2004, yearTo: 2025 },
      { model: 'Hayabusa', yearFrom: 1999, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.liquidoFrenos, PRODUCT_IMAGES.discoFreno, PRODUCT_IMAGES.liquidoFrenos],
    shortDescription:
      'Fluido hidráulico DOT 4 de competición con punto de ebullición seco de 312 °C que evita el efecto esponjoso en la maneta.',
    description:
      'Compatible con sistemas de frenos con y sin ABS. Su fórmula anticorrosiva protege retenes, bombas radiales y pistones de cálipers.',
    specs: [
      { label: 'Clasificación', value: 'FMVSS 116 DOT 4' },
      { label: 'Ebullición en seco', value: '312 °C' },
      { label: 'Ebullición en húmedo', value: '198 °C' },
      { label: 'Volumen', value: '500 ml' },
    ],
    reviews: [],
  },
  {
    id: 'prod-8',
    slug: 'aceite-ecstar-r7000-semi-sintetico-10w40',
    name: 'Aceite ECSTAR R7000 10W-40 Semi-Sintético',
    shortCompatibility: 'Gixxer 250 / GN 125 / DR-Z400',
    categorySlug: 'aceites-y-lubricantes',
    subcategory: 'Aceite Semi-Sintético',
    brand: 'ECSTAR',
    price: 15.99,
    sku: 'ECS-R7000-1L',
    stock: 56,
    rating: 4.7,
    reviewCount: 31,
    featured: false,
    tags: ['Original OEM', 'Larga Duración'],
    compatibleModels: ['Gixxer 250', 'GN 125', 'DR-Z400', 'V-Strom 650'],
    compatibilityMatrix: [
      { model: 'Gixxer 250', yearFrom: 2019, yearTo: 2025 },
      { model: 'GN 125', yearFrom: 2005, yearTo: 2025 },
      { model: 'DR-Z400', yearFrom: 2000, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.aceiteBidon, PRODUCT_IMAGES.aceiteBidon, PRODUCT_IMAGES.aceiteGold],
    shortDescription:
      'Lubricante semi-sintético oficial ideal para uso diario urbano y viajes largos en motos Suzuki de baja y media cilindrada.',
    description:
      'Equilibrio perfecto entre limpieza interna del motor, protección antidesgaste en tráfico intenso y economía de mantenimiento.',
    specs: [
      { label: 'Viscosidad', value: '10W-40 Semi-Sintético' },
      { label: 'Norma', value: 'JASO MA2 · API SL' },
      { label: 'Contenido', value: '1 Litro' },
    ],
    reviews: [],
  },

  // =======================================================
  // FRENOS
  // =======================================================
  {
    id: 'prod-9',
    slug: 'disco-de-freno-flotante-delantero-gsxr',
    name: 'Disco de Freno Flotante Delantero 320mm',
    shortCompatibility: 'GSX-R1000 / Hayabusa',
    categorySlug: 'frenos',
    subcategory: 'Discos de Freno',
    brand: 'Brembo',
    price: 189.0,
    originalPrice: 215.0,
    discountPercent: 12,
    sku: 'BRM-59210-17K00',
    stock: 7,
    rating: 5.0,
    reviewCount: 18,
    featured: false,
    isNew: true,
    tags: ['Racing', 'Alto Rendimiento', 'Oferta'],
    compatibleModels: ['GSX-R1000', 'Hayabusa', 'GSX-R750'],
    compatibilityMatrix: [
      { model: 'GSX-R1000', yearFrom: 2017, yearTo: 2025 },
      { model: 'Hayabusa', yearFrom: 2021, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2015, yearTo: 2024 },
    ],
    variants: {
      label: 'Lado',
      options: [
        { name: 'Unidad Individual (320mm)', priceDelta: 0 },
        { name: 'Par Delantero (Izq. + Der.)', priceDelta: 175 },
      ],
    },
    images: [PRODUCT_IMAGES.discoFreno, PRODUCT_IMAGES.pastillasFreno, PRODUCT_IMAGES.discoFreno],
    shortDescription:
      'Rotor flotante perforado en acero inoxidable martensítico con campana anodizada y remaches flotantes rojos de alta disipación.',
    description:
      'Elimina alabeos por choque térmico y mejora drásticamente la evacuación de agua y polvo de pastilla. Mecanizado CNC con tolerancia de ±0.02 mm.',
    specs: [
      { label: 'Diámetro exterior', value: '320 mm' },
      { label: 'Espesor', value: '5.5 mm' },
      { label: 'Anclaje', value: '5 tornillos / Flotante' },
      { label: 'Material pista', value: 'Acero inoxidable AISI 420' },
    ],
    reviews: [],
  },
  {
    id: 'prod-10',
    slug: 'pastillas-freno-brembo-sinterizadas-vstrom',
    name: 'Pastillas de Freno Sinterizadas V-Strom 650',
    shortCompatibility: 'V-Strom 650 / XT',
    categorySlug: 'frenos',
    subcategory: 'Pastillas de Freno',
    brand: 'Brembo',
    price: 42.5,
    sku: 'BRM-07SU26SA',
    stock: 15,
    rating: 4.8,
    reviewCount: 24,
    featured: false,
    tags: ['Sinterizado', 'Larga Duración'],
    compatibleModels: ['V-Strom 650'],
    compatibilityMatrix: [{ model: 'V-Strom 650', yearFrom: 2004, yearTo: 2025 }],
    images: [PRODUCT_IMAGES.pastillasFreno, PRODUCT_IMAGES.discoFreno, PRODUCT_IMAGES.pastillasFreno],
    shortDescription:
      'Compuesto sinterizado touring de alta durabilidad diseñado para motocicletas adventure cargadas con maletas y pasajero.',
    description:
      'Mantiene una respuesta constante en bajadas prolongadas de puertos de montaña y lluvia torrencial.',
    specs: [
      { label: 'Referencia', value: '07SU26SA' },
      { label: 'Compuesto', value: 'SA Sinterizado Carretera' },
      { label: 'Posición', value: 'Delantera (2 juegos para doble disco)' },
    ],
    reviews: [],
  },
  {
    id: 'prod-11',
    slug: 'disco-freno-trasero-suzuki-drz400',
    name: 'Disco de Freno Trasero Perforado Suzuki',
    shortCompatibility: 'DR-Z400 / GSX-S750',
    categorySlug: 'frenos',
    subcategory: 'Discos de Freno',
    brand: 'Suzuki Original',
    price: 68.99,
    sku: 'SZK-69211-29F00',
    stock: 9,
    rating: 4.7,
    reviewCount: 14,
    featured: false,
    tags: ['Original OEM', 'Larga Duración'],
    compatibleModels: ['DR-Z400', 'GSX-S750', 'GSX-750'],
    compatibilityMatrix: [
      { model: 'DR-Z400', yearFrom: 2000, yearTo: 2025 },
      { model: 'GSX-S750', yearFrom: 2015, yearTo: 2024 },
    ],
    images: [PRODUCT_IMAGES.discoFreno, PRODUCT_IMAGES.pastillasFreno, PRODUCT_IMAGES.discoFreno],
    shortDescription:
      'Disco trasero original Suzuki en acero templado con perforaciones autolimpiantes para barro, lluvia y asfalto.',
    description:
      'Reemplazo directo OEM sin adaptaciones. Mantiene la geometría original de fábrica para un tacto predecible en el pedal trasero.',
    specs: [
      { label: 'Diámetro', value: '240 mm' },
      { label: 'Espesor', value: '4.0 mm' },
      { label: 'Código OEM', value: '69211-29F00' },
    ],
    reviews: [],
  },
  {
    id: 'prod-12',
    slug: 'pastillas-freno-ceramicas-gixxer-250',
    name: 'Pastillas de Freno Cerámicas Suzuki Gixxer 250',
    shortCompatibility: 'Gixxer 250 / SF 250',
    categorySlug: 'frenos',
    subcategory: 'Pastillas de Freno',
    brand: 'Suzuki Original',
    price: 22.99,
    sku: 'SZK-59100-41K00',
    stock: 0,
    rating: 4.6,
    reviewCount: 19,
    featured: false,
    tags: ['Original OEM'],
    compatibleModels: ['Gixxer 250'],
    compatibilityMatrix: [{ model: 'Gixxer 250', yearFrom: 2019, yearTo: 2025 }],
    images: [PRODUCT_IMAGES.pastillasFreno, PRODUCT_IMAGES.pastillasFreno, PRODUCT_IMAGES.discoFreno],
    shortDescription:
      'Pastillas originales con compuesto cerámico bajo en polvo que cuidan el acabado de los rines y ofrecen frenada silenciosa.',
    description:
      'Repuesto genuino Suzuki diseñado para las pinzas ByBre de las Gixxer 250 Naked y SF.',
    specs: [
      { label: 'Código OEM', value: '59100-41K00' },
      { label: 'Compuesto', value: 'Orgánico-Cerámico' },
      { label: 'Posición', value: 'Delantera' },
    ],
    reviews: [],
  },

  // =======================================================
  // ENCENDIDO
  // =======================================================
  {
    id: 'prod-13',
    slug: 'pack-4-bujias-ngk-iridium-gsxr',
    name: 'Set x4 Bujías NGK Laser Iridium CR9EIA-9',
    shortCompatibility: 'GSX-R600 / GSX-R750 / GSX-R1000',
    categorySlug: 'encendido',
    subcategory: 'Bujías Iridium',
    brand: 'NGK',
    price: 58.99,
    originalPrice: 68.0,
    discountPercent: 13,
    sku: 'NGK-CR9EIA9-4PK',
    stock: 22,
    rating: 5.0,
    reviewCount: 38,
    featured: false,
    tags: ['Iridium', 'Original OEM', 'Oferta'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-R1000', 'Hayabusa', 'GSX-S750'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2008, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2008, yearTo: 2025 },
      { model: 'GSX-R1000', yearFrom: 2009, yearTo: 2025 },
      { model: 'Hayabusa', yearFrom: 2008, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.bujiasPar, PRODUCT_IMAGES.bujiaNGK, PRODUCT_IMAGES.bujiasPar],
    shortDescription:
      'Juego completo de 4 bujías NGK Laser Iridium con platino en el electrodo de masa, equipo original de fábrica para superbikes Suzuki.',
    description:
      'Diseñadas para motores de cuatro cilindros de giro rápido hasta 15,000 RPM. Mayor estabilidad de llama, ahorro de combustible y duración superior a 24,000 km.',
    specs: [
      { label: 'Referencia', value: 'CR9EIA-9 (x4 unidades)' },
      { label: 'Electrodo central', value: 'Iridio soldado láser' },
      { label: 'Electrodo tierra', value: 'Disco de platino' },
      { label: 'Grado térmico', value: '9 (Alto desempeño)' },
    ],
    reviews: [],
  },
  {
    id: 'prod-14',
    slug: 'bobina-de-encendido-denso-suzuki-gsxr',
    name: 'Bobina de Encendido Directa (Stick Coil) OEM',
    shortCompatibility: 'GSX-R600 / GSX-R1000 / Hayabusa',
    categorySlug: 'encendido',
    subcategory: 'Bobinas de Encendido',
    brand: 'Suzuki Original',
    price: 74.0,
    sku: 'SZK-33410-47H00',
    stock: 10,
    rating: 4.8,
    reviewCount: 15,
    featured: false,
    tags: ['Original OEM', 'Alto Rendimiento'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-R1000', 'Hayabusa'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2011, yearTo: 2025 },
      { model: 'GSX-R1000', yearFrom: 2009, yearTo: 2024 },
      { model: 'Hayabusa', yearFrom: 2008, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.bobinaEncendido, PRODUCT_IMAGES.bujiaNGK, PRODUCT_IMAGES.bobinaEncendido],
    shortDescription:
      'Bobina tipo lápiz Denso fabricada para Suzuki con aislamiento epóxico resistente a vibraciones y alta temperatura de culata.',
    description:
      'Corrige fallas de encendido en alta, tirones y pérdida de potencia por arco eléctrico débil. Reemplazo plug-and-play directo.',
    specs: [
      { label: 'Código OEM', value: '33410-47H00' },
      { label: 'Fabricante', value: 'DENSO Japón' },
      { label: 'Voltaje secundario', value: '36,000 V' },
    ],
    reviews: [],
  },
  {
    id: 'prod-15',
    slug: 'bujia-ngk-estandar-gn125-gixxer',
    name: 'Bujía NGK Iridium CR8EIX para Gixxer / GN 125',
    shortCompatibility: 'Gixxer 250 / GN 125',
    categorySlug: 'encendido',
    subcategory: 'Bujías Iridium',
    brand: 'NGK',
    price: 11.49,
    sku: 'NGK-CR8EIX-125',
    stock: 60,
    rating: 4.8,
    reviewCount: 44,
    featured: false,
    tags: ['Iridium', 'Larga Duración'],
    compatibleModels: ['Gixxer 250', 'GN 125'],
    compatibilityMatrix: [
      { model: 'Gixxer 250', yearFrom: 2019, yearTo: 2025 },
      { model: 'GN 125', yearFrom: 2005, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.bujiaNGK, PRODUCT_IMAGES.bujiasPar, PRODUCT_IMAGES.bujiaNGK],
    shortDescription:
      'Mejora la chispa, reduce el consumo de gasolina y garantiza arranques limpios en tu Suzuki monocilíndrica.',
    description:
      'Actualización directa sobre la bujía de níquel convencional con el triple de vida útil y mejor aceleración en tráfico.',
    specs: [
      { label: 'Referencia', value: 'CR8EIX' },
      { label: 'Rosca', value: '10 mm' },
      { label: 'Resistencia', value: '5 kOhm anti-interferencia' },
    ],
    reviews: [],
  },

  // =======================================================
  // FILTROS
  // =======================================================
  {
    id: 'prod-16',
    slug: 'filtro-de-aceite-suzuki-original-16510',
    name: 'Filtro de Aceite Suzuki Original 16510-07J00',
    shortCompatibility: 'GSX-R / V-Strom 650 / Hayabusa / GSX-750',
    categorySlug: 'filtros',
    subcategory: 'Filtros de Aceite',
    brand: 'Suzuki Original',
    price: 14.99,
    sku: 'SZK-16510-07J00',
    stock: 74,
    rating: 5.0,
    reviewCount: 83,
    featured: false,
    tags: ['Original OEM', 'Larga Duración'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-R1000', 'GSX-750', 'V-Strom 650', 'Hayabusa', 'GSX-S750'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 1997, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 1996, yearTo: 2025 },
      { model: 'GSX-R1000', yearFrom: 2001, yearTo: 2025 },
      { model: 'V-Strom 650', yearFrom: 2004, yearTo: 2025 },
      { model: 'Hayabusa', yearFrom: 1999, yearTo: 2025 },
      { model: 'GSX-750', yearFrom: 2010, yearTo: 2025 },
    ],
    variants: {
      label: 'Presentación',
      options: [
        { name: '1 Unidad', priceDelta: 0 },
        { name: 'Pack x3 Cambios', priceDelta: 26 },
      ],
    },
    images: [PRODUCT_IMAGES.filtroAceite, PRODUCT_IMAGES.filtroAire, PRODUCT_IMAGES.filtroAceite],
    shortDescription:
      'El filtro de aceite enroscable genuino más confiable de Suzuki, equipado con válvula antirretorno de silicona y bypass calibrado.',
    description:
      'Asegura presión de aceite instantánea en el arranque en frío y retiene partículas microscópicas metálicas sin restringir el caudal a 14,000 RPM.',
    specs: [
      { label: 'Código OEM', value: '16510-07J00-000' },
      { label: 'Rosca', value: 'M20 x 1.0 (Específica Suzuki)' },
      { label: 'Válvula antidrenaje', value: 'Silicona de alta temperatura' },
    ],
    reviews: [],
  },
  {
    id: 'prod-17',
    slug: 'filtro-aire-racing-yoshimura-gsxr1000',
    name: 'Filtro de Aire Racing Alto Flujo Yoshimura',
    shortCompatibility: 'GSX-R1000 / R1000R',
    categorySlug: 'filtros',
    subcategory: 'Filtros de Aire',
    brand: 'Yoshimura',
    price: 69.99,
    originalPrice: 79.99,
    discountPercent: 13,
    sku: 'YSH-AF-GSXR1K',
    stock: 8,
    rating: 4.9,
    reviewCount: 21,
    featured: false,
    isNew: true,
    tags: ['Racing', 'Alto Rendimiento', 'Oferta'],
    compatibleModels: ['GSX-R1000'],
    compatibilityMatrix: [{ model: 'GSX-R1000', yearFrom: 2017, yearTo: 2025 }],
    images: [PRODUCT_IMAGES.filtroAire, PRODUCT_IMAGES.filtroAire, PRODUCT_IMAGES.filtroAceite],
    shortDescription:
      'Filtro lavable y reutilizable desarrollado por Yoshimura Racing para incrementar hasta un 18% el flujo de admisión en circuito y ruta.',
    description:
      'Estructura reforzada con malla de acero inoxidable y polímero resistente al calor del airbox. Ideal para motos con escape deportivo y reprogramación.',
    specs: [
      { label: 'Marca', value: 'Yoshimura R&D' },
      { label: 'Reutilizable', value: 'Sí, lavable hasta 15 ciclos' },
      { label: 'Ganancia de flujo', value: '+18% respecto a papel OEM' },
    ],
    reviews: [],
  },
  {
    id: 'prod-18',
    slug: 'filtro-aire-vstrom-650-adventure',
    name: 'Filtro de Aire Suzuki V-Strom 650 Adventure',
    shortCompatibility: 'V-Strom 650 / DL650',
    categorySlug: 'filtros',
    subcategory: 'Filtros de Aire',
    brand: 'Suzuki Original',
    price: 28.5,
    sku: 'SZK-13780-27G10',
    stock: 16,
    rating: 4.8,
    reviewCount: 25,
    featured: false,
    tags: ['Original OEM', 'Larga Duración'],
    compatibleModels: ['V-Strom 650'],
    compatibilityMatrix: [{ model: 'V-Strom 650', yearFrom: 2007, yearTo: 2025 }],
    images: [PRODUCT_IMAGES.filtroAire, PRODUCT_IMAGES.filtroAceite, PRODUCT_IMAGES.filtroAire],
    shortDescription:
      'Elemento filtrante diseñado para rutas de tierra, ripio y larga distancia con sellado perimetral reforzado.',
    description:
      'Protege el motor V-Twin de 645cc en condiciones polvorientas sin ahogar el rendimiento en altura.',
    specs: [
      { label: 'Código OEM', value: '13780-27G10' },
      { label: 'Aplicación', value: 'DL650 / V-Strom 650 XT' },
    ],
    reviews: [],
  },

  // =======================================================
  // TRANSMISIÓN
  // =======================================================
  {
    id: 'prod-19',
    slug: 'cadena-did-525-vx3-dorada-xring',
    name: 'Cadena D.I.D 525 VX3 Dorada X-Ring (120L)',
    shortCompatibility: 'GSX-R600 / GSX-R750 / V-Strom 650',
    categorySlug: 'transmision',
    subcategory: 'Cadenas Reforzadas',
    brand: 'DID',
    price: 94.99,
    originalPrice: 109.99,
    discountPercent: 14,
    sku: 'DID-525VX3-G120',
    stock: 14,
    rating: 4.9,
    reviewCount: 33,
    featured: false,
    tags: ['Larga Duración', 'Racing', 'Oferta'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-750', 'GSX-S750', 'V-Strom 650'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2006, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2006, yearTo: 2025 },
      { model: 'V-Strom 650', yearFrom: 2004, yearTo: 2025 },
      { model: 'GSX-S750', yearFrom: 2015, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.cadenaDorada, PRODUCT_IMAGES.kitArrastre, PRODUCT_IMAGES.cadenaDorada],
    shortDescription:
      'Cadena japonesa D.I.D con acabado dorado anticorrosión y tecnología Direct Energy Transfer para respuesta instantánea al puño.',
    description:
      'Sus retenes X-Ring reducen la fricción a la mitad respecto a las cadenas O-Ring convencionales, duplicando la vida útil del kit completo.',
    specs: [
      { label: 'Paso / Largo', value: '525 / 120 eslabones' },
      { label: 'Acabado', value: 'Gold & Black anticorrosión' },
      { label: 'Resistencia', value: '4,520 kgf' },
      { label: 'Incluye', value: 'Eslabón de cierre remachable ZJ' },
    ],
    reviews: [],
  },
  {
    id: 'prod-20',
    slug: 'kit-discos-de-embrague-suzuki-gsxr',
    name: 'Kit Completo de Discos de Embrague + Resortes',
    shortCompatibility: 'GSX-R600 / GSX-R750 / GSX-S750',
    categorySlug: 'transmision',
    subcategory: 'Discos de Embrague',
    brand: 'Suzuki Original',
    price: 118.0,
    sku: 'SZK-21400-36820',
    stock: 6,
    rating: 4.9,
    reviewCount: 16,
    featured: false,
    tags: ['Original OEM', 'Alto Rendimiento'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-S750', 'GSX-750'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2011, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2011, yearTo: 2025 },
      { model: 'GSX-S750', yearFrom: 2015, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.embragueKit, PRODUCT_IMAGES.kitArrastre, PRODUCT_IMAGES.embragueKit],
    shortDescription:
      'Juego genuino de discos de fricción de corcho-kevlar, separadores de acero y resortes calibrados para recuperar el acople perfecto.',
    description:
      'Elimina el patinamiento en aceleraciones a fondo y restaura el tacto preciso del embrague antirrebote.',
    specs: [
      { label: 'Código OEM', value: '21400-36820' },
      { label: 'Contenido', value: '8 discos fricción + 7 metálicos + 6 resortes' },
      { label: 'Material', value: 'Compuesto Kevlar alta temperatura' },
    ],
    reviews: [],
  },
  {
    id: 'prod-21',
    slug: 'kit-arrastre-reforzado-vstrom-650',
    name: 'Kit de Arrastre Touring Suzuki V-Strom 650',
    shortCompatibility: 'V-Strom 650 / XT',
    categorySlug: 'transmision',
    subcategory: 'Kits de Arrastre',
    brand: 'DID',
    price: 89.5,
    sku: 'DID-KIT-DL650-525',
    stock: 13,
    rating: 4.8,
    reviewCount: 22,
    featured: false,
    tags: ['Larga Duración'],
    compatibleModels: ['V-Strom 650'],
    compatibilityMatrix: [{ model: 'V-Strom 650', yearFrom: 2007, yearTo: 2025 }],
    images: [PRODUCT_IMAGES.kitArrastre, PRODUCT_IMAGES.cadenaDorada, PRODUCT_IMAGES.kitArrastre],
    shortDescription:
      'Relación original 15T / 47T con cadena 525 sellada para devorar miles de kilómetros de ruta sin vibraciones.',
    description:
      'Piñón con goma amortiguadora silenciosa tipo OEM y corona en acero de alto carbono resistente al desgaste.',
    specs: [
      { label: 'Relación', value: '15 dientes / 47 dientes' },
      { label: 'Cadena', value: 'D.I.D 525 O-Ring 118L' },
    ],
    reviews: [],
  },

  // =======================================================
  // BATERÍAS
  // =======================================================
  {
    id: 'prod-22',
    slug: 'bateria-yuasa-ytz10s-agm-sellada',
    name: 'Batería Yuasa YTZ10S AGM 12V Libre de Mantenimiento',
    shortCompatibility: 'GSX-R600 / GSX-R750 / GSX-R1000',
    categorySlug: 'baterias',
    subcategory: 'Baterías AGM',
    brand: 'Yuasa',
    price: 98.0,
    originalPrice: 112.0,
    discountPercent: 12,
    sku: 'YUA-YTZ10S-AGM',
    stock: 14,
    rating: 4.9,
    reviewCount: 41,
    featured: false,
    tags: ['Original OEM', 'Larga Duración', 'Oferta'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-R1000', 'GSX-S750'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2011, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2011, yearTo: 2025 },
      { model: 'GSX-R1000', yearFrom: 2017, yearTo: 2025 },
      { model: 'GSX-S750', yearFrom: 2015, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.bateriaAGM, PRODUCT_IMAGES.bateriaAGM, PRODUCT_IMAGES.bateriaAGM],
    shortDescription:
      'Batería japonesa sellada de fábrica con tecnología AGM (Absorbed Glass Mat), 190 CCA de arranque en frío y resistente a vibraciones.',
    description:
      'Lista para instalar sin manipular ácidos. Soporta inclinaciones de montaje deportivas sin derrames y mantiene su carga hasta 3 veces más que baterías convencionales.',
    specs: [
      { label: 'Voltaje / Capacidad', value: '12V · 8.6 Ah' },
      { label: 'Corriente arranque (CCA)', value: '190 A' },
      { label: 'Dimensiones', value: '150 x 87 x 93 mm' },
      { label: 'Tecnología', value: 'AGM sellada de fábrica' },
    ],
    reviews: [],
  },
  {
    id: 'prod-23',
    slug: 'bateria-yuasa-ytx12-bs-vstrom-hayabusa',
    name: 'Batería Yuasa YTX12-BS 12V Alto Torque',
    shortCompatibility: 'V-Strom 650 / Hayabusa / GSX-750',
    categorySlug: 'baterias',
    subcategory: 'Baterías AGM',
    brand: 'Yuasa',
    price: 84.5,
    sku: 'YUA-YTX12BS',
    stock: 20,
    rating: 4.8,
    reviewCount: 28,
    featured: false,
    tags: ['Original OEM', 'Larga Duración'],
    compatibleModels: ['V-Strom 650', 'Hayabusa', 'GSX-750'],
    compatibilityMatrix: [
      { model: 'V-Strom 650', yearFrom: 2004, yearTo: 2025 },
      { model: 'Hayabusa', yearFrom: 2008, yearTo: 2025 },
      { model: 'GSX-750', yearFrom: 2010, yearTo: 2024 },
    ],
    images: [PRODUCT_IMAGES.bateriaAGM, PRODUCT_IMAGES.bateriaAGM, PRODUCT_IMAGES.bateriaAGM],
    shortDescription:
      'Potencia de arranque confiable de 180 CCA para motores bicilíndricos en V y tetracilíndricos con accesorios electrónicos.',
    description:
      'Rejillas de aleación plomo-calcio que minimizan la sulfatación y prolongan la vida útil en rutas largas.',
    specs: [
      { label: 'Voltaje / Capacidad', value: '12V · 10.5 Ah' },
      { label: 'CCA', value: '180 A' },
      { label: 'Peso', value: '4.2 kg' },
    ],
    reviews: [],
  },
  {
    id: 'prod-24',
    slug: 'bateria-litio-ultraligera-racing-suzuki',
    name: 'Batería de Litio LiFePO4 Ultraligera Racing',
    shortCompatibility: 'GSX-R1000 / DR-Z400 / GSX-R600',
    categorySlug: 'baterias',
    subcategory: 'Baterías de Litio',
    brand: 'Yoshimura',
    price: 139.0,
    sku: 'YSH-LI-12V-240',
    stock: 5,
    rating: 5.0,
    reviewCount: 12,
    featured: false,
    isNew: true,
    tags: ['Racing', 'Alto Rendimiento'],
    compatibleModels: ['GSX-R1000', 'GSX-R600', 'GSX-R750', 'DR-Z400'],
    compatibilityMatrix: [
      { model: 'GSX-R1000', yearFrom: 2012, yearTo: 2025 },
      { model: 'GSX-R600', yearFrom: 2011, yearTo: 2025 },
      { model: 'DR-Z400', yearFrom: 2005, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.bateriaAGM, PRODUCT_IMAGES.bateriaAGM, PRODUCT_IMAGES.bateriaAGM],
    shortDescription:
      'Reduce hasta 2.8 kg de peso respecto a una batería convencional y entrega 240 CCA instantáneos con BMS integrado.',
    description:
      'Con indicador LED de nivel de carga en la tapa superior y más de 2,000 ciclos de carga rápida.',
    specs: [
      { label: 'Peso', value: '0.85 kg' },
      { label: 'CCA', value: '240 A' },
      { label: 'Química', value: 'LiFePO4 segura con BMS' },
    ],
    reviews: [],
  },

  // =======================================================
  // ILUMINACIÓN
  // =======================================================
  {
    id: 'prod-25',
    slug: 'faro-delantero-full-led-proyeccion-suzuki',
    name: 'Faro Delantero Full LED Proyector DRL',
    shortCompatibility: 'GSX-S750 / V-Strom 650 / DR-Z400',
    categorySlug: 'iluminacion',
    subcategory: 'Faros Delanteros LED',
    brand: 'Suzuki Original',
    price: 145.0,
    originalPrice: 169.0,
    discountPercent: 14,
    sku: 'SZK-35100-LED01',
    stock: 9,
    rating: 4.9,
    reviewCount: 23,
    featured: false,
    isNew: true,
    tags: ['Alto Rendimiento', 'Oferta'],
    compatibleModels: ['GSX-S750', 'V-Strom 650', 'DR-Z400', 'Gixxer 250'],
    compatibilityMatrix: [
      { model: 'GSX-S750', yearFrom: 2017, yearTo: 2025 },
      { model: 'V-Strom 650', yearFrom: 2017, yearTo: 2025 },
      { model: 'DR-Z400', yearFrom: 2010, yearTo: 2025 },
      { model: 'Gixxer 250', yearFrom: 2019, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.faroLED, PRODUCT_IMAGES.faroLED, PRODUCT_IMAGES.faroLED],
    shortDescription:
      'Unidad óptica LED de 6000K con doble proyector de corte limpio, aro DRL diurno y carcasa de aluminio sellada IP67.',
    description:
      'Multiplica por 3 el alcance nocturno sin encandilar al tráfico en sentido contrario. Conexión H4 plug-and-play resistente a lluvia y vibraciones.',
    specs: [
      { label: 'Flujo luminoso', value: '5,200 Lúmenes (Alta) / 3,400 Lm (Baja)' },
      { label: 'Temperatura de color', value: '6000K Blanco Puro' },
      { label: 'Protección', value: 'IP67 impermeable' },
      { label: 'Vida útil', value: '50,000 horas' },
    ],
    reviews: [],
  },
  {
    id: 'prod-26',
    slug: 'stop-trasero-led-integrado-gsxr',
    name: 'Stop Trasero LED Ahumado con Direccionales Integradas',
    shortCompatibility: 'GSX-R600 / GSX-R750 / GSX-R1000',
    categorySlug: 'iluminacion',
    subcategory: 'Stops Traseros',
    brand: 'Yoshimura',
    price: 68.0,
    sku: 'YSH-TL-GSXR-LED',
    stock: 15,
    rating: 4.8,
    reviewCount: 17,
    featured: false,
    tags: ['Racing', 'Alto Rendimiento'],
    compatibleModels: ['GSX-R600', 'GSX-R750', 'GSX-R1000'],
    compatibilityMatrix: [
      { model: 'GSX-R600', yearFrom: 2011, yearTo: 2025 },
      { model: 'GSX-R750', yearFrom: 2011, yearTo: 2025 },
      { model: 'GSX-R1000', yearFrom: 2017, yearTo: 2025 },
    ],
    images: [PRODUCT_IMAGES.faroLED, PRODUCT_IMAGES.faroLED, PRODUCT_IMAGES.faroLED],
    shortDescription:
      'Luz trasera LED de altísima intensidad con lente ahumado deportivo y patrón de freno secuencial de alta visibilidad.',
    description:
      'Estiliza la cola de tu GSX-R con instalación directa sobre los conectores originales de fábrica sin cortar cables.',
    specs: [
      { label: 'Tecnología', value: 'SMD LED Alta Potencia' },
      { label: 'Funciones', value: 'Posición + Freno + Direccionales Ámbar' },
      { label: 'Instalación', value: 'Plug & Play OEM' },
    ],
    reviews: [],
  },
];

export const getProductBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);

export const getFeaturedProducts = () => PRODUCTS.filter((p) => p.featured);
