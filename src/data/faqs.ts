export interface FaqItem {
  id: string;
  category: "Sourcing & Products" | "Private Label & MOQ" | "Quality & Certifications" | "Shipping & Payment";
  question: string;
  answer: string;
}

import type {Locale} from "@/lib/site";
const FAQ_BY_LOCALE: Record<Locale,FaqItem[]> = {
  "en": [
    {
      "id": "products-offered",
      "category": "Sourcing & Products",
      "question": "Which products can I request?",
      "answer": "The catalogue contains 18 references, including oils, hammam accessories, traditional colour products, fragrances, honey and almonds. Use the catalogue filters to prepare your list."
    },
    {
      "id": "mixed-order",
      "category": "Sourcing & Products",
      "question": "Can I request several products in one quotation?",
      "answer": "Yes. Select the references and enter quantities for each. The team confirms availability and terms for every item separately."
    },
    {
      "id": "moq",
      "category": "Private Label & MOQ",
      "question": "What is the minimum order?",
      "answer": "The minimum depends on the product, grade and packaging. Request current terms; no universal minimum is advertised."
    },
    {
      "id": "documents",
      "category": "Quality & Certifications",
      "question": "Which documents are available?",
      "answer": "Ask for the documents for the exact product and lot. Cosmetic, food and accessory documentation differs; certificates must match the product scope."
    },
    {
      "id": "sample",
      "category": "Sourcing & Products",
      "question": "Can I evaluate a sample?",
      "answer": "Specify your intended use and request a representative sample. Availability, price and delivery are confirmed in the quotation."
    },
    {
      "id": "destination",
      "category": "Shipping & Payment",
      "question": "How is international shipping arranged?",
      "answer": "Provide your country, product list and quantities. Applicable transport, documents, restrictions and costs are reviewed before order confirmation."
    }
  ],
  "fr": [
    {
      "id": "products-offered",
      "category": "Sourcing & Products",
      "question": "Quels produits puis-je demander ?",
      "answer": "Le catalogue contient 18 références, dont huiles, accessoires hammam, produits de couleur, parfums, miel et amandes. Utilisez les filtres pour préparer votre liste."
    },
    {
      "id": "mixed-order",
      "category": "Sourcing & Products",
      "question": "Puis-je demander plusieurs produits dans un devis ?",
      "answer": "Oui. Sélectionnez les références et indiquez les quantités. L’équipe confirme le stock et les conditions de chaque article."
    },
    {
      "id": "moq",
      "category": "Private Label & MOQ",
      "question": "Quel est le minimum de commande ?",
      "answer": "Le minimum dépend du produit, du grade et du conditionnement. Demandez les conditions actuelles."
    },
    {
      "id": "documents",
      "category": "Quality & Certifications",
      "question": "Quels documents sont disponibles ?",
      "answer": "Demandez les documents du produit et du lot précis. Les exigences diffèrent entre cosmétiques, aliments et accessoires ; vérifiez la portée des certificats."
    },
    {
      "id": "sample",
      "category": "Sourcing & Products",
      "question": "Puis-je évaluer un échantillon ?",
      "answer": "Précisez l’usage et demandez un échantillon représentatif. Disponibilité, prix et livraison sont confirmés dans le devis."
    },
    {
      "id": "destination",
      "category": "Shipping & Payment",
      "question": "Comment organiser le transport international ?",
      "answer": "Indiquez le pays, la liste et les quantités. Transport, documents, restrictions et coûts sont vérifiés avant confirmation."
    }
  ],
  "ar": [
    {
      "id": "products-offered",
      "category": "Sourcing & Products",
      "question": "ما المنتجات التي يمكن طلبها؟",
      "answer": "يضم الكتالوج 18 مرجعا من الزيوت ولوازم الحمام ومنتجات التلوين والعطور والعسل واللوز. استعمل الفلاتر لإعداد قائمتك."
    },
    {
      "id": "mixed-order",
      "category": "Sourcing & Products",
      "question": "هل يمكن طلب عدة منتجات في عرض واحد؟",
      "answer": "نعم. اختر المراجع وحدد الكميات. يؤكد الفريق التوفر والشروط لكل منتج على حدة."
    },
    {
      "id": "moq",
      "category": "Private Label & MOQ",
      "question": "ما الحد الأدنى للطلب؟",
      "answer": "يعتمد الحد الأدنى على المنتج والدرجة والتعبئة. اطلب الشروط الحالية."
    },
    {
      "id": "documents",
      "category": "Quality & Certifications",
      "question": "ما الوثائق المتاحة؟",
      "answer": "اطلب وثائق المنتج والدفعة المحددة. تختلف متطلبات المستحضرات والأغذية والأدوات، وتحقق من نطاق الشهادات."
    },
    {
      "id": "sample",
      "category": "Sourcing & Products",
      "question": "هل يمكن تقييم عينة؟",
      "answer": "حدد الاستعمال واطلب عينة ممثلة. يؤكد التوفر والثمن والتوصيل في عرض السعر."
    },
    {
      "id": "destination",
      "category": "Shipping & Payment",
      "question": "كيف يرتب النقل الدولي؟",
      "answer": "حدد البلد وقائمة المنتجات والكميات. تراجع خيارات النقل والوثائق والقيود والتكاليف قبل تأكيد الطلب."
    }
  ]
};
export const FAQS=FAQ_BY_LOCALE.en;
export function getFaqs(locale:Locale){return FAQ_BY_LOCALE[locale];}
