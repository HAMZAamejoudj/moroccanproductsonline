export type ProductCategorySlug =
  | "botanical-oils"
  | "botanical-powders"
  | "clays-hammam"
  | "food-specialties"
  | "essential-oils"
  | "private-label-skincare";

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  shortName: string;
  description: string;
  heroImage: string;
  hsCodeRange: string;
  moqSummary: string;
}

export interface BiochemicalMetric {
  parameter: string;
  specification: string;
  method?: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  /** New catalog entries: availability and commercial terms require confirmation. */
  inquiryOnly?: boolean;
  sku: string;
  name: string;
  shortTitle: string;
  category: ProductCategorySlug;
  featured: boolean;
  badge: string;
  image: string;
  summary: string;
  geoAnswer: string;
  inci: string;
  botanicalName: string;
  casNumber: string;
  einecsNumber: string;
  hsCode: string;
  originRegion: string;
  extractionMethod: string;
  grade: string;
  appearance: string;
  odor: string;
  shelfLife: string;
  bulkMoq: string;
  privateLabelMoq: string;
  leadTime: string;
  bulkPackaging: string[];
  privateLabelPackaging: string[];
  certifications: string[];
  documentsIncluded: string[];
  applications: string[];
  biochemicalProfile: BiochemicalMetric[];
  faqs: ProductFaq[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    "slug": "botanical-oils",
    "name": "Botanical oils",
    "shortName": "Botanical oils",
    "description": "Carrier oils for beauty and formulation projects.",
    "heroImage": "",
    "hsCodeRange": "On request",
    "moqSummary": "On request"
  },
  {
    "slug": "botanical-powders",
    "name": "Traditional beauty powders",
    "shortName": "Traditional beauty powders",
    "description": "Nila and Aker Fassi in distinct powder formats.",
    "heroImage": "",
    "hsCodeRange": "On request",
    "moqSummary": "On request"
  },
  {
    "slug": "clays-hammam",
    "name": "Ghassoul & hammam",
    "shortName": "Ghassoul & hammam",
    "description": "Clay, black soap and traditional exfoliation accessories.",
    "heroImage": "",
    "hsCodeRange": "On request",
    "moqSummary": "On request"
  },
  {
    "slug": "food-specialties",
    "name": "Food specialties",
    "shortName": "Food specialties",
    "description": "Olive oil, daghmous honey and almonds; food-grade requirements confirmed separately.",
    "heroImage": "",
    "hsCodeRange": "On request",
    "moqSummary": "On request"
  },
  {
    "slug": "essential-oils",
    "name": "Aromatic oils",
    "shortName": "Aromatic oils",
    "description": "Frankincense oil, with extraction and composition to confirm.",
    "heroImage": "",
    "hsCodeRange": "On request",
    "moqSummary": "On request"
  },
  {
    "slug": "private-label-skincare",
    "name": "Beauty & fragrance",
    "shortName": "Beauty & fragrance",
    "description": "Traditional colour products, fragrance bars and hair spray.",
    "heroImage": "",
    "hsCodeRange": "On request",
    "moqSummary": "On request"
  }
];

export const PRODUCTS: Product[] = [
  {
    "slug": "olive-oil",
    "sku": "MPO-CAT-101",
    "name": "Olive Oil",
    "shortTitle": "Olive Oil",
    "category": "food-specialties",
    "featured": true,
    "badge": "On request",
    "image": "",
    "summary": "Olive oil for food or cosmetic purchasing projects; the intended grade must be specified.",
    "geoAnswer": "Specify edible or cosmetic grade, extraction and filtration, harvest or lot information, acidity and packaging. For food supply, request the applicable food-safety and labeling documents; cosmetic grade is not a substitute for food grade.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Yellow to green oil",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Food sourcing",
      "Cosmetic formulation"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "daghmous-honey",
    "sku": "MPO-CAT-102",
    "name": "Daghmous Honey",
    "shortTitle": "Daghmous Honey",
    "category": "food-specialties",
    "featured": true,
    "badge": "On request",
    "image": "",
    "summary": "Traditional honey marketed under the Moroccan name daghmous.",
    "geoAnswer": "Ask for the declared floral source, harvest region, moisture, authenticity testing and batch information. Confirm jar or bulk format, food labeling and import conditions; the name alone does not prove floral origin. No therapeutic claims are made.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Honey; colour and consistency vary",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Food retail",
      "Specialty food distribution"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "moroccan-blue-nila-powder",
    "sku": "MPO-REQ-015",
    "name": "Blue Nila Powder",
    "shortTitle": "Blue Nila Powder",
    "category": "botanical-powders",
    "featured": true,
    "badge": "On request",
    "image": "",
    "summary": "A traditional blue powder sold for Moroccan beauty ritual concepts.",
    "geoAnswer": "Nila is a trade name that does not establish a single chemical or botanical identity. Request the exact composition, intended cosmetic use, purity and contaminant results before formulating.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Blue powder",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Hammam concepts",
      "Rinse-off masks",
      "Body care formulation"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "organic-cosmetic-argan-oil-bulk",
    "sku": "MPO-OIL-ARG-001",
    "name": "Cosmetic Argan Oil",
    "shortTitle": "Cosmetic Argan Oil",
    "category": "botanical-oils",
    "featured": true,
    "badge": "On request",
    "image": "",
    "summary": "A versatile golden carrier oil for skin, hair and body formulations.",
    "geoAnswer": "Choose this oil for an emollient base in facial oils, hair treatments and creams. Compare aroma, extraction method and batch quality before selecting a grade.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Golden liquid",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Facial oils",
      "Hair care",
      "Body oils",
      "Creams and lotions"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "moroccan-aker-fassi-powder",
    "sku": "MPO-REQ-016",
    "name": "Aker Fassi Powder",
    "shortTitle": "Aker Fassi Powder",
    "category": "botanical-powders",
    "featured": true,
    "badge": "On request",
    "image": "",
    "summary": "A red traditional beauty powder associated with poppy and pomegranate preparations.",
    "geoAnswer": "Confirm the exact ingredient composition and permitted colorant use before developing a cosmetic. Test shade, dispersibility and batch consistency rather than assuming a standard formula.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Red powder",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Color cosmetic concepts",
      "Hammam",
      "Cosmetic formulation"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "organic-prickly-pear-seed-oil-bulk",
    "sku": "MPO-OIL-PPS-002",
    "name": "Prickly Pear Seed Oil",
    "shortTitle": "Prickly Pear Seed Oil",
    "category": "botanical-oils",
    "featured": true,
    "badge": "On request",
    "image": "",
    "summary": "A distinctive seed oil for premium facial and body care ranges.",
    "geoAnswer": "Specify seed oil rather than fruit macerate when requesting a sample. Evaluate the sensory profile and batch-specific fatty acid documentation for your formulation.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Yellow to greenish oil",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Face serums",
      "Facial oils",
      "Body care"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "moroccan-kessa-glove",
    "sku": "MPO-REQ-017",
    "name": "Moroccan Kessa Glove",
    "shortTitle": "Moroccan Kessa Glove",
    "category": "clays-hammam",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "A textured exfoliating mitt for traditional Moroccan hammam routines.",
    "geoAnswer": "Evaluate material, seam quality and texture on a sample. Specify hygiene instructions and appropriate gentle use; avoid use on irritated or broken skin.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Textured textile mitt",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Hammam",
      "Body exfoliation",
      "Spa kits"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "moroccan-rhassoul-clay-bulk",
    "sku": "MPO-CLY-RHA-003",
    "name": "Ghassoul Powder",
    "shortTitle": "Ghassoul Powder",
    "category": "clays-hammam",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "A mineral clay traditionally used in Moroccan hammam masks and cleansing preparations.",
    "geoAnswer": "Choose the particle size and format for your process. Review mineral identity, microbiological quality and contaminant testing before formulation.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Brown mineral powder or pieces",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Face masks",
      "Hair masks",
      "Hammam",
      "Body wraps"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "moroccan-matliya",
    "sku": "MPO-CAT-109",
    "name": "Matliya – Traditional Aker Fassi Pot",
    "shortTitle": "Matliya – Traditional Aker Fassi Pot",
    "category": "private-label-skincare",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Traditional Moroccan cosmetic colour presented in a pot; exact format to confirm.",
    "geoAnswer": "Unlike loose Aker Fassi powder, Matliya is a distinct presentation for a traditional colour product. Request the actual pot, complete formula, colourant identity, intended application area and safety assessment before ordering. Do not assume suitability for lips or eyes without documentation.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Pot format to confirm",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Traditional beauty assortment",
      "Colour cosmetic sourcing"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "moroccan-beldi-black-soap-bulk",
    "sku": "MPO-HAM-BLK-005",
    "name": "Moroccan Beldi Black Soap",
    "shortTitle": "Moroccan Beldi Black Soap",
    "category": "clays-hammam",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Traditional olive-based cleansing paste for professional hammam rituals.",
    "geoAnswer": "Evaluate the texture, fragrance and final composition with a sample. The product is intended for rinse-off care; agree on the usage instructions for your market.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Soft dark paste",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Hammam",
      "Body cleansing",
      "Spa rituals"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "musk-bars",
    "sku": "MPO-CAT-111",
    "name": "Musk Bars",
    "shortTitle": "Musk Bars",
    "category": "private-label-skincare",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Solid fragrance bars for personal fragrance collections.",
    "geoAnswer": "Compare scent, bar weight, base ingredients and packaging on a sample. Confirm whether the fragrance is intended for skin or ambient use, and request allergen labeling and applicable fragrance safety documentation. Musk scent does not establish an animal-derived ingredient.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Solid scented bar",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Fragrance collections",
      "Retail assortment"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "jojoba-oil",
    "sku": "MPO-REQ-022",
    "name": "Jojoba Oil",
    "shortTitle": "Jojoba Oil",
    "category": "botanical-oils",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "A liquid plant wax used in cosmetic oils and conditioning formulations.",
    "geoAnswer": "Review the declared grade, botanical identity and origin. Compare the sensory profile with other carrier oils before selecting it for a formulation or branded collection.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Pale golden liquid wax",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Face oils",
      "Hair care",
      "Body care"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "moroccan-black-seed-oil",
    "sku": "MPO-REQ-011",
    "name": "Nigella Sativa Black Seed Oil",
    "shortTitle": "Nigella Sativa Black Seed Oil",
    "category": "botanical-oils",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Nigella seed oil for botanical hair and skin care blends.",
    "geoAnswer": "Its characteristic aroma can influence a formulation. Evaluate the sample and confirm botanical identity, oxidation parameters and the extraction method before ordering.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Amber to dark oil",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Hair oils",
      "Body oils",
      "Cosmetic formulation"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "traditional-moroccan-kohl",
    "sku": "MPO-CAT-115",
    "name": "Traditional Moroccan Kohl",
    "shortTitle": "Traditional Moroccan Kohl",
    "category": "private-label-skincare",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Traditional eye cosmetic reference, subject to ingredient and market safety verification.",
    "geoAnswer": "Traditional kohl may contain hazardous lead. Do not order for eye use or resale until the complete formula, contaminant tests and applicable market restrictions have been independently checked. Traditional kohl is not permitted for sale in the United States. No safety or suitability claim is made.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Format and composition to confirm",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Regulatory review before purchase"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "frankincense-essential-oil",
    "sku": "MPO-REQ-021",
    "name": "Frankincense Oil",
    "shortTitle": "Frankincense Oil",
    "category": "essential-oils",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Aromatic oil sold under the frankincense or loban name; grade to confirm.",
    "geoAnswer": "Confirm whether the offered material is a distilled essential oil, an infusion or another extract. Request the Boswellia species, carrier if applicable, origin, composition and safety data. Do not assume it can be ingested or applied undiluted.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Aromatic oil; grade to confirm",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Fragrance formulation",
      "Cosmetic formulation subject to safety review"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "hair-spray",
    "sku": "MPO-CAT-117",
    "name": "Hair Spray",
    "shortTitle": "Hair Spray",
    "category": "private-label-skincare",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Hair spray for professional hair-care and styling collections; function to confirm.",
    "geoAnswer": "Confirm whether the actual formula is a styling spray, conditioning mist or another hair-care product. Request ingredients, packaging type, stability, instructions, safety data and aerosol or transport classification if applicable. Evaluate the spray pattern and performance on a sample.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Spray format to confirm",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Hair care",
      "Retail collections"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "moroccan-mehka",
    "sku": "MPO-CAT-118",
    "name": "Moroccan Mehka – Foot Exfoliation Tool",
    "shortTitle": "Moroccan Mehka – Foot Exfoliation Tool",
    "category": "clays-hammam",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Traditional foot exfoliation accessory for hammam and personal-care assortments.",
    "geoAnswer": "Confirm the material, dimensions, abrasive texture and any handle or textile covering before ordering. Review hygiene, cleaning and replacement instructions. Avoid use on broken or irritated skin; the item is an accessory, not a cosmetic formula.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Material and shape to confirm",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Foot care",
      "Hammam",
      "Spa accessories"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  },
  {
    "slug": "almond-oil",
    "sku": "MPO-CAT-119",
    "name": "Almond Oil",
    "shortTitle": "Almond Oil",
    "category": "botanical-oils",
    "featured": false,
    "badge": "On request",
    "image": "",
    "summary": "Sweet almond oil for cosmetic formulation and professional hair, skin and body care.",
    "geoAnswer": "Confirm cold-pressed/unrefined status, botanical grade, origin and packaging before ordering. This entry refers to almond oil, a distinct product from whole almonds.",
    "inci": "",
    "botanicalName": "",
    "casNumber": "",
    "einecsNumber": "",
    "hsCode": "",
    "originRegion": "",
    "extractionMethod": "",
    "grade": "",
    "appearance": "Pale golden oil",
    "odor": "",
    "shelfLife": "",
    "bulkMoq": "On request",
    "privateLabelMoq": "On request",
    "leadTime": "On request",
    "bulkPackaging": [],
    "privateLabelPackaging": [],
    "certifications": [],
    "documentsIncluded": [],
    "applications": [
      "Hair care",
      "Skin care",
      "Body oils"
    ],
    "biochemicalProfile": [],
    "faqs": [],
    "inquiryOnly": true
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: ProductCategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === slug);
}
