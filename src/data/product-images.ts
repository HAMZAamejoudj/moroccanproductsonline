import type { ProductCategorySlug } from "./products";
export interface ImageEntry {src:string;alt:string;genuine:boolean;kind?:"reference"|"illustration";fallbackSrc?:string;}
export const PRODUCT_IMAGES:Record<string,ImageEntry> = {
  "olive-oil": {
    "src": "/assets/products/olive-oil.webp",
    "alt": "Olive oil, 1L bottle (bilingual Arabic/French label) — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "daghmous-honey": {
    "src": "/assets/products/daghmous-honey.webp",
    "alt": "Daghmous honey (Miel Euphorbe), 450g jar — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "organic-cosmetic-argan-oil-bulk": {
    "src": "/assets/products/organic-cosmetic-argan-oil-bulk.webp",
    "alt": "Argan oil, 1L bottle — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": "/assets/botanical/argan.webp"
  },
  "organic-prickly-pear-seed-oil-bulk": {
    "src": "/assets/products/organic-prickly-pear-seed-oil-bulk.webp",
    "alt": "Prickly pear seed oil, 1 gallon jerrycans — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": "/assets/botanical/prickly-pear.webp"
  },
  "moroccan-rhassoul-clay-bulk": {
    "src": "/assets/products/moroccan-rhassoul-clay-bulk.webp",
    "alt": "Moroccan ghassoul clay powder — catalogue photo, pending confirmation",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "moroccan-beldi-black-soap-bulk": {
    "src": "/assets/products/moroccan-beldi-black-soap-bulk.webp",
    "alt": "Traditional Beldi black soap paste — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "musk-bars": {
    "src": "/assets/products/musk-bars.webp",
    "alt": "Musk fragrance bars in ten scents (Lavender, Rose, Amber, Oud, Black Musk, Jasmine, Patchouli, Musk, Lemon, Vanilla) — catalogue photo, pending confirmation",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "moroccan-blue-nila-powder": {
    "src": "/assets/products/moroccan-blue-nila-powder.webp",
    "alt": "Raw blue Nila powder — catalogue photo, pending confirmation",
    "genuine": false,
    "kind": "illustration",
    "fallbackSrc": "/assets/illustrative/nila.webp"
  },
  "moroccan-aker-fassi-powder": {
    "src": "/assets/products/moroccan-aker-fassi-powder.webp",
    "alt": "Aker Fassi powder in a jar — catalogue photo, pending confirmation",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "jojoba-oil": {
    "src": "/assets/products/jojoba-oil.webp",
    "alt": "Jojoba oil, 50ml bottle — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "hair-spray": {
    "src": "/assets/products/hair-spray.webp",
    "alt": "Hair Therapy hair spray, 200ml bottle — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "moroccan-mehka": {
    "src": "/assets/products/moroccan-mehka.webp",
    "alt": "Traditional terracotta foot exfoliation tools (mehka) — catalogue photo, pending confirmation",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "moroccan-matliya": {
    "src": "/assets/products/moroccan-matliya.webp",
    "alt": "Matliya — wrapped exfoliating stones, retail packaging — catalogue photo, pending confirmation",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "almond-oil": {
    "src": "/assets/products/almond-oil.webp",
    "alt": "Sweet almond oil bottle with raw almonds — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "frankincense-essential-oil": {
    "src": "/assets/products/frankincense-essential-oil.webp",
    "alt": "Frankincense essential oil bottle with resin — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "moroccan-black-seed-oil": {
    "src": "/assets/products/moroccan-black-seed-oil.webp",
    "alt": "Black seed (Nigella Sativa) oil, 240ml dropper bottle — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "traditional-moroccan-kohl": {
    "src": "/assets/products/traditional-moroccan-kohl.webp",
    "alt": "Traditional Moroccan kohl set with wooden mirwed applicator — catalogue photo, pending confirmation",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "moroccan-kessa-glove": {
    "src": "/assets/products/moroccan-kessa-glove.webp",
    "alt": "Exfoliating kessa gloves in four colourways, private-label blank — catalogue photo, pending confirmation",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  }
};
export const CATEGORY_IMAGES:Record<ProductCategorySlug,ImageEntry> = {
  "botanical-oils": {
    "src": "/assets/products/organic-cosmetic-argan-oil-bulk.webp",
    "alt": "Argan oil — same catalogue photo used on the product page",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": "/assets/botanical/argan.webp"
  },
  "botanical-powders": {
    "src": "/assets/products/moroccan-blue-nila-powder.webp",
    "alt": "Raw blue Nila powder — same catalogue photo used on the product page",
    "genuine": false,
    "kind": "illustration",
    "fallbackSrc": ""
  },
  "clays-hammam": {
    "src": "/assets/products/moroccan-rhassoul-clay-bulk.webp",
    "alt": "Moroccan ghassoul clay powder",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "essential-oils": {
    "src": "/assets/products/frankincense-essential-oil.webp",
    "alt": "Frankincense essential oil",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "private-label-skincare": {
    "src": "/assets/products/moroccan-kessa-glove.webp",
    "alt": "Private-label exfoliating kessa gloves",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  },
  "food-specialties": {
    "src": "/assets/products/olive-oil.webp",
    "alt": "Olive oil bottle — catalogue photo, pending confirmation this matches our current packaging",
    "genuine": false,
    "kind": "reference",
    "fallbackSrc": ""
  }
};
export function getProductImage(slug:string, _category:ProductCategorySlug):ImageEntry { return PRODUCT_IMAGES[slug] ?? {src:"",alt:"",genuine:false}; }
export const EDITORIAL_IMAGES={sourcingLandscape:"/assets/hero-argan-landscape.webp",productionLab:"/assets/feature-sourcing.webp",exportLogistics:"/assets/feature-logistics.webp"};
