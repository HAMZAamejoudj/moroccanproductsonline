import type { IndustrySlug } from "./industries";
import type { Locale } from "@/lib/site";

export interface IndustryFaq {
  question: string;
  answer: string;
}

export interface IndustrySection {
  heading: string;
  body: string;
}

export interface IndustryContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroIntro: string;
  understanding: string;
  sections: IndustrySection[];
  recommendedProductSlugs: string[];
  faqs: IndustryFaq[];
  ctaLabel: string;
}

type ContentMap = Record<Locale, Record<IndustrySlug, IndustryContent>>;

export const INDUSTRY_CONTENT: ContentMap = {
  "en": {
    "cosmetic-brands": {
      "metaTitle": "Beauty brands: build a collection",
      "metaDescription": "Plan a focused assortment of oils, powders and finished beauty products rather than commissioning unrelated formulas.",
      "h1": "Beauty brands: build a collection",
      "heroIntro": "Plan a focused assortment of oils, powders and finished beauty products rather than commissioning unrelated formulas.",
      "understanding": "Choose hero items, compare sample texture and identify packaging and market safety requirements before artwork approval.",
      "sections": [
        {
          "heading": "Before requesting a quote",
          "body": "Use the recommended references below as a starting point. Specify quantities, grade, packaging and destination; terms are confirmed per item."
        }
      ],
      "recommendedProductSlugs": [
        "organic-cosmetic-argan-oil-bulk",
        "moroccan-aker-fassi-powder",
        "musk-bars"
      ],
      "faqs": [
        {
          "question": "Can I combine references?",
          "answer": "Yes, enter each product and quantity in one buying list."
        }
      ],
      "ctaLabel": "Prepare your buying list"
    },
    "beauty-distributors": {
      "metaTitle": "Beauty distributors: plan an assortment",
      "metaDescription": "Build a range with complementary product formats and record reorder needs by reference.",
      "h1": "Beauty distributors: plan an assortment",
      "heroIntro": "Build a range with complementary product formats and record reorder needs by reference.",
      "understanding": "Separate shelf-ready products from raw ingredients. Compare pack sizes, stock availability, batch documentation and per-item costs before ordering.",
      "sections": [
        {
          "heading": "Before requesting a quote",
          "body": "Use the recommended references below as a starting point. Specify quantities, grade, packaging and destination; terms are confirmed per item."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-blue-nila-powder",
        "moroccan-beldi-black-soap-bulk",
        "musk-bars"
      ],
      "faqs": [
        {
          "question": "Can I combine references?",
          "answer": "Yes, enter each product and quantity in one buying list."
        }
      ],
      "ctaLabel": "Prepare your buying list"
    },
    "importers": {
      "metaTitle": "Importers: prepare a mixed shipment",
      "metaDescription": "A mixed order may include foods, cosmetic ingredients and accessories with different rules.",
      "h1": "Importers: prepare a mixed shipment",
      "heroIntro": "A mixed order may include foods, cosmetic ingredients and accessories with different rules.",
      "understanding": "Provide the destination, intended grade, quantities and packing format per product. Review classification, carrier acceptance and documents with your import adviser before committing.",
      "sections": [
        {
          "heading": "Before requesting a quote",
          "body": "Use the recommended references below as a starting point. Specify quantities, grade, packaging and destination; terms are confirmed per item."
        }
      ],
      "recommendedProductSlugs": [
        "olive-oil",
        "daghmous-honey",
        "organic-prickly-pear-seed-oil-bulk"
      ],
      "faqs": [
        {
          "question": "Can I combine references?",
          "answer": "Yes, enter each product and quantity in one buying list."
        }
      ],
      "ctaLabel": "Prepare your buying list"
    },
    "cosmetic-manufacturers": {
      "metaTitle": "Formulators: compare raw materials",
      "metaDescription": "Define the intended formula and test material identity before choosing a supplier reference.",
      "h1": "Formulators: compare raw materials",
      "heroIntro": "Define the intended formula and test material identity before choosing a supplier reference.",
      "understanding": "For oils, compare extraction, sensory profile and oxidation data. For powders, check particle size and contaminant limits. Approve a representative sample against written criteria.",
      "sections": [
        {
          "heading": "Before requesting a quote",
          "body": "Use the recommended references below as a starting point. Specify quantities, grade, packaging and destination; terms are confirmed per item."
        }
      ],
      "recommendedProductSlugs": [
        "organic-prickly-pear-seed-oil-bulk",
        "jojoba-oil",
        "moroccan-rhassoul-clay-bulk"
      ],
      "faqs": [
        {
          "question": "Can I combine references?",
          "answer": "Yes, enter each product and quantity in one buying list."
        }
      ],
      "ctaLabel": "Prepare your buying list"
    },
    "spas-hammams": {
      "metaTitle": "Spas and hammams: choose ritual essentials",
      "metaDescription": "Plan the products and washable accessories needed for a professional hammam routine.",
      "h1": "Spas and hammams: choose ritual essentials",
      "heroIntro": "Plan the products and washable accessories needed for a professional hammam routine.",
      "understanding": "Compare soap texture, clay format, glove abrasiveness and foot-tool material. Define hygiene, individual use and replacement arrangements; do not rely on therapeutic claims.",
      "sections": [
        {
          "heading": "Before requesting a quote",
          "body": "Use the recommended references below as a starting point. Specify quantities, grade, packaging and destination; terms are confirmed per item."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-beldi-black-soap-bulk",
        "moroccan-kessa-glove",
        "moroccan-mehka"
      ],
      "faqs": [
        {
          "question": "Can I combine references?",
          "answer": "Yes, enter each product and quantity in one buying list."
        }
      ],
      "ctaLabel": "Prepare your buying list"
    },
    "hotels-hospitality": {
      "metaTitle": "Hospitality: Moroccan wellness assortments",
      "metaDescription": "Select a small, practical wellness collection for guest experiences and hotel spas.",
      "h1": "Hospitality: Moroccan wellness assortments",
      "heroIntro": "Select a small, practical wellness collection for guest experiences and hotel spas.",
      "understanding": "Estimate consumption per room or treatment, ask about available packaging and hygiene instructions, and separate guest gifts from professional-use supplies. Confirm replenishment arrangements before purchase.",
      "sections": [
        {
          "heading": "Before requesting a quote",
          "body": "Use the recommended references below as a starting point. Specify quantities, grade, packaging and destination; terms are confirmed per item."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-kessa-glove",
        "organic-cosmetic-argan-oil-bulk",
        "moroccan-beldi-black-soap-bulk"
      ],
      "faqs": [
        {
          "question": "Can I combine references?",
          "answer": "Yes, enter each product and quantity in one buying list."
        }
      ],
      "ctaLabel": "Prepare your buying list"
    },
    "professional-retailers": {
      "metaTitle": "Retailers: create a balanced product selection",
      "metaDescription": "Choose a manageable selection of complementary traditional products and fragrances.",
      "h1": "Retailers: create a balanced product selection",
      "heroIntro": "Choose a manageable selection of complementary traditional products and fragrances.",
      "understanding": "Check the exact retail presentation, labeling language, ingredient disclosure and unit size. Keep food items separate from cosmetics and confirm category-specific compliance before listing products.",
      "sections": [
        {
          "heading": "Before requesting a quote",
          "body": "Use the recommended references below as a starting point. Specify quantities, grade, packaging and destination; terms are confirmed per item."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-matliya",
        "musk-bars",
        "hair-spray"
      ],
      "faqs": [
        {
          "question": "Can I combine references?",
          "answer": "Yes, enter each product and quantity in one buying list."
        }
      ],
      "ctaLabel": "Prepare your buying list"
    }
  },
  "fr": {
    "cosmetic-brands": {
      "metaTitle": "Marques de beauté : composer une gamme",
      "metaDescription": "Préparez une gamme cohérente d’huiles, poudres et produits finis plutôt que des formules sans lien.",
      "h1": "Marques de beauté : composer une gamme",
      "heroIntro": "Préparez une gamme cohérente d’huiles, poudres et produits finis plutôt que des formules sans lien.",
      "understanding": "Choisissez les références phares, comparez les textures et identifiez le conditionnement et la sécurité du marché avant validation graphique.",
      "sections": [
        {
          "heading": "Avant de demander un devis",
          "body": "Utilisez les références ci-dessous comme point de départ. Précisez quantités, grade, conditionnement et destination ; les conditions sont confirmées par article."
        }
      ],
      "recommendedProductSlugs": [
        "organic-cosmetic-argan-oil-bulk",
        "moroccan-aker-fassi-powder",
        "musk-bars"
      ],
      "faqs": [
        {
          "question": "Puis-je combiner les références ?",
          "answer": "Oui, indiquez chaque produit et quantité dans une même liste."
        }
      ],
      "ctaLabel": "Préparer votre liste d’achat"
    },
    "beauty-distributors": {
      "metaTitle": "Distributeurs beauté : planifier un assortiment",
      "metaDescription": "Composez une gamme de formats complémentaires et notez les besoins de réapprovisionnement par référence.",
      "h1": "Distributeurs beauté : planifier un assortiment",
      "heroIntro": "Composez une gamme de formats complémentaires et notez les besoins de réapprovisionnement par référence.",
      "understanding": "Séparez les produits prêts à vendre des matières premières. Comparez formats, stocks, documents de lot et coûts par référence.",
      "sections": [
        {
          "heading": "Avant de demander un devis",
          "body": "Utilisez les références ci-dessous comme point de départ. Précisez quantités, grade, conditionnement et destination ; les conditions sont confirmées par article."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-blue-nila-powder",
        "moroccan-beldi-black-soap-bulk",
        "musk-bars"
      ],
      "faqs": [
        {
          "question": "Puis-je combiner les références ?",
          "answer": "Oui, indiquez chaque produit et quantité dans une même liste."
        }
      ],
      "ctaLabel": "Préparer votre liste d’achat"
    },
    "importers": {
      "metaTitle": "Importateurs : préparer un envoi mixte",
      "metaDescription": "Une commande mixte peut inclure aliments, ingrédients cosmétiques et accessoires soumis à des règles distinctes.",
      "h1": "Importateurs : préparer un envoi mixte",
      "heroIntro": "Une commande mixte peut inclure aliments, ingrédients cosmétiques et accessoires soumis à des règles distinctes.",
      "understanding": "Indiquez destination, grade, quantités et emballage par produit. Vérifiez classification, acceptation du transporteur et documents avec votre conseil en importation.",
      "sections": [
        {
          "heading": "Avant de demander un devis",
          "body": "Utilisez les références ci-dessous comme point de départ. Précisez quantités, grade, conditionnement et destination ; les conditions sont confirmées par article."
        }
      ],
      "recommendedProductSlugs": [
        "olive-oil",
        "daghmous-honey",
        "organic-prickly-pear-seed-oil-bulk"
      ],
      "faqs": [
        {
          "question": "Puis-je combiner les références ?",
          "answer": "Oui, indiquez chaque produit et quantité dans une même liste."
        }
      ],
      "ctaLabel": "Préparer votre liste d’achat"
    },
    "cosmetic-manufacturers": {
      "metaTitle": "Formulateurs : comparer les matières premières",
      "metaDescription": "Définissez la formule visée et vérifiez l’identité de la matière avant de choisir une référence.",
      "h1": "Formulateurs : comparer les matières premières",
      "heroIntro": "Définissez la formule visée et vérifiez l’identité de la matière avant de choisir une référence.",
      "understanding": "Pour les huiles, comparez extraction, profil sensoriel et oxydation. Pour les poudres, vérifiez granulométrie et contaminants. Validez un échantillon selon des critères écrits.",
      "sections": [
        {
          "heading": "Avant de demander un devis",
          "body": "Utilisez les références ci-dessous comme point de départ. Précisez quantités, grade, conditionnement et destination ; les conditions sont confirmées par article."
        }
      ],
      "recommendedProductSlugs": [
        "organic-prickly-pear-seed-oil-bulk",
        "jojoba-oil",
        "moroccan-rhassoul-clay-bulk"
      ],
      "faqs": [
        {
          "question": "Puis-je combiner les références ?",
          "answer": "Oui, indiquez chaque produit et quantité dans une même liste."
        }
      ],
      "ctaLabel": "Préparer votre liste d’achat"
    },
    "spas-hammams": {
      "metaTitle": "Spas et hammams : choisir les essentiels du rituel",
      "metaDescription": "Prévoyez les produits et accessoires lavables nécessaires à un rituel professionnel.",
      "h1": "Spas et hammams : choisir les essentiels du rituel",
      "heroIntro": "Prévoyez les produits et accessoires lavables nécessaires à un rituel professionnel.",
      "understanding": "Comparez texture du savon, forme de l’argile, rugosité du gant et matière de la mehka. Prévoyez hygiène, usage individuel et remplacement ; évitez les allégations thérapeutiques.",
      "sections": [
        {
          "heading": "Avant de demander un devis",
          "body": "Utilisez les références ci-dessous comme point de départ. Précisez quantités, grade, conditionnement et destination ; les conditions sont confirmées par article."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-beldi-black-soap-bulk",
        "moroccan-kessa-glove",
        "moroccan-mehka"
      ],
      "faqs": [
        {
          "question": "Puis-je combiner les références ?",
          "answer": "Oui, indiquez chaque produit et quantité dans une même liste."
        }
      ],
      "ctaLabel": "Préparer votre liste d’achat"
    },
    "hotels-hospitality": {
      "metaTitle": "Hôtellerie : assortiments bien-être marocains",
      "metaDescription": "Sélectionnez une petite collection adaptée à l’expérience des clients et au spa hôtelier.",
      "h1": "Hôtellerie : assortiments bien-être marocains",
      "heroIntro": "Sélectionnez une petite collection adaptée à l’expérience des clients et au spa hôtelier.",
      "understanding": "Estimez la consommation par chambre ou soin, vérifiez les formats et l’hygiène, puis distinguez cadeaux clients et fournitures professionnelles. Confirmez le réapprovisionnement.",
      "sections": [
        {
          "heading": "Avant de demander un devis",
          "body": "Utilisez les références ci-dessous comme point de départ. Précisez quantités, grade, conditionnement et destination ; les conditions sont confirmées par article."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-kessa-glove",
        "organic-cosmetic-argan-oil-bulk",
        "moroccan-beldi-black-soap-bulk"
      ],
      "faqs": [
        {
          "question": "Puis-je combiner les références ?",
          "answer": "Oui, indiquez chaque produit et quantité dans une même liste."
        }
      ],
      "ctaLabel": "Préparer votre liste d’achat"
    },
    "professional-retailers": {
      "metaTitle": "Détaillants : créer une sélection équilibrée",
      "metaDescription": "Choisissez une sélection maîtrisée de produits traditionnels complémentaires et de parfums.",
      "h1": "Détaillants : créer une sélection équilibrée",
      "heroIntro": "Choisissez une sélection maîtrisée de produits traditionnels complémentaires et de parfums.",
      "understanding": "Vérifiez la présentation, la langue d’étiquetage, les ingrédients et la taille unitaire. Séparez aliments et cosmétiques et vérifiez la conformité par catégorie.",
      "sections": [
        {
          "heading": "Avant de demander un devis",
          "body": "Utilisez les références ci-dessous comme point de départ. Précisez quantités, grade, conditionnement et destination ; les conditions sont confirmées par article."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-matliya",
        "musk-bars",
        "hair-spray"
      ],
      "faqs": [
        {
          "question": "Puis-je combiner les références ?",
          "answer": "Oui, indiquez chaque produit et quantité dans une même liste."
        }
      ],
      "ctaLabel": "Préparer votre liste d’achat"
    }
  },
  "ar": {
    "cosmetic-brands": {
      "metaTitle": "علامات الجمال: بناء مجموعة",
      "metaDescription": "خطط لمجموعة منسجمة من الزيوت والمساحيق والمنتجات النهائية بدل تركيبات غير مترابطة.",
      "h1": "علامات الجمال: بناء مجموعة",
      "heroIntro": "خطط لمجموعة منسجمة من الزيوت والمساحيق والمنتجات النهائية بدل تركيبات غير مترابطة.",
      "understanding": "اختر المنتجات الأساسية وقارن قوام العينات وحدد التعبئة ومتطلبات السلامة قبل اعتماد التصميم.",
      "sections": [
        {
          "heading": "قبل طلب عرض السعر",
          "body": "استعمل المراجع أدناه كنقطة انطلاق وحدد الكميات والدرجة والتعبئة والوجهة؛ تؤكد الشروط لكل منتج."
        }
      ],
      "recommendedProductSlugs": [
        "organic-cosmetic-argan-oil-bulk",
        "moroccan-aker-fassi-powder",
        "musk-bars"
      ],
      "faqs": [
        {
          "question": "هل يمكن جمع عدة مراجع؟",
          "answer": "نعم، أدخل كل منتج وكميته في قائمة واحدة."
        }
      ],
      "ctaLabel": "جهز قائمة الشراء"
    },
    "beauty-distributors": {
      "metaTitle": "موزعو الجمال: تخطيط التشكيلة",
      "metaDescription": "كوّن تشكيلة متكاملة وسجل حاجات إعادة الطلب لكل مرجع.",
      "h1": "موزعو الجمال: تخطيط التشكيلة",
      "heroIntro": "كوّن تشكيلة متكاملة وسجل حاجات إعادة الطلب لكل مرجع.",
      "understanding": "افصل المنتجات الجاهزة للبيع عن المواد الأولية وقارن التعبئة والتوفر ووثائق الدفعات والتكلفة لكل منتج.",
      "sections": [
        {
          "heading": "قبل طلب عرض السعر",
          "body": "استعمل المراجع أدناه كنقطة انطلاق وحدد الكميات والدرجة والتعبئة والوجهة؛ تؤكد الشروط لكل منتج."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-blue-nila-powder",
        "moroccan-beldi-black-soap-bulk",
        "musk-bars"
      ],
      "faqs": [
        {
          "question": "هل يمكن جمع عدة مراجع؟",
          "answer": "نعم، أدخل كل منتج وكميته في قائمة واحدة."
        }
      ],
      "ctaLabel": "جهز قائمة الشراء"
    },
    "importers": {
      "metaTitle": "المستوردون: تجهيز شحنة متعددة المنتجات",
      "metaDescription": "قد يشمل الطلب المختلط أغذية ومكونات تجميلية وأدوات تخضع لقواعد مختلفة.",
      "h1": "المستوردون: تجهيز شحنة متعددة المنتجات",
      "heroIntro": "قد يشمل الطلب المختلط أغذية ومكونات تجميلية وأدوات تخضع لقواعد مختلفة.",
      "understanding": "حدد الوجهة والدرجة والكميات والتعبئة لكل منتج وراجع التصنيف وقبول الناقل والوثائق مع مختص الاستيراد قبل الالتزام.",
      "sections": [
        {
          "heading": "قبل طلب عرض السعر",
          "body": "استعمل المراجع أدناه كنقطة انطلاق وحدد الكميات والدرجة والتعبئة والوجهة؛ تؤكد الشروط لكل منتج."
        }
      ],
      "recommendedProductSlugs": [
        "olive-oil",
        "daghmous-honey",
        "organic-prickly-pear-seed-oil-bulk"
      ],
      "faqs": [
        {
          "question": "هل يمكن جمع عدة مراجع؟",
          "answer": "نعم، أدخل كل منتج وكميته في قائمة واحدة."
        }
      ],
      "ctaLabel": "جهز قائمة الشراء"
    },
    "cosmetic-manufacturers": {
      "metaTitle": "مصنعو المستحضرات: مقارنة المواد الأولية",
      "metaDescription": "حدد التركيبة المقصودة وتحقق من هوية المادة قبل اختيار المرجع.",
      "h1": "مصنعو المستحضرات: مقارنة المواد الأولية",
      "heroIntro": "حدد التركيبة المقصودة وتحقق من هوية المادة قبل اختيار المرجع.",
      "understanding": "للزيوت قارن الاستخلاص والخصائص الحسية والأكسدة. للمساحيق تحقق من حجم الحبيبات والملوثات واعتمد عينة وفق معايير مكتوبة.",
      "sections": [
        {
          "heading": "قبل طلب عرض السعر",
          "body": "استعمل المراجع أدناه كنقطة انطلاق وحدد الكميات والدرجة والتعبئة والوجهة؛ تؤكد الشروط لكل منتج."
        }
      ],
      "recommendedProductSlugs": [
        "organic-prickly-pear-seed-oil-bulk",
        "jojoba-oil",
        "moroccan-rhassoul-clay-bulk"
      ],
      "faqs": [
        {
          "question": "هل يمكن جمع عدة مراجع؟",
          "answer": "نعم، أدخل كل منتج وكميته في قائمة واحدة."
        }
      ],
      "ctaLabel": "جهز قائمة الشراء"
    },
    "spas-hammams": {
      "metaTitle": "السبا والحمامات: اختيار أساسيات الطقوس",
      "metaDescription": "خطط للمنتجات والأدوات القابلة للتنظيف المطلوبة للحمام المهني.",
      "h1": "السبا والحمامات: اختيار أساسيات الطقوس",
      "heroIntro": "خطط للمنتجات والأدوات القابلة للتنظيف المطلوبة للحمام المهني.",
      "understanding": "قارن قوام الصابون وشكل الطين وخشونة القفاز ومادة المحكة. حدد النظافة والاستخدام الفردي والاستبدال وتجنب الادعاءات العلاجية.",
      "sections": [
        {
          "heading": "قبل طلب عرض السعر",
          "body": "استعمل المراجع أدناه كنقطة انطلاق وحدد الكميات والدرجة والتعبئة والوجهة؛ تؤكد الشروط لكل منتج."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-beldi-black-soap-bulk",
        "moroccan-kessa-glove",
        "moroccan-mehka"
      ],
      "faqs": [
        {
          "question": "هل يمكن جمع عدة مراجع؟",
          "answer": "نعم، أدخل كل منتج وكميته في قائمة واحدة."
        }
      ],
      "ctaLabel": "جهز قائمة الشراء"
    },
    "hotels-hospitality": {
      "metaTitle": "الفنادق: مجموعات العناية المغربية",
      "metaDescription": "اختر مجموعة عملية صغيرة لتجربة الضيوف والسبا الفندقي.",
      "h1": "الفنادق: مجموعات العناية المغربية",
      "heroIntro": "اختر مجموعة عملية صغيرة لتجربة الضيوف والسبا الفندقي.",
      "understanding": "قدر الاستهلاك لكل غرفة أو جلسة، واسأل عن التعبئة والنظافة وافصل هدايا الضيوف عن اللوازم المهنية. أكد ترتيبات إعادة الطلب.",
      "sections": [
        {
          "heading": "قبل طلب عرض السعر",
          "body": "استعمل المراجع أدناه كنقطة انطلاق وحدد الكميات والدرجة والتعبئة والوجهة؛ تؤكد الشروط لكل منتج."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-kessa-glove",
        "organic-cosmetic-argan-oil-bulk",
        "moroccan-beldi-black-soap-bulk"
      ],
      "faqs": [
        {
          "question": "هل يمكن جمع عدة مراجع؟",
          "answer": "نعم، أدخل كل منتج وكميته في قائمة واحدة."
        }
      ],
      "ctaLabel": "جهز قائمة الشراء"
    },
    "professional-retailers": {
      "metaTitle": "تجار التجزئة: إعداد مجموعة متوازنة",
      "metaDescription": "اختر مجموعة مناسبة من المنتجات التقليدية المتكاملة والعطور.",
      "h1": "تجار التجزئة: إعداد مجموعة متوازنة",
      "heroIntro": "اختر مجموعة مناسبة من المنتجات التقليدية المتكاملة والعطور.",
      "understanding": "تحقق من طريقة العرض ولغة الوسم والمكونات وحجم الوحدة. افصل الأغذية عن المستحضرات وتحقق من متطلبات كل فئة قبل عرضها.",
      "sections": [
        {
          "heading": "قبل طلب عرض السعر",
          "body": "استعمل المراجع أدناه كنقطة انطلاق وحدد الكميات والدرجة والتعبئة والوجهة؛ تؤكد الشروط لكل منتج."
        }
      ],
      "recommendedProductSlugs": [
        "moroccan-matliya",
        "musk-bars",
        "hair-spray"
      ],
      "faqs": [
        {
          "question": "هل يمكن جمع عدة مراجع؟",
          "answer": "نعم، أدخل كل منتج وكميته في قائمة واحدة."
        }
      ],
      "ctaLabel": "جهز قائمة الشراء"
    }
  }
};
