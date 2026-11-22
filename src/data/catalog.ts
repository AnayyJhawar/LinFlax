import type {
  HomepageCollectionCard,
  ShopColour,
  ShopProduct,
  ShopSegment,
  ShopSize,
} from '../types/product.ts';

export const BRAND_LOGO = '/Logo.jpeg';

export const EDITORIAL_MEDIA = {
  heroModel: '/src/assets/images/hero_linen_editorial_1795340209824.jpg',
  heroFlaxCrop: '/src/assets/images/flax_crop_field_1795342045870.jpg',
  heroQualityLoom: '/src/assets/images/linen_loom_weaving_1795342048502.jpg',
  philosophyFabric: '/src/assets/images/linen_fabric_drape_1795342046573.jpg',
  journeyBanner: '/src/assets/images/flax_flower_yarn_1795342047524.jpg',
  modernLivingModel: '/src/assets/images/about_linen_portrait_1795340209899.jpg',
  preFooterLinen: '/src/assets/images/linen_fabric_drape_1795342046573.jpg',
  fabricMacro: '/src/assets/images/about_fabric_macro_1795340209263.jpg',
  archFlaxWindow: '/src/assets/images/why_linen_arch_1795340210178.jpg',
  woodlandPath: '/src/assets/images/woodland_editorial_banner_1795340209825.jpg',
  storyAtelier: '/src/assets/images/story_atelier_portrait_1795340209116.jpg',
  shirtClassicWhite: '/src/assets/images/shirt_ivory_classic_1795340211158.jpg',
  shirtNaturalBeige: '/src/assets/images/shirt_sandstone_edit_1795340211399.jpg',
  shirtOliveGreen: '/src/assets/images/shirt_weekend_essential_1795340209478.jpg',
  shirtSlateBlue: '/src/assets/images/shirt_coastal_blue_1795340209540.jpg',
  shirtRust: '/src/assets/images/shirt_rust_linen_1795342049315.jpg',
} as const;

export const HOMEPAGE_COLLECTION_CARDS: HomepageCollectionCard[] = [
  {
    id: 'essential',
    segment: 'Essential',
    title: 'Essential',
    subtitle: 'Classic White / Natural Beige',
    swatches: [
      { name: 'Classic White', hex: '#f4f0e6' },
      { name: 'Natural Beige', hex: '#d7c8b0' },
    ],
    imageUrl: EDITORIAL_MEDIA.shirtClassicWhite,
    alt: 'Model wearing an Essential Classic White pure flax linen shirt',
  },
  {
    id: 'signature',
    segment: 'Signature',
    title: 'Signature',
    subtitle: 'Olive Green / Khaki',
    swatches: [
      { name: 'Olive Green', hex: '#717257' },
      { name: 'Khaki', hex: '#b6a382' },
    ],
    imageUrl: EDITORIAL_MEDIA.shirtOliveGreen,
    alt: 'Model wearing a Signature Olive Green pure flax linen shirt',
  },
  {
    id: 'prestige',
    segment: 'Prestige',
    title: 'Prestige',
    subtitle: 'Slate Blue / Rust',
    swatches: [
      { name: 'Slate Blue', hex: '#5f7e94' },
      { name: 'Rust', hex: '#944e37' },
    ],
    imageUrl: EDITORIAL_MEDIA.shirtSlateBlue,
    alt: 'Model wearing a Prestige Slate Blue pure flax linen shirt',
  },
];

export const SHOP_SEGMENTS: {
  key: ShopSegment;
  subtitle: string;
  description: string;
}[] = [
  {
    key: 'Essential',
    subtitle: 'Classic White / Natural Beige',
    description:
      'Foundational pure flax shirts woven for effortless daily rotation and crisp, sunlit versatility.',
  },
  {
    key: 'Signature',
    subtitle: 'Olive Green / Khaki',
    description:
      'Grounded botanical tones in fine long-staple linen, tailored for calm presence from weekday to weekend.',
  },
  {
    key: 'Prestige',
    subtitle: 'Slate Blue / Rust',
    description:
      'Our finest high-LEA European flax weaves in deep mineral-washed tones with luminous natural drape.',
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
    tagline: 'Pure unbleached daylight crispness with a tailored soft collar.',
    description:
      'Woven from 100% lab-tested European flax for clean breathability and effortless everyday polish.',
    leaSpec: '60 LEA Pure Flax',
    gsmSpec: '155 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtClassicWhite,
  },
  {
    id: 'lfx-essential-beige',
    slug: 'essential-natural-beige',
    name: 'Essential Natural Beige',
    segment: 'Essential',
    colour: 'Natural Beige',
    colourHex: '#d7c8b0',
    tagline: 'Warm oatmeal sandstone linen showcasing organic flax slub character.',
    description:
      'Pre-washed for immediate softness and a relaxed, architectural drape across warm afternoons.',
    leaSpec: '60 LEA Pure Flax',
    gsmSpec: '160 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtNaturalBeige,
  },
  {
    id: 'lfx-signature-olive',
    slug: 'signature-olive-green',
    name: 'Signature Olive Green',
    segment: 'Signature',
    colour: 'Olive Green',
    colourHex: '#717257',
    tagline: 'Weathered olive-leaf linen cut for understated modern composure.',
    description:
      'Small-batch dyed pure flax with fine single-needle seams and natural mother-of-pearl buttons.',
    leaSpec: '70 LEA Pure Flax',
    gsmSpec: '165 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtOliveGreen,
  },
  {
    id: 'lfx-signature-khaki',
    slug: 'signature-khaki',
    name: 'Signature Khaki',
    segment: 'Signature',
    colour: 'Khaki',
    colourHex: '#b6a382',
    tagline: 'Sun-warmed earth khaki with structured collar roll and airy weave.',
    description:
      'Balances tailored refinement with lived-in ease—equally suited to studio days and unhurried travel.',
    leaSpec: '70 LEA Pure Flax',
    gsmSpec: '165 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.modernLivingModel,
  },
  {
    id: 'lfx-prestige-slate',
    slug: 'prestige-slate-blue',
    name: 'Prestige Slate Blue',
    segment: 'Prestige',
    colour: 'Slate Blue',
    colourHex: '#5f7e94',
    tagline: 'Coastal mineral slate blue spun from extra-long staple flax.',
    description:
      'Luminous high-LEA linen offering an exceptionally smooth handfeel and poised drape.',
    leaSpec: '80 LEA Pure Flax',
    gsmSpec: '150 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtSlateBlue,
  },
  {
    id: 'lfx-prestige-rust',
    slug: 'prestige-rust',
    name: 'Prestige Rust',
    segment: 'Prestige',
    colour: 'Rust',
    colourHex: '#944e37',
    tagline: 'Deep terracotta rust linen rich in warmth and natural depth.',
    description:
      'Crafted from our finest lab-certified flax yarn for evening dinners, warm seasons, and lasting character.',
    leaSpec: '80 LEA Pure Flax',
    gsmSpec: '155 GSM',
    sizes: ['M-40', 'L-42', 'XL-44'],
    imageUrl: EDITORIAL_MEDIA.shirtRust,
  },
];
