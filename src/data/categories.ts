import { PRODUCT_IMAGES } from './images';

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  subcategories: string[];
}

export const CATEGORIES: Category[] = [
  {
    slug: 'aceites-y-lubricantes',
    name: 'Aceites y Lubricantes',
    shortName: 'Aceites\ny Lubricantes',
    description: 'Lubricantes sintéticos ECSTAR, refrigerantes y líquidos de freno aprobados para motores Suzuki.',
    image: PRODUCT_IMAGES.aceiteBidon,
    subcategories: ['Aceite 4T Sintético', 'Aceite Semi-Sintético', 'Líquido de Frenos', 'Refrigerante'],
  },
  {
    slug: 'frenos',
    name: 'Frenos',
    shortName: 'Frenos',
    description: 'Pastillas sinterizadas, discos flotantes perforados y mangueras de alta precisión para frenado seguro.',
    image: PRODUCT_IMAGES.discoFreno,
    subcategories: ['Pastillas de Freno', 'Discos de Freno', 'Calipers y Kits'],
  },
  {
    slug: 'encendido',
    name: 'Encendido',
    shortName: 'Encendido',
    description: 'Bujías de iridio NGK, bobinas Denso y módulos CDI para un arranque inmediato y chispa constante.',
    image: PRODUCT_IMAGES.bujiasPar,
    subcategories: ['Bujías Iridium', 'Bobinas de Encendido', 'Estatores y Reguladores'],
  },
  {
    slug: 'filtros',
    name: 'Filtros',
    shortName: 'Filtros',
    description: 'Filtros de aire de alto flujo, filtros de aceite OEM y filtros de combustible que protegen tu motor.',
    image: PRODUCT_IMAGES.filtroAceite,
    subcategories: ['Filtros de Aire', 'Filtros de Aceite', 'Filtros de Combustible'],
  },
  {
    slug: 'transmision',
    name: 'Transmisión',
    shortName: 'Transmisión',
    description: 'Kits de arrastre reforzados, cadenas O-Ring / X-Ring D.I.D y discos de embrague de alto torque.',
    image: PRODUCT_IMAGES.kitArrastre,
    subcategories: ['Kits de Arrastre', 'Cadenas Reforzadas', 'Discos de Embrague'],
  },
  {
    slug: 'baterias',
    name: 'Baterías',
    shortName: 'Baterías',
    description: 'Baterías AGM selladas y de gel libres de mantenimiento con alto poder de arranque en frío.',
    image: PRODUCT_IMAGES.bateriaAGM,
    subcategories: ['Baterías AGM', 'Baterías de Litio', 'Cargadores'],
  },
  {
    slug: 'iluminacion',
    name: 'Iluminación',
    shortName: 'Iluminación',
    description: 'Faros LED de proyección, luces traseras integradas y direccionales secuenciales de alta visibilidad.',
    image: PRODUCT_IMAGES.faroLED,
    subcategories: ['Faros Delanteros LED', 'Stops Traseros', 'Direccionales'],
  },
];

export const getCategoryBySlug = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);
