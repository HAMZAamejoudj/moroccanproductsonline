import type { Locale } from "@/lib/site";
import type { ProductCategorySlug } from "./products";
const copy: Record<Locale, Record<ProductCategorySlug, {name:string; description:string}>> = {
  "en": {
    "botanical-oils": {
      "name": "Botanical oils",
      "description": "Carrier oils for beauty and formulation projects."
    },
    "botanical-powders": {
      "name": "Traditional beauty powders",
      "description": "Nila and Aker Fassi in distinct powder formats."
    },
    "clays-hammam": {
      "name": "Ghassoul & hammam",
      "description": "Clay, black soap and traditional exfoliation accessories."
    },
    "food-specialties": {
      "name": "Food specialties",
      "description": "Olive oil, daghmous honey and almonds; food-grade requirements confirmed separately."
    },
    "essential-oils": {
      "name": "Aromatic oils",
      "description": "Frankincense oil, with extraction and composition to confirm."
    },
    "private-label-skincare": {
      "name": "Beauty & fragrance",
      "description": "Traditional colour products, fragrance bars and hair spray."
    }
  },
  "fr": {
    "botanical-oils": {
      "name": "Huiles végétales",
      "description": "Huiles de base pour soins et formulations."
    },
    "botanical-powders": {
      "name": "Poudres de beauté traditionnelles",
      "description": "Nila et Aker Fassi sous forme de poudres distinctes."
    },
    "clays-hammam": {
      "name": "Ghassoul et hammam",
      "description": "Argile, savon noir et accessoires de gommage traditionnels."
    },
    "food-specialties": {
      "name": "Spécialités alimentaires",
      "description": "Huile d’olive, miel de daghmous et amandes ; exigences alimentaires à confirmer séparément."
    },
    "essential-oils": {
      "name": "Huiles aromatiques",
      "description": "Huile d’encens, extraction et composition à confirmer."
    },
    "private-label-skincare": {
      "name": "Beauté et parfumerie",
      "description": "Produits de couleur traditionnels, carrés parfumés et spray capillaire."
    }
  },
  "ar": {
    "botanical-oils": {
      "name": "الزيوت النباتية",
      "description": "زيوت حاملة للعناية والتركيبات."
    },
    "botanical-powders": {
      "name": "مساحيق الجمال التقليدية",
      "description": "النيلة والعكر الفاسي في أشكال مسحوق متميزة."
    },
    "clays-hammam": {
      "name": "الغاسول والحمام",
      "description": "الطين والصابون البلدي وأدوات التقشير التقليدية."
    },
    "food-specialties": {
      "name": "منتجات غذائية مختارة",
      "description": "زيت الزيتون وعسل الدغموس واللوز؛ تؤكد المتطلبات الغذائية بشكل منفصل."
    },
    "essential-oils": {
      "name": "الزيوت العطرية",
      "description": "زيت اللبان مع تأكيد طريقة الاستخلاص والتركيبة."
    },
    "private-label-skincare": {
      "name": "الجمال والعطور",
      "description": "مستحضرات التلوين التقليدية ومربعات العطر وبخاخ الشعر."
    }
  }
};
export function categoryCopy(locale: Locale, slug: ProductCategorySlug) { return copy[locale][slug]; }
