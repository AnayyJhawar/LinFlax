export type ShopSegment = 'Essential' | 'Signature' | 'Prestige';

export type ShopColour =
  | 'Classic White'
  | 'Natural Beige'
  | 'Olive Green'
  | 'Khaki'
  | 'Slate Blue'
  | 'Rust';

export type ShopSize = 'M-40' | 'L-42' | 'XL-44';

export interface ColourVariant {
  name: ShopColour;
  hex: string;
  imageUrl: string;
  alt: string;
}

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  segment: ShopSegment;
  colour: ShopColour;
  colourHex: string;
  tagline: string;
  description: string;
  leaSpec: string;
  gsmSpec: string;
  sizes: ShopSize[];
  imageUrl: string;
  colourVariants: ColourVariant[];
}

export interface HomepageCollectionCard {
  id: string;
  segment: ShopSegment;
  title: string;
  tagline: string;
  subtitle: string;
  swatches: ColourVariant[];
  imageUrl: string;
  alt: string;
}

export interface NewsletterResponse {
  ok: boolean;
  message: string;
  alreadySubscribed?: boolean;
}

export interface ContactResponse {
  ok: boolean;
  message: string;
}
