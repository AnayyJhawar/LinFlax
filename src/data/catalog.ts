import type {
  ColourVariant,
  HomepageCollectionCard,
  ShopColour,
  ShopProduct,
  ShopSegment,
  ShopSize,
} from '../types/product.ts';

export const BRAND_LOGO = '/Logo.jpeg';

export const EDITORIAL_MEDIA = {
  heroModel: '/src/assets/images/hero_linen_editorial_1795340209824.jpg',
  heroLinenThreads: '/src/assets/images/hero_linen_threads_1796569349428.jpg',
  heroFlaxCrop: '/src/assets/images/flax_crop_field_1795342045870.jpg',
  heroQualityLoom: '/src/assets/images/linen_loom_weaving_1795342048502.jpg',
  philosophyFabric: '/src/assets/images/linen_fabric_drape_1795342046573.jpg',
  journeyBanner: '/src/assets/images/flax_to_fabric_craft_1796569350219.jpg',
  flaxYarnSpool: '/src/assets/images/flax_flower_yarn_1795342047524.jpg',
  modernLivingModel: '/src/assets/images/about_linen_portrait_1795340209899.jpg',
  preFooterLinen: '/src/assets/images/linen_fabric_drape_1795342046573.jpg',
  fabricMacro: '/src/assets/images/about_fabric_macro_1795340209263.jpg',
  archFlaxWindow: '/src/assets/images/why_linen_arch_1795340210178.jpg',
  woodlandPath: '/src/assets/images/woodland_editorial_banner_1795340209825.jpg',
  storyAtelier: '/src/assets/images/story_atelier_portrait_1795340209116.jpg',
  shirtClassicWhite: '/src/assets/images/shirt_ivory_classic_1795340211158.jpg',
  shirtNaturalBeige: '/src/assets/images/shirt_sandstone_edit_1795340211399.jpg',
  shirtOliveGreen: '/src/assets/images/shirt_weekend_essential_1795340209478.jpg',
  shirtKhaki: '/src/assets/images/shirt_khaki_linen_1796569352067.jpg',
  shirtSlateBlue: '/src/assets/images/shirt_coastal_blue_1795340209540.jpg',
  shirtRust: '/src/assets/images/shirt_rust_linen_1795342049315.jpg',
  journeyHarvesting: '/src/assets/images/journey_harvesting_flax_1796787766930.jpg',
  journeyRetting: '/src/assets/images/journey_retting_flax_1796787768476.jpg',
  journeyBreakingScutching: '/src/assets/images/journey_breaking_scutching_1796787768346.jpg',
  journeyHackling: '/src/assets/images/journey_hackling_fibres_1796787768775.jpg',
  journeyFabricToShirt: '/src/assets/images/journey_fabric_to_shirt_1796787771194.jpg',
} as const;

const ESSENTIAL_VARIANTS: ColourVariant[] = [
  {
    name: 'Classic White',
    hex: '#f4f0e6',
    imageUrl: EDITORIAL_MEDIA.shirtClassicWhite,
    alt: 'Model wearing an Essential Classic White pure flax linen shirt',
  },
  {
    name: 'Natural Beige',
    hex: '#d7c8b0',
    imageUrl: EDITORIAL_MEDIA.shirtNaturalBeige,
    alt: 'Model wearing an Essential Natural Beige pure flax linen shirt',
  },
];

const SIGNATURE_VARIANTS: ColourVariant[] = [
  {
    name: 'Olive Green',
    hex: '#717257',
    imageUrl: EDITORIAL_MEDIA.shirtOliveGreen,
    alt: 'Model wearing a Signature Olive Green pure flax linen shirt',
  },
  {
    name: 'Khaki',
    hex: '#b6a382',
    imageUrl: EDITORIAL_MEDIA.shirtKhaki,
    alt: 'Model wearing a Signature Khaki pure flax linen shirt',
  },
];

const PRESTIGE_VARIANTS: ColourVariant[] = [
  {
    name: 'Slate Blue',
    hex: '#5f7e94',
    imageUrl: EDITORIAL_MEDIA.shirtSlateBlue,
    alt: 'Model wearing a Prestige Slate Blue pure flax linen shirt',
  },
  {
    name: 'Rust',
    hex: '#944e37',
    imageUrl: EDITORIAL_MEDIA.shirtRust,
    alt: 'Model wearing a Prestige Rust pure flax linen shirt',
  },
];

export const HOMEPAGE_COLLECTION_CARDS: HomepageCollectionCard[] = [
  {
    id: 'essential',
    segment: 'Essential',
    title: 'Essential',
    tagline: 'Timeless everyday linen.',
    subtitle: 'Classic White / Natural Beige',
    swatches: ESSENTIAL_VARIANTS,
    imageUrl: ESSENTIAL_VARIANTS[0].imageUrl,
    alt: ESSENTIAL_VARIANTS[0].alt,
  },
  {
    id: 'signature',
    segment: 'Signature',
    title: 'Signature',
    tagline: 'Refined colors and versatile styling',
    subtitle: 'Olive Green / Khaki',
    swatches: SIGNATURE_VARIANTS,
    imageUrl: SIGNATURE_VARIANTS[0].imageUrl,
    alt: SIGNATURE_VARIANTS[0].alt,
  },
  {
    id: 'prestige',
    segment: 'Prestige',
    title: 'Prestige',
    tagline: 'Elevated colors and distinctive details',
    subtitle: 'Slate Blue / Rust',
    swatches: PRESTIGE_VARIANTS,
    imageUrl: PRESTIGE_VARIANTS[0].imageUrl,
    alt: PRESTIGE_VARIANTS[0].alt,
  },
];

export const SHOP_SEGMENTS: {
  key: ShopSegment;
  tagline: string;
  subtitle: string;
  description: string;
}[] = [
  {
    key: 'Essential',
    tagline: 'Timeless everyday linen.',
    subtitle: 'Classic White / Natural Beige',
    description: 'Timeless everyday linen.',
  },
  {
    key: 'Signature',
    tagline: 'Refined colors and versatile styling',
    subtitle: 'Olive Green / Khaki',
    description: 'Refined colors and versatile styling',
  },
  {
    key: 'Prestige',
    tagline: 'Elevated colors and distinctive details',
    subtitle: 'Slate Blue / Rust',
    description: 'Elevated colors and distinctive details',
  },
];

export const SHOP_COLOURS: { name: ShopColour; hex: string }[] = [
  { name: 'Classic White', hex: '#f4f0e6' },
  { name: 'Natural Beige', hex: '#d7c8b0' },
  { name: 'Olive Green', hex: '#717257' },
  { name: 'Khaki', hex: '#b6a382' },
  { name: 'Slate Blue', hex: '#5f7e94' },
  { name: 'Rust', hex: '#944e37' },
];

export const SHOP_SIZES: ShopSize[] = ['M-40', 'L-42', 'XL-44'];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'lfx-essential-white',
    slug: 'essential-classic-white',
    name: 'Essential Classic White',
    segment: 'Essential',
    colour: 'Classic White',
    colourHex: '#f4f0e6',
    tagline: 'Timeless everyday linen.',
    description:
      'Woven from 100% lab-tested European flax for clean breathability and effortless everyday polish.',
    leaSpec: '60 LEA Pure Flax',
    gsmSpec: '155 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtClassicWhite,
    colourVariants: ESSENTIAL_VARIANTS,
  },
  {
    id: 'lfx-essential-beige',
    slug: 'essential-natural-beige',
    name: 'Essential Natural Beige',
    segment: 'Essential',
    colour: 'Natural Beige',
    colourHex: '#d7c8b0',
    tagline: 'Timeless everyday linen.',
    description:
      'Pre-washed for immediate softness and a relaxed, architectural drape across warm afternoons.',
    leaSpec: '60 LEA Pure Flax',
    gsmSpec: '160 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtNaturalBeige,
    colourVariants: ESSENTIAL_VARIANTS,
  },
  {
    id: 'lfx-signature-olive',
    slug: 'signature-olive-green',
    name: 'Signature Olive Green',
    segment: 'Signature',
    colour: 'Olive Green',
    colourHex: '#717257',
    tagline: 'Refined colors and versatile styling',
    description:
      'Small-batch dyed pure flax with fine single-needle seams and natural mother-of-pearl buttons.',
    leaSpec: '70 LEA Pure Flax',
    gsmSpec: '165 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtOliveGreen,
    colourVariants: SIGNATURE_VARIANTS,
  },
  {
    id: 'lfx-signature-khaki',
    slug: 'signature-khaki',
    name: 'Signature Khaki',
    segment: 'Signature',
    colour: 'Khaki',
    colourHex: '#b6a382',
    tagline: 'Refined colors and versatile styling',
    description:
      'Balances tailored refinement with lived-in ease—equally suited to studio days and unhurried travel.',
    leaSpec: '70 LEA Pure Flax',
    gsmSpec: '165 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtKhaki,
    colourVariants: SIGNATURE_VARIANTS,
  },
  {
    id: 'lfx-prestige-slate',
    slug: 'prestige-slate-blue',
    name: 'Prestige Slate Blue',
    segment: 'Prestige',
    colour: 'Slate Blue',
    colourHex: '#5f7e94',
    tagline: 'Elevated colors and distinctive details',
    description:
      'Luminous high-LEA linen offering an exceptionally smooth handfeel and poised drape.',
    leaSpec: '80 LEA Pure Flax',
    gsmSpec: '150 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtSlateBlue,
    colourVariants: PRESTIGE_VARIANTS,
  },
  {
    id: 'lfx-prestige-rust',
    slug: 'prestige-rust',
    name: 'Prestige Rust',
    segment: 'Prestige',
    colour: 'Rust',
    colourHex: '#944e37',
    tagline: 'Elevated colors and distinctive details',
    description:
      'Crafted from our finest lab-certified flax yarn for evening dinners, warm seasons, and lasting character.',
    leaSpec: '80 LEA Pure Flax',
    gsmSpec: '155 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtRust,
    colourVariants: PRESTIGE_VARIANTS,
  },
];
