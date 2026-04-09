// ─────────────────────────────────────────────
// Tomahawk Saddle — TypeScript Types
// ─────────────────────────────────────────────

export type Language = 'en' | 'pt';

// ── Step 1 ────────────────────────────────────
export interface CustomerInfo {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  // PT only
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
  seatSize: SeatSize;
  treeType: TreeType;
  gulletSize: GulletSize;
  gulletOther?: string; // required when gulletSize === 'other'
  saddleBuild: SaddleBuild;
  // conditional on saddleBuild
  style?: HybridStyle;           // Hybrid only
  neopreneType?: NeopreneType;   // Full Neoprene only
  neopreneColor?: NeopreneColor; // Hybrid | Full Neoprene
}

// ── Step 3 ────────────────────────────────────
export type SkirtStyle = 'Square' | '45°' | 'Square Rounded' | 'Rounded' | 'Relief';
export type CantleStyle = 'Cheyenne Roll' | 'Pencil Roll' | 'Silver Laced';
export type FenderStyle = '45°' | 'Square' | 'Round';
export type FenderHeight = '45cm' | '39cm' | '33.5cm';
export type StirrupType = 'Wood Latego' | 'Wood Black' | 'Aluminium Visalia' | 'Aluminium Offset';
export type JockeySeat = 'Round' | 'Rounded' | 'Square' | '45°';
export type SeatStyle = 'Inlay' | 'Hard' | 'Padded Smooth' | 'Stitched';
export type SeatOptions =
  | 'Suede 01 Turquoise Green' | 'Suede 02 Turquoise Blue' | 'Suede 03 Royal Blue'
  | 'Suede 04 Purple' | 'Suede 05 Red' | 'Suede 06 Pink' | 'Suede 07 Moss Green'
  | 'Suede 08 Grey' | 'Suede 09 Dark Brown' | 'Suede 10 Brown' | 'Suede 11 Light Brown'
  | 'Suede 12 Cream' | 'Suede 13 Black'
  | 'Smooth 14 Black' | 'Smooth 15 Coffee' | 'Smooth 16 Brown' | 'Smooth 17 Tan';

export interface Design {
  skirtStyle: SkirtStyle;
  cantleStyle: CantleStyle;
  fenderStyle: FenderStyle;
  fenderHeight: FenderHeight;
  stirrups: StirrupType;
  stirrupSize?: string;          // from interactive table, required when section active
  jockeySeat: JockeySeat;
  seatStyle: SeatStyle;
  seatOptions?: SeatOptions;     // required when seatStyle !== 'Hard'
}

// ── Step 4 ────────────────────────────────────
export type TooledCoverage = 'plain' | '1/6' | '1/8' | '1/8 fenders' | '3/4' | '3/4 fenders' | '3/4 seat' | '3/4 seat+fenders' | '7/8' | '7/8 seat' | 'Full';
export type LeatherColor = 'Roughout 01' | 'Roughout 02' | 'Roughout 03' | 'Roughout 04' | 'Smooth 02 Tan' | 'Smooth 03 Natural' | 'Smooth 04 Black' | 'Smooth 01 Chocolate';
export type LeatherColorTooled = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
export type ToolingPattern = 'None' | 'F01' | 'F02' | 'F03' | 'F04' | 'F05' | 'F06' | 'F07' | 'F08' | 'F09' | 'F10' | 'F11' | 'F12' | 'F13' | 'F14' | 'F15' | 'F16' | 'F18' | 'F020' | 'G01' | 'G02' | 'G03' | 'G04' | 'G05' | 'G06' | 'G07' | 'G08' | 'G09' | 'G10' | 'G11' | 'G12' | 'G13' | 'G14' | 'G15' | 'G16' | 'H01';
export type ToolingPatternBorder = 'B01' | 'B02' | 'B03' | 'B04' | 'B05' | 'B06' | 'B07';

export interface Tooling {
  // required only for Full Leather
  tooledCoverage?: TooledCoverage;
  // required for Full Leather | Hybrid
  leatherColor?: LeatherColor;
  // required when tooledCoverage !== 'plain' AND toolingPattern !== 'None'
  leatherColorTooled?: LeatherColorTooled;
  // required when tooledCoverage !== 'plain' OR build === 'Hybrid'
  toolingPattern?: ToolingPattern;
  // required when tooledCoverage !== 'plain'
  toolingPatternBorder?: ToolingPatternBorder;
}

// ── Step 5 ────────────────────────────────────
export type LiningType = 'Suede' | 'Fleece';
export type RiggingStyle =
  // leather builds
  | 'Double' | 'InskirtPlate' | 'Drop Down'
  // neoprene builds
  | 'Drop Double Square' | 'Drop Down Neoprene' | 'Double Round';

export interface LiningRigging {
  liningType: LiningType;
  riggingStyle: RiggingStyle; // InskirtPlate only available when liningType === 'Fleece'
}

// ── Step 6 ────────────────────────────────────
export type BuckstitchingStyle = 'None' | 'X Buckstitch';
export type StudsStyle = 'None' | 'Single Studs' | 'Double Studs' | 'Single Buckstitching Studs' | 'Double Buckstitching Studs';
export type StudsColor = 'Copper' | 'Silver';
export type AccessoryItem =
  | 'Hoof Pick Holder' | 'Hoof Pick Holder on Skirt'
  | 'Rig Guard' | 'Full Back Cinch'
  | 'Saddle String 4 or 6' | 'Back Cinch Hole Only';

export interface Accessories {
  buckstitching: BuckstitchingStyle;
  buckStitchColor?: string;      // required when buckstitching !== 'None'
  studs: StudsStyle;
  studsColors?: StudsColor;      // required when studs !== 'None'
  accessoriesGroup?: AccessoryItem[];
  saddleStringQuantity?: number; // required when accessoriesGroup includes 'Saddle String 4 or 6'
}

// ── Step 7 ────────────────────────────────────
export type BackCinch = 'No Back Cinch' | 'Full Back Cinch';
export type BackSkirt = 'Spinal Relief' | 'Regular';
export type ConchoNumber = `${number}`; // '1' to '111'
export type ShippingMethod = 'Local Pickup' | 'Ship to Address';
export type PaymentMethod = 'PayPal' | 'Venmo' | 'e-Transfer' | 'Credit Card' | 'Other';

export interface Finish {
  backCinch: BackCinch;
  backSkirt: BackSkirt;
  conchos: ConchoNumber;
  specialNotes?: string;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  otherPaymentMethod?: string;   // required when paymentMethod === 'Other'
  // calculated
  price?: number;
  deposit?: number;
  balanceDue?: number;
}

// ── Full Form State ───────────────────────────
export interface SaddleFormData {
  customer: CustomerInfo;
  specs: SaddleSpecs;
  design: Design;
  tooling: Tooling;        // empty/skipped when saddleBuild === 'Full Neoprene'
  liningRigging: LiningRigging;
  accessories: Accessories;
  finish: Finish;
}

// ── Wizard State ──────────────────────────────
export type StepId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface WizardStep {
  id: StepId;
  label: string;
  labelPt: string;
  sub: string;
  subPt: string;
  desc: string;
  descPt: string;
}

export interface WizardState {
  currentStep: StepId;
  totalSteps: 7;
  completedSteps: StepId[];
  skippedSteps: StepId[]; // [4] when Full Neoprene
  formData: Partial<SaddleFormData>;
  language: Language;
}

// ── Conditional Field Rules ───────────────────
export interface ConditionalRule<T extends keyof SaddleFormData = keyof SaddleFormData> {
  field: string;
  condition: (formData: Partial<SaddleFormData>) => boolean;
}

export const conditionalRules: ConditionalRule[] = [
  { field: 'specs.gulletOther',              condition: (f) => f.specs?.gulletSize === 'other' },
  { field: 'specs.style',                    condition: (f) => f.specs?.saddleBuild === 'Hybrid' },
  { field: 'specs.neopreneType',             condition: (f) => f.specs?.saddleBuild === 'Full Neoprene' },
  { field: 'specs.neopreneColor',            condition: (f) => f.specs?.saddleBuild === 'Hybrid' || f.specs?.saddleBuild === 'Full Neoprene' },
  { field: 'design.seatOptions',             condition: (f) => f.design?.seatStyle !== 'Hard' },
  { field: 'tooling.tooledCoverage',         condition: (f) => f.specs?.saddleBuild === 'Full Leather' },
  { field: 'tooling.leatherColor',           condition: (f) => f.specs?.saddleBuild === 'Full Leather' || f.specs?.saddleBuild === 'Hybrid' },
  { field: 'tooling.toolingPattern',         condition: (f) => f.tooling?.tooledCoverage !== 'plain' || f.specs?.saddleBuild === 'Hybrid' },
  { field: 'tooling.toolingPatternBorder',   condition: (f) => !!f.tooling?.tooledCoverage && f.tooling.tooledCoverage !== 'plain' },
  { field: 'tooling.leatherColorTooled',     condition: (f) => f.specs?.saddleBuild !== 'Full Neoprene' && f.tooling?.tooledCoverage !== 'plain' && f.tooling?.toolingPattern !== 'None' },
  { field: 'liningRigging.riggingStyle',     condition: (f) => f.liningRigging?.liningType === 'Fleece' || f.liningRigging?.riggingStyle !== 'InskirtPlate' },
  { field: 'accessories.buckStitchColor',    condition: (f) => f.accessories?.buckstitching !== 'None' },
  { field: 'accessories.studsColors',        condition: (f) => f.accessories?.studs !== 'None' },
  { field: 'accessories.saddleStringQuantity', condition: (f) => !!f.accessories?.accessoriesGroup?.includes('Saddle String 4 or 6') },
  { field: 'finish.otherPaymentMethod',      condition: (f) => f.finish?.paymentMethod === 'Other' },
];

// ── Price Calculator ──────────────────────────
export interface PriceModifiers {
  saddleBuild: Partial<Record<SaddleBuild, number>>;
  seatStyle: Partial<Record<SeatStyle, number>>;
  accessoriesGroup: Partial<Record<AccessoryItem, number>>;
}

export const priceModifiers: PriceModifiers = {
  saddleBuild: {
    'Full Leather': 2399,
    'Hybrid': 1799,
    'Full Neoprene': 1500,
  },
  seatStyle: {
    'Inlay': 50,
  },
  accessoriesGroup: {
    'Hoof Pick Holder': 15,
    'Hoof Pick Holder on Skirt': 15,
    'Rig Guard': 25,
    'Full Back Cinch': 35,
    'Saddle String 4 or 6': 20,
    'Back Cinch Hole Only': 10,
  },
};

export function calculatePrice(formData: Partial<SaddleFormData>): number {
  let total = 0;
  const build = formData.specs?.saddleBuild;
  const seat = formData.design?.seatStyle;
  const accessories = formData.accessories?.accessoriesGroup ?? [];

  if (build) total += priceModifiers.saddleBuild[build] ?? 0;
  if (seat) total += priceModifiers.seatStyle[seat] ?? 0;
  accessories.forEach((acc) => { total += priceModifiers.accessoriesGroup[acc] ?? 0; });

  return total;
}
