/**
 * Bilingual, structured ingredient data for the PROVE+ product pages.
 *
 * This is the single source of truth consumed by every "Key Ingredients"
 * design variant. Keeping the data here (rather than in the i18n JSON) lets
 * each variant render the same facts differently without duplicating content.
 *
 * Thai names for FLOWPRO come verbatim from the official product document.
 * ALLERPRO and LUMIPRO Thai names are transliterated using the same conventions
 * and should be verified by the client before launch.
 */

export type Locale = 'th' | 'en';

/** A localised string. Pick with `localise(value, locale)`. */
export interface LStr {
  en: string;
  th: string;
}

export function localise(value: LStr, locale: Locale): string {
  return value[locale] ?? value.en;
}

export type IngredientCategory =
  | 'probiotic'
  | 'prebiotic'
  | 'vitamin'
  | 'immune'
  | 'postbiotic'
  | 'other';

export interface Ingredient {
  /** Display name (e.g. genus/species or compound name). */
  name: LStr;
  /** Optional sub-label: strain code, percentage, abbreviation. */
  detail?: LStr;
  /** Amount in milligrams — numeric, used for sorting. */
  amountMg: number;
  /** Pre-formatted amount string for display (milligrams). */
  amount: string;
  category: IngredientCategory;
  /** Short benefit description, used by the "detailed" (accordion) variant. */
  blurb?: LStr;
}

export interface ProductIngredients {
  /** Ordered (highest amount first) active ingredients per sachet. */
  ingredients: Ingredient[];
  /** Empty until the official list is confirmed; the footer hides it. */
  additives: LStr[];
  /** Thai FDA (อย.) number; omitted until registered, and the footer hides it. */
  fdaNumber?: string;
  /** Accent colours so each product keeps its own identity in every variant. */
  accent: ProductAccent;
}

export interface ProductAccent {
  /** Primary fill (buttons, table header, accents). */
  solid: string;
  /** Darker shade for hover / emphasis text. */
  deep: string;
  /** Very soft tint for icon chips / hero panels. */
  soft: string;
  /** Tint behind the product gallery, matches the live page. */
  surface: string;
}

const VITAMIN_C: Ingredient = {
  name: { en: 'Ascorbic Acid (Vitamin C)', th: 'กรดแอสคอร์บิก (วิตามินซี)' },
  detail: { en: '100%', th: '100%' },
  amountMg: 0, // overridden per product below
  amount: '',
  category: 'vitamin',
  blurb: {
    en: 'Supports normal immune function and acts as an antioxidant.',
    th: 'ช่วยเสริมการทำงานของระบบภูมิคุ้มกันและเป็นสารต้านอนุมูลอิสระ',
  },
};

export const PRODUCT_INGREDIENTS: Record<'flowpro' | 'allerpro' | 'lumipro' | 'bloompro' | 'slinepro', ProductIngredients> = {
  flowpro: {
    accent: { solid: '#5d6fcd', deep: '#4554a4', soft: '#e9edff', surface: '#e5ecfe' },
    fdaNumber: '10-3-11368-5-0001',
    additives: [
      { en: 'Stabilizer (INS 414)', th: 'สารทำให้คงตัว (INS 414)' },
      { en: 'Anti-caking agent (INS 551)', th: 'สารป้องกันการจับเป็นก้อน (INS 551)' },
      { en: 'Acidity regulator (INS 330)', th: 'สารควบคุมความเป็นกรด (INS 330)' },
      { en: 'Synthetic flavoring', th: 'แต่งกลิ่นสังเคราะห์' },
    ],
    ingredients: [
      {
        name: { en: 'Fructooligosaccharide', th: 'ฟรุกโตโอลิโกแซคคาไรด์' },
        detail: { en: 'FOS 45%', th: 'FOS 45%' },
        amountMg: 100,
        amount: '100 mg',
        category: 'prebiotic',
        blurb: {
          en: 'A plant-derived soluble fibre that feeds beneficial gut bacteria.',
          th: 'ใยอาหารชนิดละลายน้ำจากพืช ช่วยเป็นอาหารของแบคทีเรียดีในลำไส้',
        },
      },
      {
        name: { en: 'Lactobacillus paracasei', th: 'แลกโตบาซิลลัส พาราคาเซอิ' },
        amountMg: 60,
        amount: '60 mg',
        category: 'probiotic',
        blurb: {
          en: 'A resilient strain that supports a balanced intestinal flora.',
          th: 'สายพันธุ์ที่ทนทาน ช่วยรักษาสมดุลของจุลินทรีย์ในลำไส้',
        },
      },
      {
        name: { en: 'Inulin', th: 'อินนูลิน' },
        detail: { en: '90%', th: '90%' },
        amountMg: 50,
        amount: '50 mg',
        category: 'prebiotic',
        blurb: {
          en: 'A prebiotic fibre that promotes regularity and nourishes good bacteria.',
          th: 'ใยอาหารพรีไบโอติก ช่วยเรื่องการขับถ่ายและบำรุงแบคทีเรียดี',
        },
      },
      {
        name: { en: 'Bacillus coagulans', th: 'บาซิลลัส โคแอกกูแลนส์' },
        amountMg: 30,
        amount: '30 mg',
        category: 'probiotic',
        blurb: {
          en: 'A spore-forming probiotic that survives stomach acid to reach the gut.',
          th: 'โพรไบโอติกชนิดสร้างสปอร์ ทนกรดในกระเพาะจึงเดินทางถึงลำไส้ได้',
        },
      },
      {
        name: { en: 'Galacto-oligosaccharide', th: 'กาแลคโตโอลิโกแซคคาไรด์' },
        detail: { en: 'GOS 80%', th: 'GOS 80%' },
        amountMg: 15,
        amount: '15 mg',
        category: 'prebiotic',
        blurb: {
          en: 'A gentle prebiotic that selectively encourages Bifidobacteria.',
          th: 'พรีไบโอติกที่อ่อนโยน ช่วยส่งเสริมการเติบโตของบิฟิโดแบคทีเรีย',
        },
      },
      {
        ...VITAMIN_C,
        amountMg: 15,
        amount: '15 mg',
      },
      {
        name: { en: 'Bifidobacterium lactis', th: 'บิฟิโดแบคทีเรียม แลคทิส' },
        amountMg: 8,
        amount: '8 mg',
        category: 'probiotic',
        blurb: {
          en: 'A well-studied strain associated with digestive balance.',
          th: 'สายพันธุ์ที่มีงานวิจัยรองรับ ช่วยเรื่องสมดุลการย่อยอาหาร',
        },
      },
      {
        name: { en: 'Bifidobacterium longum', th: 'บิฟิโดแบคทีเรียม ลองกัม' },
        amountMg: 6,
        amount: '6 mg',
        category: 'probiotic',
        blurb: {
          en: 'A core resident of a healthy gut, helping maintain microbial harmony.',
          th: 'จุลินทรีย์หลักของลำไส้ที่แข็งแรง ช่วยรักษาสมดุลของจุลินทรีย์',
        },
      },
      {
        name: { en: 'Lactobacillus rhamnosus', th: 'แลกโตบาซิลลัส รามโนซัส' },
        amountMg: 1.5,
        amount: '1.5 mg',
        category: 'probiotic',
        blurb: {
          en: 'A widely researched strain supporting gut and overall wellbeing.',
          th: 'สายพันธุ์ที่มีการศึกษาอย่างกว้างขวาง ช่วยดูแลลำไส้และสุขภาพโดยรวม',
        },
      },
      {
        name: { en: 'Lactobacillus reuteri', th: 'แลกโตบาซิลลัส รอยเทอรี' },
        amountMg: 1.5,
        amount: '1.5 mg',
        category: 'probiotic',
        blurb: {
          en: 'A naturally occurring strain that helps maintain a balanced microbiome.',
          th: 'สายพันธุ์ที่พบตามธรรมชาติ ช่วยรักษาสมดุลของไมโครไบโอม',
        },
      },
    ],
  },

  allerpro: {
    accent: { solid: '#c79a3a', deep: '#b58a2e', soft: '#f6efd8', surface: '#fbf7e2' },
    fdaNumber: '10-3-11368-5-0002',
    additives: [
      { en: 'Stabilizer (INS 414)', th: 'สารทำให้คงตัว (INS 414)' },
      { en: 'Anti-caking agent (INS 551)', th: 'สารป้องกันการจับเป็นก้อน (INS 551)' },
      { en: 'Synthetic flavoring', th: 'แต่งกลิ่นสังเคราะห์' },
    ],
    ingredients: [
      {
        name: { en: 'Yeast Beta-Glucan', th: 'ยีสต์ เบต้ากลูแคน' },
        detail: { en: '75%', th: '75%' },
        amountMg: 125,
        amount: '125 mg',
        category: 'immune',
        blurb: {
          en: "A natural fibre from yeast that helps support the body's everyday immune defences.",
          th: 'ใยอาหารธรรมชาติจากยีสต์ ช่วยเสริมการทำงานของระบบภูมิคุ้มกันในแต่ละวัน',
        },
      },
      {
        ...VITAMIN_C,
        amountMg: 55,
        amount: '55 mg',
      },
      {
        name: { en: 'Bacillus coagulans', th: 'บาซิลลัส โคแอกกูแลนส์' },
        detail: { en: 'BC198', th: 'BC198' },
        amountMg: 50,
        amount: '50 mg',
        category: 'probiotic',
        blurb: {
          en: 'A spore-forming probiotic that survives stomach acid to reach the gut.',
          th: 'โพรไบโอติกชนิดสร้างสปอร์ ทนกรดในกระเพาะจึงเดินทางถึงลำไส้ได้',
        },
      },
      {
        name: { en: 'Bifidobacterium animalis subsp. lactis', th: 'บิฟิโดแบคทีเรียม แอนิมาลิส ซับสปีชีส์ แลคทิส' },
        detail: { en: 'SG105', th: 'SG105' },
        amountMg: 40,
        amount: '40 mg',
        category: 'probiotic',
        blurb: {
          en: 'A well-studied strain associated with digestive balance and immune support.',
          th: 'สายพันธุ์ที่มีงานวิจัยรองรับ ช่วยเรื่องสมดุลการย่อยและภูมิคุ้มกัน',
        },
      },
      {
        name: { en: 'Lactobacillus paracasei', th: 'แลกโตบาซิลลัส พาราคาเซอิ' },
        detail: { en: 'LCW23', th: 'LCW23' },
        amountMg: 12.5,
        amount: '12.5 mg',
        category: 'probiotic',
        blurb: {
          en: 'A resilient strain that supports a balanced intestinal flora.',
          th: 'สายพันธุ์ที่ทนทาน ช่วยรักษาสมดุลของจุลินทรีย์ในลำไส้',
        },
      },
      {
        name: { en: 'Lactobacillus rhamnosus', th: 'แลกโตบาซิลลัส รามโนซัส' },
        detail: { en: 'LR1', th: 'LR1' },
        amountMg: 0.3,
        amount: '0.3 mg',
        category: 'probiotic',
        blurb: {
          en: 'A widely researched strain supporting gut and overall wellbeing.',
          th: 'สายพันธุ์ที่มีการศึกษาอย่างกว้างขวาง ช่วยดูแลลำไส้และสุขภาพโดยรวม',
        },
      },
      {
        name: { en: 'Bifidobacterium longum subsp. longum', th: 'บิฟิโดแบคทีเรียม ลองกัม' },
        amountMg: 0.3,
        amount: '0.3 mg',
        category: 'probiotic',
        blurb: {
          en: 'A core resident of a healthy gut, helping maintain microbial harmony.',
          th: 'จุลินทรีย์หลักของลำไส้ที่แข็งแรง ช่วยรักษาสมดุลของจุลินทรีย์',
        },
      },
      {
        name: { en: 'Bifidobacterium infantis', th: 'บิฟิโดแบคทีเรียม อินแฟนทิส' },
        detail: { en: 'B. longum subsp. infantis', th: 'B. longum subsp. infantis' },
        amountMg: 0.3,
        amount: '0.3 mg',
        category: 'probiotic',
        blurb: {
          en: 'An early-life strain that supports a balanced microbiome.',
          th: 'สายพันธุ์ที่พบในช่วงต้นของชีวิต ช่วยรักษาสมดุลของไมโครไบโอม',
        },
      },
    ],
  },

  // Source: "Product Infromation" doc, LUMIPRO section. Its header was copied
  // from ALLERPRO (says apple flavour); the Canva rollout deck confirms yogurt.
  lumipro: {
    accent: { solid: '#d6528f', deep: '#b8407a', soft: '#fbe4ef', surface: '#fdeef5' },
    fdaNumber: '10-3-11368-5-0003',
    additives: [
      {
        en: 'Solvent or carrier (INS 414)',
        th: 'สารช่วยทำละลายหรือช่วยพา (INS 414)',
      },
      {
        en: 'Anti-caking agent (INS 551)',
        th: 'สารป้องกันการจับเป็นก้อน (INS 551)',
      },
      {
        en: 'Acidity regulator (INS 330)',
        th: 'สารควบคุมความเป็นกรด (INS 330)',
      },
      {
        en: 'Sweetener (INS 955)',
        th: 'สารให้ความหวาน (INS 955)',
      },
      {
        en: 'Bulking agent (Maltodextrin)',
        th: 'สารเพิ่มปริมาณ (MALTODEXTRIN)',
      },
      {
        en: 'Synthetic flavoring',
        th: 'แต่งกลิ่นสังเคราะห์',
      },
    ],
    ingredients: [
      {
        name: { en: 'Yogurt Powder', th: 'ผงโยเกิร์ต' },
        amountMg: 210,
        amount: '210 mg',
        category: 'other',
        blurb: {
          en: 'Gives LUMIPRO its smooth, mellow yogurt taste.',
          th: 'ให้รสชาติโยเกิร์ตที่ละมุนลิ้น กลมกล่อม',
        },
      },
      {
        name: { en: 'Inulin', th: 'อินนูลิน' },
        detail: { en: '90%', th: '90%' },
        amountMg: 60,
        amount: '60 mg',
        category: 'prebiotic',
        blurb: {
          en: 'A prebiotic fibre that promotes regularity and nourishes good bacteria.',
          th: 'ใยอาหารพรีไบโอติก ช่วยเรื่องการขับถ่ายและบำรุงแบคทีเรียดี',
        },
      },
      {
        name: { en: 'Whole Milk Powder', th: 'นมผงชนิดเต็มมันเนย' },
        amountMg: 60,
        amount: '60 mg',
        category: 'other',
      },
      {
        ...VITAMIN_C,
        amountMg: 55,
        amount: '55 mg',
      },
      {
        name: { en: 'Inactivated Yeast (Saccharomyces cerevisiae)', th: 'ยีสต์ที่ผ่านการทำให้หมดฤทธิ์ (แซคคาโรไมซีส ซีรีวิเซีย)' },
        amountMg: 50,
        amount: '50 mg',
        category: 'postbiotic',
        blurb: {
          en: 'Heat-treated yeast cells that support the body without needing to stay alive.',
          th: 'เซลล์ยีสต์ที่ผ่านความร้อน ให้ประโยชน์ต่อร่างกายโดยไม่ต้องมีชีวิต',
        },
      },
      {
        name: { en: 'Bacillus coagulans', th: 'บาซิลลัส โคแอกกูแลนส์' },
        amountMg: 50,
        amount: '50 mg',
        category: 'probiotic',
        blurb: {
          en: 'A spore-forming probiotic that survives stomach acid to reach the gut.',
          th: 'โพรไบโอติกชนิดสร้างสปอร์ ทนกรดในกระเพาะจึงเดินทางถึงลำไส้ได้',
        },
      },
      {
        name: { en: 'Bifidobacterium animalis subsp. lactis', th: 'บิฟิโดแบคทีเรียม แอนิมาลิส ซับสปีชีส์ แลคทิส' },
        detail: { en: 'SG105', th: 'SG105' },
        amountMg: 40,
        amount: '40 mg',
        category: 'probiotic',
        blurb: {
          en: 'A research-backed strain that helps the body fight free radicals.',
          th: 'สายพันธุ์ที่มีงานวิจัยรองรับ มีส่วนช่วยต้านอนุมูลอิสระในร่างกาย',
        },
      },
      {
        name: { en: 'Lactobacillus acidophilus', th: 'แลกโตบาซิลลัส แอซิโดฟิลัส' },
        amountMg: 3,
        amount: '3 mg',
        category: 'probiotic',
        blurb: {
          en: 'A classic gut-friendly strain found in cultured dairy.',
          th: 'สายพันธุ์ที่เป็นมิตรต่อลำไส้ พบได้ในผลิตภัณฑ์นมหมัก',
        },
      },
      {
        name: { en: 'Bifidobacterium longum', th: 'บิฟิโดแบคทีเรียม ลองกัม' },
        amountMg: 3,
        amount: '3 mg',
        category: 'probiotic',
        blurb: {
          en: 'A core resident of a healthy gut, helping maintain microbial harmony.',
          th: 'จุลินทรีย์หลักของลำไส้ที่แข็งแรง ช่วยรักษาสมดุลของจุลินทรีย์',
        },
      },
      {
        name: { en: 'Lactobacillus rhamnosus', th: 'แลกโตบาซิลลัส รามโนซัส' },
        amountMg: 3,
        amount: '3 mg',
        category: 'probiotic',
        blurb: {
          en: 'A widely researched strain supporting gut and overall wellbeing.',
          th: 'สายพันธุ์ที่มีการศึกษาอย่างกว้างขวาง ช่วยดูแลลำไส้และสุขภาพโดยรวม',
        },
      },
      {
        name: { en: 'Rice Powder', th: 'ผงข้าว' },
        amountMg: 3,
        amount: '3 mg',
        category: 'other',
      },
      {
        name: { en: 'Bird\'s Nest Powder', th: 'ผงรังนก' },
        amountMg: 3,
        amount: '3 mg',
        category: 'other',
      },
    ],
  },

  bloompro: {
    accent: { solid: '#df5367', deep: '#c7354d', soft: '#fde8ec', surface: '#fde9ed' },
    fdaNumber: '10-3-11368-5-0004',
    additives: [
      { en: 'Stabilizer (INS 333(iii))', th: 'สารทำให้คงตัว (INS 333(iii))' },
      { en: 'Thickener (INS 414)', th: 'สารให้ความข้นเหนียว (INS 414)' },
      { en: 'Acidity regulator (INS 296)', th: 'สารควบคุมความเป็นกรด (INS 296)' },
      { en: 'Anti-foaming agent (INS 551)', th: 'สารป้องกันการเกิดฟอง (INS 551)' },
      { en: 'Sweetener (INS 955)', th: 'สารให้ความหวาน (INS 955)' },
      { en: 'Synthetic flavoring', th: 'แต่งกลิ่นสังเคราะห์' },
    ],
    ingredients: [
      {
        name: { en: 'Bacillus coagulans', th: 'บาซิลลัส โคแอกกูแลน' },
        amountMg: 100,
        amount: '100 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Cranberry juice powder', th: 'ผงน้ำแครนเบอร์รี่' },
        amountMg: 75.68,
        amount: '75.68 mg',
        category: 'other',
      },
      {
        name: { en: 'Lactobacillus rhamnosus', th: 'แล็กโทบาซิลลัส แรมโนซัส' },
        detail: { en: 'LR1', th: 'LR1' },
        amountMg: 50,
        amount: '50 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Fructooligosaccharide', th: 'ฟรุกโตโอลิโกแซคคาไรด์' },
        detail: { en: '45%', th: '45%' },
        amountMg: 45,
        amount: '45 mg',
        category: 'prebiotic',
      },
      {
        name: { en: 'Strawberry juice powder', th: 'ผงน้ำสตรอเบอร์รี่' },
        amountMg: 30.27,
        amount: '30.27 mg',
        category: 'other',
      },
      {
        name: { en: 'Apple juice powder', th: 'ผงน้ำแอปเปิ้ล' },
        amountMg: 30.27,
        amount: '30.27 mg',
        category: 'other',
      },
      {
        name: { en: 'Roselle extract', th: 'สารสกัดกระเจี๊ยบแดง' },
        amountMg: 13.5,
        amount: '13.5 mg',
        category: 'other',
      },
      {
        name: { en: 'Inulin', th: 'อินนูลิน' },
        detail: { en: '90%', th: '90%' },
        amountMg: 10,
        amount: '10 mg',
        category: 'prebiotic',
      },
      {
        name: { en: 'Fermented soybean powder', th: 'ผงถั่วเน่า' },
        amountMg: 7.5,
        amount: '7.5 mg',
        category: 'other',
      },
      {
        name: { en: 'Rice bran powder', th: 'ผงรำข้าว' },
        amountMg: 7.5,
        amount: '7.5 mg',
        category: 'other',
      },
      {
        name: { en: 'Vitamin D3', th: 'วิตามิน ดี3' },
        amountMg: 2.85,
        amount: '2.85 mg',
        category: 'vitamin',
      },
      {
        name: { en: 'Bifidobacterium animalis subsp. lactis', th: 'บิฟิโดแบคทีเรียม แอนิมัลลิส ซับสปีชีส์ แล็กทิส' },
        amountMg: 1.5,
        amount: '1.5 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Lactobacillus crispatus', th: 'แล็กโทบาซิลลัส คริสปาตัส' },
        amountMg: 1.5,
        amount: '1.5 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Lactobacillus paracasei', th: 'แล็กโทบาซิลลัส พาราคาเซอิ' },
        amountMg: 1.5,
        amount: '1.5 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Lactobacillus reuteri', th: 'แล็กโทบาซิลลัส รียูเทอรี' },
        detail: { en: 'LR126', th: 'LR126' },
        amountMg: 1.5,
        amount: '1.5 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Cranberry powder', th: 'ผงแครนเบอร์รี่' },
        amountMg: 1,
        amount: '1 mg',
        category: 'other',
      },
    ],
  },
  // Per-sachet amounts and additives from the SLINEPRO product information sheet.
  slinepro: {
    accent: { solid: '#a94e38', deep: '#863b2b', soft: '#fceee8', surface: '#fcece5' },
    fdaNumber: '10-3-11368-5-0005',
    additives: [
      { en: 'Sweeteners (INS 968, INS 955)', th: 'สารให้ความหวาน (INS 968, INS 955)' },
      { en: 'Humectants (INS 412, INS 414)', th: 'สารคงความชุ่มชื้น (INS 412, INS 414)' },
      { en: 'Acidity regulators (INS 330, INS 296)', th: 'สารควบคุมความเป็นกรด (INS 330, INS 296)' },
      { en: 'Nature-identical flavoring', th: 'แต่งกลิ่นเลียนธรรมชาติ' },
    ],
    ingredients: [
      {
        name: { en: 'Resistant maltodextrin', th: 'รีซิสแทนท์ มอลโทเดกซ์ทริน' },
        detail: { en: '100%', th: '100%' },
        amountMg: 700,
        amount: '700 mg',
        category: 'prebiotic',
      },
      {
        name: { en: 'Yogurt powder', th: 'โยเกิร์ตผง' },
        amountMg: 300.15,
        amount: '300.15 mg',
        category: 'other',
      },
      {
        name: { en: 'Orange juice powder', th: 'ผงน้ำส้ม' },
        amountMg: 150,
        amount: '150 mg',
        category: 'other',
      },
      {
        name: { en: 'Inactivated yeast', th: 'ยีสต์ที่ผ่านการทำให้ไม่ทำงาน' },
        detail: { en: 'Saccharomyces cerevisiae', th: 'Saccharomyces cerevisiae' },
        amountMg: 108,
        amount: '108 mg',
        category: 'other',
      },
      {
        name: { en: 'Fructooligosaccharide', th: 'ฟรุกโตโอลิโกแซคคาไรด์' },
        detail: { en: 'FOS 95%', th: 'FOS 95%' },
        amountMg: 100,
        amount: '100 mg',
        category: 'prebiotic',
      },
      {
        name: { en: 'Pumpkin seed protein', th: 'โปรตีนจากเมล็ดฟักทอง' },
        amountMg: 100,
        amount: '100 mg',
        category: 'other',
      },
      {
        name: { en: 'Rice bran powder', th: 'ผงรำข้าว' },
        amountMg: 60,
        amount: '60 mg',
        category: 'other',
      },
      {
        name: { en: 'Bacillus coagulans', th: 'บาซิลลัส โคแอกกูแลน' },
        detail: { en: 'BC198', th: 'BC198' },
        amountMg: 32,
        amount: '32 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Lactobacillus paracasei', th: 'แล็กโทบาซิลลัส พาราคาเซอิ' },
        detail: { en: 'S38', th: 'S38' },
        amountMg: 32,
        amount: '32 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Green tea extract', th: 'สารสกัดจากชาเขียว' },
        amountMg: 15,
        amount: '15 mg',
        category: 'other',
      },
      {
        name: { en: 'Bifidobacterium longum', th: 'บิฟิโดแบคทีเรียม ลองกัม' },
        amountMg: 3,
        amount: '3 mg',
        category: 'probiotic',
      },
      {
        name: { en: 'Lactobacillus acidophilus', th: 'แล็กโทบาซิลลัส แอซิโดฟิลัส' },
        amountMg: 3,
        amount: '3 mg',
        category: 'probiotic',
      },
    ],
  },
};

export type ProductId = keyof typeof PRODUCT_INGREDIENTS;
