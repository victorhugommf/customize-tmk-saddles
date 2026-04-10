export type Language = 'en' | 'pt';

// ── Step 1 ────────────────────────────────────
export interface CustomerInfo {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  postalCode?: string;
  addressNumber?: string;
}

// ── Step 2 ────────────────────────────────────
export type SeatSize = '12' | '12.5' | '13' | '13.5' | '14' | '14.5' | '15' | '15.5' | '16';
export type TreeType = 'SAFE' | 'BEAR' | 'PERFORMANCE' | 'CLASSIC';
export type GulletSize = '6.5' | '6.75' | '7' | '7.25' | 'other';
export type SaddleBuild = 'Full Leather' | 'Hybrid' | 'Full Neoprene';
export type HybridStyle = '01' | '02' | '03' | '04' | '05' | '06';
export type NeopreneType = 'Neoprene Mista' | 'Neoprene Virada';
export type NeopreneColor =
  | 'Suede 01 Turquoise Green' | 'Suede 02 Turquoise Blue' | 'Suede 03 Royal Blue'
  | 'Suede 04 Purple' | 'Suede 05 Red' | 'Suede 06 Pink' | 'Suede 07 Moss Green'
  | 'Suede 08 Grey' | 'Suede 09 Dark Brown' | 'Suede 10 Brown' | 'Suede 11 Light Brown'
  | 'Suede 12 Cream' | 'Suede 13 Black'
  | 'Smooth 14 Black' | 'Smooth 15 Coffee' | 'Smooth 16 Brown' | 'Smooth 17 Tan';

export interface SaddleSpecs {
  seatSize?: SeatSize;
  treeType?: TreeType;
  gulletSize?: GulletSize;
  gulletOther?: string;
  saddleBuild?: SaddleBuild;
  style?: HybridStyle;
  neopreneType?: NeopreneType;
  neopreneColor?: NeopreneColor;
}

// ── Step 3 ────────────────────────────────────
export type SkirtStyle = 'Square' | '45°' | 'Square Rounded' | 'Rounded' | 'Relief';
export type CantleStyle = 'Cheyenne Roll' | 'Pencil Roll' | 'Silver Laced';
export type FenderStyle = '45°' | 'Square' | 'Round';
export type FenderHeight = '45cm' | '39cm' | '33.5cm';
export type StirrupType = 'Wood Chestnut' | 'Wood Latego' | 'Wood Black' | 'Aluminium Black' | 'Aluminium Chocolate';
export type JockeySeat = 'Round' | 'Rounded' | 'Square' | '45°';
export type SeatStyle = 'Inlay' | 'Hard' | 'Padded Smooth' | 'Stitched';
export type SeatOptions =
  | 'Suede 01 Turquoise Green' | 'Suede 02 Turquoise Blue' | 'Suede 03 Royal Blue'
  | 'Suede 04 Purple' | 'Suede 05 Red' | 'Suede 06 Pink' | 'Suede 07 Moss Green'
  | 'Suede 08 Grey' | 'Suede 09 Dark Brown' | 'Suede 10 Brown' | 'Suede 11 Light Brown'
  | 'Suede 12 Cream' | 'Suede 13 Black'
  | 'Smooth 14 Black' | 'Smooth 15 Coffee' | 'Smooth 16 Brown' | 'Smooth 17 Tan';

export interface Design {
  skirtStyle?: SkirtStyle;
  cantleStyle?: CantleStyle;
  fenderStyle?: FenderStyle;
  fenderHeight?: FenderHeight;
  stirrups?: StirrupType;
  stirrupSize?: string;
  jockeySeat?: JockeySeat;
  seatStyle?: SeatStyle;
  seatOptions?: SeatOptions;
}

// ── Step 4 ────────────────────────────────────
export type TooledCoverage = 'plain' | '1/6' | '1/8' | '1/8 fenders' | '3/4' | '3/4 fenders' | '3/4 seat' | '3/4 seat+fenders' | '7/8' | '7/8 seat' | 'Full';
export type LeatherColor = 'Roughout 01' | 'Roughout 02' | 'Roughout 03' | 'Roughout 04' | 'Smooth 01 Chocolate' | 'Smooth 02 Tan' | 'Smooth 03 Natural' | 'Smooth 04 Black';
export type LeatherColorTooled = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
export type ToolingPattern = 'None' | 'F01' | 'F02' | 'F03' | 'F04' | 'F05' | 'F06' | 'F07' | 'F08' | 'F09' | 'F10' | 'F11' | 'F12' | 'F13' | 'F14' | 'F15' | 'F16' | 'F18' | 'F020' | 'G01' | 'G02' | 'G03' | 'G04' | 'G05' | 'G06' | 'G07' | 'G08' | 'G09' | 'G10' | 'G11' | 'G12' | 'G13' | 'G14' | 'G15' | 'G16' | 'H01';
export type ToolingPatternBorder = 'B01' | 'B02' | 'B03' | 'B04' | 'B05' | 'B06' | 'B07';

export interface Tooling {
  tooledCoverage?: TooledCoverage;
  leatherColor?: LeatherColor;
  leatherColorTooled?: LeatherColorTooled;
  toolingPattern?: ToolingPattern;
  toolingPatternBorder?: ToolingPatternBorder;
}

// ── Step 5 ────────────────────────────────────
export type LiningType = 'Suede' | 'Fleece';
export type RiggingStyle = 'Double' | 'InskirtPlate' | 'Drop Down' | 'Drop Double Square' | 'Drop Down Neoprene' | 'Double Round';

export interface LiningRigging {
  liningType?: LiningType;
  riggingStyle?: RiggingStyle;
}

// ── Step 6 ────────────────────────────────────
export type BuckstitchingStyle = 'None' | 'Single Buckstitch' | 'Double Buckstitch' | 'X Buckstitch';
export type StudsStyle = 'None' | 'Single Studs' | 'Double Studs' | 'Single Buckstitching Studs' | 'Double Buckstitching Studs';
export type StudsColor = 'Copper' | 'Silver';
export type AccessoryItem = 'Hoof Pick Holder' | 'Hoof Pick Holder on Skirt' | 'Rig Guard' | 'Full Back Cinch' | 'Saddle String 4 or 6' | 'Back Cinch Hole Only';

export interface Accessories {
  buckstitching?: BuckstitchingStyle;
  buckStitchColor?: string;
  studs?: StudsStyle;
  studsColors?: StudsColor;
  accessoriesGroup?: AccessoryItem[];
  saddleStringQuantity?: number;
}

// ── Step 7 ────────────────────────────────────
export type BackCinch = 'No Back Cinch' | 'Full Back Cinch';
export type BackSkirt = 'Spinal Relief' | 'Regular';
export type ShippingMethod = 'Local Pickup' | 'Ship to Address';
export type PaymentMethod = 'PayPal' | 'Venmo' | 'e-Transfer' | 'Credit Card' | 'Other';

export interface Finish {
  backCinch?: BackCinch;
  backSkirt?: BackSkirt;
  conchos?: string;
  specialNotes?: string;
  shippingMethod?: ShippingMethod;
  paymentMethod?: PaymentMethod;
  otherPaymentMethod?: string;
  price?: number;
  deposit?: number;
  depositPercent?: number;
  balanceDue?: number;
}

// ── Full Form ─────────────────────────────────
export interface SaddleFormData {
  customer: Partial<CustomerInfo>;
  specs: Partial<SaddleSpecs>;
  design: Partial<Design>;
  tooling: Partial<Tooling>;
  liningRigging: Partial<LiningRigging>;
  accessories: Partial<Accessories>;
  finish: Partial<Finish>;
}

export type StepId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export const STEP_LABELS: Record<StepId, { en: string; pt: string; sub_en: string; sub_pt: string }> = {
  1: { en: 'Customer Info',    pt: 'Cliente',          sub_en: 'Name, phone, email',    sub_pt: 'Nome, telefone, email' },
  2: { en: 'Saddle Specs',     pt: 'Especificações',   sub_en: 'Build, tree, gullet',   sub_pt: 'Modelo, armação, gullet' },
  3: { en: 'Design',           pt: 'Personalização',   sub_en: 'Skirt, fender, seat',   sub_pt: 'Aba, paralama, assento' },
  4: { en: 'Tooling',          pt: 'Bordado',          sub_en: 'Leather & patterns',    sub_pt: 'Couro e padrões' },
  5: { en: 'Lining & Rigging', pt: 'Forro & Rigging',  sub_en: 'Lining, rigging',       sub_pt: 'Forro e argolas' },
  6: { en: 'Accessories',      pt: 'Acessórios',       sub_en: 'Stitching, studs',      sub_pt: 'Tenteado e tachas' },
  7: { en: 'Saddle Back',       pt: 'Acabamento Traseiro', sub_en: 'Conchos, back cinch',  sub_pt: 'Conchos e barrigueira' },
  8: { en: 'Review',           pt: 'Revisão',          sub_en: 'Check your order',      sub_pt: 'Confira seu pedido' },
  9: { en: 'Generate PDF',     pt: 'Gerar PDF',        sub_en: 'Export & send',         sub_pt: 'Exportar e enviar' },
};
