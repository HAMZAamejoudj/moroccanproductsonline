import type { Locale } from "./site";

export interface Dictionary {
  dir: "ltr" | "rtl";
  langName: string;
  nav: {
    home: string;
    products: string;
    solutions: string;
    industries: string;
    wholesale: string;
    privateLabel: string;
    export: string;
    quality: string;
    benefits: string;
    guides: string;
    about: string;
    faq: string;
    contact: string;
    requestQuote: string;
  };
  topbar: {
    origin: string;
    shipping: string;
    whatsappCta: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustNote: string;
    searchPlaceholder: string;
    searchButton: string;
  };
  sections: {
    categoriesEyebrow: string;
    categoriesTitle: string;
    categoriesDesc: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredDesc: string;
    viewAllProducts: string;
    viewSpecs: string;
    addToRfq: string;
    whyMoroccoEyebrow: string;
    whyMoroccoTitle: string;
    whyMoroccoDesc: string;
    servicesEyebrow: string;
    servicesTitle: string;
    qualityEyebrow: string;
    qualityTitle: string;
    qualityDesc: string;
    guidesEyebrow: string;
    guidesTitle: string;
    guidesDesc: string;
    readGuide: string;
    faqEyebrow: string;
    faqTitle: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  footer: {
    description: string;
    catalogCol: string;
    solutionsCol: string;
    companyCol: string;
    contactCol: string;
    paymentsLabel: string;
    logisticsLabel: string;
    rights: string;
    privacy: string;
    terms: string;
    hqLabel: string;
    factoryLabel: string;
  };
  rfq: {
    title: string;
    subtitle: string;
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    country: string;
    orderType: string;
    productInterest: string;
    volume: string;
    incoterms: string;
    notes: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successDesc: string;
  };
  megaMenu: {
    viewAllProducts: string;
    productFinderLink: string;
    categoriesTitle: string;
    popularProductsTitle: string;
    solutionsTitle: string;
    solutionsItems: { label: string; href: string }[];
    industriesTitle: string;
    industriesItems: { label: string; href: string }[];
    viewAllIndustries: string;
  };
  productFinder: {
    eyebrow: string;
    title: string;
    intro: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    applications: string[];
    purchasing: string[];
    back: string;
    next: string;
    skip: string;
    reset: string;
    resultsTitle: string;
    noResultsTitle: string;
    noResultsDesc: string;
    viewProduct: string;
    requestQuote: string;
    browseAll: string;
  };
  industries: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { name: string; description: string }[];
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
  };
  benefits: {
    eyebrow: string;
    title: string;
    intro: string;
    applicationsLabel: string;
    exploreLabel: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
  };
  categoryCarousel: {
    headingLine1: string;
    headingLine2: string;
    description: string;
    browseAllCta: string;
    findOutMore: string;
    scrollForMore: string;
  };
  collaboration: {
    eyebrow: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    ctaLabel: string;
  };
  globalReach: {
    eyebrow: string;
    title: string;
    intro: string;
    mapCaption: string;
    originName: string;
    originCaption: string;
    regions: { id: string; name: string; caption: string }[];
    secondaryMarkets: { id: string; name: string }[];
    illustrativeNote: string;
    contactTitle: string;
    contactDesc: string;
    primaryCta: string;
    secondaryCta: string;
  };
  botanicalStory: {
    introLine1: string;
    introLine2: string;
    message: string;
    exitLabel: string;
  };
}

const en: Dictionary = {
  dir: "ltr",
  langName: "English",
  nav: {
    home: "Home",
    products: "Products",
    solutions: "Solutions",
    industries: "Industries",
    wholesale: "Bulk & Wholesale",
    privateLabel: "Private Label",
    export: "Global Export",
    quality: "Quality & Certs",
    benefits: "Benefits",
    guides: "Blog",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    requestQuote: "Request Quote",
  },
  topbar: {
    origin: "Marrakech, Morocco",
    shipping: "International wholesale inquiries",
    whatsappCta: "WhatsApp B2B Desk",
  },
  hero: {
    eyebrow: "Moroccan products for professional buyers",
    title: "Build your Moroccan product assortment.",
    subtitle:
      "Explore 18 products across natural oils, hammam, traditional beauty, fragrance and selected foods for a mixed-product wholesale order. Prepare one buying list and request a tailored quotation.",
    primaryCta: "Explore Products",
    secondaryCta: "Request a Quote",
    trustNote: "Product grades, quantities and documents confirmed by reference",
    searchPlaceholder: "Search for a product or ingredient...",
    searchButton: "Search",
  },
  sections: {
    categoriesEyebrow: "Explore the catalogue",
    categoriesTitle: "Find the right product category",
    categoriesDesc:
      "Compare food, beauty and accessory categories before preparing your buying list.",
    featuredEyebrow: "Selected products",
    featuredTitle: "Discover our product range",
    featuredDesc:
      "Compare the actual product formats and request current commercial terms.",
    viewAllProducts: "Browse Full B2B Catalog",
    viewSpecs: "Technical Specs",
    addToRfq: "Request Quote",
    whyMoroccoEyebrow: "Strategic Sourcing Advantage",
    whyMoroccoTitle: "One purchasing brief, from Marrakech",
    whyMoroccoDesc:
      "Choose several products and specify the intended grade, quantities and destination. Ask for the documents relevant to each product.",
    servicesEyebrow: "End-to-End B2B Capabilities",
    servicesTitle: "Built for Importers, Formulators & Skincare Brands",
    qualityEyebrow: "Product evidence",
    qualityTitle: "Documents and quality checks",
    qualityDesc:
      "Request the applicable documents and verify certificate scope before placing an order.",
    guidesEyebrow: "Topical Authority & Sourcing Intelligence",
    guidesTitle: "Technical Sourcing Guides for B2B Buyers",
    guidesDesc:
      "Research-backed insights on purity verification, cosmetic regulations, MOQ economics, and Moroccan botanical chemistry.",
    readGuide: "Read Technical Guide",
    faqEyebrow: "Direct Answers for Procurement Teams",
    faqTitle: "Frequently Asked B2B Sourcing Questions",
    ctaTitle: "Ready to Evaluate Samples or Lock In Bulk Pricing?",
    ctaDesc:
      "Receive a tailored B2B quotation, technical data sheets (COA/MSDS), and sample kit dispatch options within 24 business hours.",
    ctaPrimary: "Start an RFQ / Sample Request",
    ctaSecondary: "Chat on WhatsApp",
  },
  footer: {
    description:
      "A Moroccan multi-product catalogue for professional buyers. Explore our range and request a tailored quotation.",
    catalogCol: "Product Catalog",
    solutionsCol: "B2B Solutions",
    companyCol: "Resources & Company",
    contactCol: "Export Desk",
    paymentsLabel: "Accepted International Payments",
    logisticsLabel: "Global Logistics Partners",
    rights: "Moroccan Products Online. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    hqLabel: "Commercial Office",
    factoryLabel: "Production Facility",
  },
  rfq: {
    title: "Request a B2B Quotation or Sample Kit",
    subtitle:
      "Share your target products, volume, packaging format, and destination country. Our export specialists respond within 24 hours.",
    companyName: "Company / Brand Name",
    contactName: "Full Name",
    email: "Business Email",
    phone: "Phone / WhatsApp (with country code)",
    country: "Destination Country",
    orderType: "Inquiry Type",
    productInterest: "Primary Product(s) of Interest",
    volume: "Estimated Volume / Quantity",
    incoterms: "Preferred Incoterms / Shipping",
    notes: "Packaging, Private Label, or Documentation Requirements",
    submit: "Submit B2B Quotation Request",
    submitting: "Submitting Request...",
    successTitle: "Quotation Request Received",
    successDesc:
      "Thank you. Your inquiry reference has been logged and our Marrakesh export desk will respond with pricing and COA/MSDS sheets within 24 business hours.",
  },
  megaMenu: {
    viewAllProducts: "View All Products",
    productFinderLink: "Product Finder",
    categoriesTitle: "Shop by Category",
    popularProductsTitle: "Popular Products",
    solutionsTitle: "Solutions",
    solutionsItems: [
      { label: "Bulk & Wholesale", href: "/wholesale" },
      { label: "Private Label", href: "/private-label" },
      { label: "Global Export", href: "/export" },
    ],
    industriesTitle: "Industries",
    industriesItems: [
      { label: "Cosmetic Brands", href: "/industries/cosmetic-brands" },
      { label: "Beauty Distributors", href: "/industries/beauty-distributors" },
      { label: "Importers", href: "/industries/importers" },
      { label: "Cosmetic Manufacturers", href: "/industries/cosmetic-manufacturers" },
      { label: "Spas & Hammams", href: "/industries/spas-hammams" },
      { label: "Hotels & Hospitality", href: "/industries/hotels-hospitality" },
      { label: "Professional Retailers", href: "/industries/professional-retailers" },
    ],
    viewAllIndustries: "View All Industries",
  },
  productFinder: {
    eyebrow: "Guided Product Discovery",
    title: "Find the Right Moroccan Ingredient",
    intro:
      "Choose a category and intended application to find relevant catalogue references. Availability is confirmed by quotation.",
    step1Title: "What are you looking for?",
    step2Title: "What will you use it for?",
    step3Title: "How do you plan to purchase?",
    applications: [
      "Face Care",
      "Hair Care",
      "Body Care",
      "Cosmetic Formulation",
      "Professional Hammam",
      "Spa Products",
    ],
    purchasing: ["Bulk / Wholesale", "Private Label", "Retail-Ready Packaging"],
    back: "Back",
    next: "Next",
    skip: "Skip this step",
    reset: "Start Over",
    resultsTitle: "Your Matching Products",
    noResultsTitle: "No Exact Matches Yet",
    noResultsDesc:
      "Try adjusting your selections, or browse our complete catalog.",
    viewProduct: "View Product",
    requestQuote: "Request a Quote",
    browseAll: "Browse All Products",
  },
  industries: {
    eyebrow: "Who We Serve",
    title: "Built for Professional Buyers Across the Beauty Industry",
    intro:
      "From independent cosmetic brands to international distributors, our bulk and private-label supply is structured around how professional buyers actually work.",
    items: [
      {
        name: "Cosmetic Brands",
        description:
          "Compare oils, powders and finished beauty products to build a coherent assortment.",
      },
      {
        name: "Beauty Distributors",
        description:
          "Plan a range of complementary products and confirm stock, pack sizes and reorder terms per reference.",
      },
      {
        name: "Importers",
        description:
          "Prepare a mixed shipment with the correct product classifications and destination-specific documentation.",
      },
      {
        name: "Cosmetic Manufacturers",
        description:
          "Contract manufacturers and labs integrating Argan oil, Rhassoul clay, or essential oils into their own finished formulations at bulk volume.",
      },
      {
        name: "Spas & Hammams",
        description:
          "Choose black soap, ghassoul, Kessa gloves and foot-care accessories for professional hammam routines.",
      },
      {
        name: "Hotels & Hospitality",
        description:
          "Hotels, riads, and resorts sourcing natural Moroccan amenities and spa products for guest wellness experiences, where genuinely available.",
      },
      {
        name: "Professional Retailers",
        description:
          "Retail chains and specialty stores looking for retail-ready, private-label Moroccan natural cosmetics with reliable supply continuity.",
      },
    ],
    ctaTitle: "Not sure where your business fits?",
    ctaDesc:
      "Tell us about your business and we will recommend the right products and supply format.",
    ctaButton: "Talk to Our Export Desk",
  },
  benefits: {
    eyebrow: "Ingredient Knowledge",
    title: "Product applications and selection",
    intro:
      "Explore intended applications by category. Food grades, cosmetic formulas and accessories have distinct safety and documentation requirements.",
    applicationsLabel: "Typical Applications",
    exploreLabel: "Explore Products",
    ctaTitle: "Have a Specific Formulation Question?",
    ctaDesc:
      "Our technical team can advise on INCI compliance, blending ratios, and documentation for your market.",
    ctaButton: "Contact Our Team",
  },
  categoryCarousel: {
    headingLine1: "Moroccan products.",
    headingLine2: "Sourcing made simple.",
    description:
      "Find the right combination of oils, traditional beauty, hammam accessories, fragrances and selected food products for your business.",
    browseAllCta: "Browse All Products",
    findOutMore: "Find Out More",
    scrollForMore: "Scroll for more",
  },
  collaboration: {
    eyebrow: "Moroccan Expertise",
    title: "A clear purchasing process",
    paragraph1:
      "Start with the product reference and intended use. Compare grades and samples before approving an order.",
    paragraph2:
      "Our Marrakech contact point helps prepare a quotation covering the requested assortment, packaging, destination and applicable documents.",
    ctaLabel: "Learn About Our Sourcing",
  },
  globalReach: {
    eyebrow: "Global Reach",
    title: "From Marrakech to the world",
    intro:
      "Tell us your destination and product requirements. Transport and import conditions are reviewed before quotation.",
    mapCaption:
      "An illustrative guide to our export lanes, not a record of specific customer locations.",
    originName: "Marrakech, Morocco",
    originCaption: "Our commercial base in Marrakech, Morocco.",
    regions: [
      { id: "europe", name: "Europe", caption: "EUR.1 preferential duty-free export; air and sea freight via Tangier Med." },
      { id: "north-america", name: "North America", caption: "Air courier and air freight via DHL, FedEx and UPS, with full export documentation." },
      { id: "middle-east", name: "Middle East", caption: "Air freight and courier service across the GCC, with Aramex and partner carriers." },
      { id: "africa", name: "Africa", caption: "Regional freight across the continent, coordinated from our Marrakech export desk." },
      { id: "asia-pacific", name: "Asia-Pacific", caption: "Sea freight (LCL/FCL) via Tangier Med, with air options for sample and urgent orders." },
    ],
    secondaryMarkets: [
      { id: "germany", name: "Germany" },
      { id: "unitedKingdom", name: "United Kingdom" },
      { id: "spain", name: "Spain" },
      { id: "canada", name: "Canada" },
      { id: "brazil", name: "Brazil" },
      { id: "saudiArabia", name: "Saudi Arabia" },
      { id: "senegal", name: "Senegal" },
      { id: "china", name: "China" },
      { id: "japan", name: "Japan" },
      { id: "australia", name: "Australia" },
    ],
    illustrativeNote: "Illustrative international reach — not a confirmed shipment destination.",
    contactTitle: "Get in Touch",
    contactDesc: "Discuss your product requirements, destination market, packaging needs and wholesale project with our team.",
    primaryCta: "Contact Us",
    secondaryCta: "Request a Quote",
  },
  botanicalStory: {
    introLine1: "Rooted in Morocco.",
    introLine2: "Connected to the World.",
    message: "Authentic Moroccan Ingredients.",
    exitLabel: "Discover Our Products",
  },
};

const fr: Dictionary = {
  dir: "ltr",
  langName: "Français",
  nav: {
    home: "Accueil",
    products: "Produits",
    solutions: "Solutions",
    industries: "Secteurs",
    wholesale: "Vrac & Grossiste",
    privateLabel: "Marque Blanche",
    export: "Export Mondial",
    quality: "Qualité & Certifs",
    benefits: "Bienfaits",
    guides: "Blog",
    about: "À Propos",
    faq: "FAQ",
    contact: "Contact",
    requestQuote: "Demander un Devis",
  },
  topbar: {
    origin: "Marrakech, Maroc",
    shipping: "Demandes de devis à l’international",
    whatsappCta: "WhatsApp B2B",
  },
  hero: {
    eyebrow: "Produits marocains pour les professionnels",
    title: "Composez votre assortiment marocain.",
    subtitle:
      "Découvrez 18 produits : huiles, hammam, beauté traditionnelle, parfums et spécialités alimentaires. Préparez une liste d’achat et demandez un devis adapté.",
    primaryCta: "Explorer les Produits",
    secondaryCta: "Demander un Devis",
    trustNote: "Grades, quantités et documents confirmés par référence",
    searchPlaceholder: "Rechercher un produit ou un ingrédient...",
    searchButton: "Rechercher",
  },
  sections: {
    categoriesEyebrow: "Explorer le catalogue",
    categoriesTitle: "Trouvez la bonne catégorie",
    categoriesDesc:
      "Comparez les produits alimentaires, de beauté et les accessoires.",
    featuredEyebrow: "Sélection de produits",
    featuredTitle: "Découvrez notre gamme",
    featuredDesc:
      "Comparez les formats et demandez les conditions commerciales actuelles.",
    viewAllProducts: "Voir tout le Catalogue B2B",
    viewSpecs: "Fiche Technique",
    addToRfq: "Demander un Devis",
    whyMoroccoEyebrow: "Avantage Stratégique",
    whyMoroccoTitle: "Un dossier d’achat depuis Marrakech",
    whyMoroccoDesc:
      "Choisissez plusieurs produits et précisez les grades, quantités et destination. Demandez les documents propres à chaque référence.",
    servicesEyebrow: "Capacités B2B Intégrées",
    servicesTitle: "Conçu pour Importateurs, Formulateurs & Marques Cosmétiques",
    qualityEyebrow: "Justificatifs produits",
    qualityTitle: "Documents et contrôles de qualité",
    qualityDesc:
      "Demandez les documents applicables et vérifiez la portée des certificats avant commande.",
    guidesEyebrow: "Expertise & Veille Sourcing",
    guidesTitle: "Guides Techniques pour Acheteurs B2B",
    guidesDesc:
      "Analyses approfondies sur la pureté, la réglementation cosmétique UE/USA, les MOQ et la chimie botanique marocaine.",
    readGuide: "Lire le Guide Technique",
    faqEyebrow: "Réponses aux Équipes Achats",
    faqTitle: "Questions Fréquentes Sourcing & Export B2B",
    ctaTitle: "Prêt à Tester nos Échantillons ou Obtenir un Tarif Vrac ?",
    ctaDesc:
      "Recevez votre devis B2B personnalisé, fiches techniques (COA/FDS) et options d'envoi d'échantillons sous 24h ouvrées.",
    ctaPrimary: "Démarrer une Demande de Devis",
    ctaSecondary: "Discuter sur WhatsApp",
  },
  footer: {
    description:
      "Catalogue marocain multi-produits pour professionnels. Découvrez la gamme et demandez un devis adapté.",
    catalogCol: "Catalogue Produits",
    solutionsCol: "Solutions B2B",
    companyCol: "Ressources & Société",
    contactCol: "Bureau Export",
    paymentsLabel: "Paiements Internationaux Acceptés",
    logisticsLabel: "Partenaires Logistiques Mondiaux",
    rights: "Moroccan Products Online. Tous droits réservés.",
    privacy: "Politique de Confidentialité",
    terms: "Conditions d'Utilisation",
    hqLabel: "Bureau Commercial",
    factoryLabel: "Unité de Production",
  },
  rfq: {
    title: "Demander un Devis B2B ou un Kit d'Échantillons",
    subtitle:
      "Indiquez vos produits, volumes, conditionnements et pays de destination. Notre équipe export répond sous 24 heures.",
    companyName: "Société / Marque",
    contactName: "Nom Complet",
    email: "Email Professionnel",
    phone: "Téléphone / WhatsApp (avec indicatif)",
    country: "Pays de Destination",
    orderType: "Type de Demande",
    productInterest: "Produit(s) Recherché(s)",
    volume: "Volume / Quantité Estimée",
    incoterms: "Incoterms / Transport Souhaité",
    notes: "Exigences Packaging, Marque Blanche ou Documentation",
    submit: "Envoyer la Demande de Devis B2B",
    submitting: "Envoi en cours...",
    successTitle: "Demande de Devis Enregistrée",
    successDesc:
      "Merci. Votre référence a été enregistrée et notre bureau export de Marrakech vous transmettra tarif et fiches COA/FDS sous 24h ouvrées.",
  },
  megaMenu: {
    viewAllProducts: "Voir Tous les Produits",
    productFinderLink: "Trouver un Produit",
    categoriesTitle: "Par Catégorie",
    popularProductsTitle: "Produits Populaires",
    solutionsTitle: "Solutions",
    solutionsItems: [
      { label: "Vrac & Grossiste", href: "/wholesale" },
      { label: "Marque Blanche", href: "/private-label" },
      { label: "Export Mondial", href: "/export" },
    ],
    industriesTitle: "Secteurs",
    industriesItems: [
      { label: "Marques Cosmétiques", href: "/industries/cosmetic-brands" },
      { label: "Distributeurs Beauté", href: "/industries/beauty-distributors" },
      { label: "Importateurs", href: "/industries/importers" },
      { label: "Fabricants Cosmétiques", href: "/industries/cosmetic-manufacturers" },
      { label: "Spas & Hammams", href: "/industries/spas-hammams" },
      { label: "Hôtels & Hôtellerie", href: "/industries/hotels-hospitality" },
      { label: "Détaillants Professionnels", href: "/industries/professional-retailers" },
    ],
    viewAllIndustries: "Voir Tous les Secteurs",
  },
  productFinder: {
    eyebrow: "Recherche Guidée de Produits",
    title: "Trouvez le Bon Ingrédient Marocain",
    intro:
      "Choisissez une catégorie et un usage pour trouver les références pertinentes. La disponibilité est confirmée sur devis.",
    step1Title: "Que recherchez-vous ?",
    step2Title: "Pour quel usage ?",
    step3Title: "Comment souhaitez-vous acheter ?",
    applications: [
      "Soin du Visage",
      "Soin des Cheveux",
      "Soin du Corps",
      "Formulation Cosmétique",
      "Hammam Professionnel",
      "Produits Spa",
    ],
    purchasing: ["Vrac / Grossiste", "Marque Blanche", "Emballage Prêt à la Vente"],
    back: "Retour",
    next: "Suivant",
    skip: "Passer cette étape",
    reset: "Recommencer",
    resultsTitle: "Vos Produits Correspondants",
    noResultsTitle: "Aucune Correspondance Exacte",
    noResultsDesc:
      "Essayez d'ajuster vos sélections ou parcourez notre catalogue complet.",
    viewProduct: "Voir le Produit",
    requestQuote: "Demander un Devis",
    browseAll: "Voir Tout le Catalogue",
  },
  industries: {
    eyebrow: "Nos Clients",
    title: "Conçu pour les Acheteurs Professionnels de la Beauté",
    intro:
      "Des marques de cosmétiques indépendantes aux distributeurs internationaux, notre offre vrac et marque blanche est structurée autour des besoins réels des acheteurs professionnels.",
    items: [
      {
        name: "Marques Cosmétiques",
        description:
          "Comparez huiles, poudres et produits finis pour composer une gamme cohérente.",
      },
      {
        name: "Distributeurs Beauté",
        description:
          "Distributeurs régionaux construisant une gamme de produits marocains naturels et bio avec une documentation constante lot par lot.",
      },
      {
        name: "Importateurs",
        description:
          "Importateurs internationaux nécessitant une documentation d'export complète, codes SH et emballages prêts pour les Incoterms.",
      },
      {
        name: "Fabricants Cosmétiques",
        description:
          "Façonniers et laboratoires intégrant huile d'Argan, argile Rhassoul ou huiles essentielles dans leurs propres formulations en volume.",
      },
      {
        name: "Spas & Hammams",
        description:
          "Choisissez savon noir, ghassoul, gants de Kessa et accessoires pour les pieds.",
      },
      {
        name: "Hôtels & Hôtellerie",
        description:
          "Hôtels, riads et resorts sourçant des produits de bien-être marocains naturels pour l'expérience bien-être de leurs clients, lorsque réellement disponibles.",
      },
      {
        name: "Détaillants Professionnels",
        description:
          "Chaînes de distribution et boutiques spécialisées recherchant des cosmétiques naturels marocains prêts à la vente en marque blanche.",
      },
    ],
    ctaTitle: "Vous ne savez pas où se situe votre activité ?",
    ctaDesc:
      "Parlez-nous de votre activité et nous vous recommanderons les produits et le format d'approvisionnement adaptés.",
    ctaButton: "Contacter notre Bureau Export",
  },
  benefits: {
    eyebrow: "Connaissance des Ingrédients",
    title: "Usages et choix des produits",
    intro:
      "Explorez les usages par catégorie. Les aliments, cosmétiques et accessoires ont des exigences distinctes.",
    applicationsLabel: "Applications Courantes",
    exploreLabel: "Explorer les Produits",
    ctaTitle: "Une Question de Formulation Spécifique ?",
    ctaDesc:
      "Notre équipe technique peut vous conseiller sur la conformité INCI, les ratios de formulation et la documentation pour votre marché.",
    ctaButton: "Contacter Notre Équipe",
  },
  categoryCarousel: {
    headingLine1: "Produits marocains.",
    headingLine2: "Approvisionnement simplifié.",
    description:
      "Composez un assortiment d’huiles, de beauté traditionnelle, d’accessoires hammam, de parfums et de spécialités alimentaires.",
    browseAllCta: "Parcourir Tous les Produits",
    findOutMore: "En Savoir Plus",
    scrollForMore: "Faites défiler pour voir plus",
  },
  collaboration: {
    eyebrow: "Expertise Marocaine",
    title: "Un processus d’achat clair",
    paragraph1:
      "Commencez par la référence et l’usage prévu. Comparez les grades et les échantillons avant validation.",
    paragraph2:
      "Notre contact à Marrakech vous aide à préparer un devis pour l’assortiment, le conditionnement, la destination et les documents.",
    ctaLabel: "En Savoir Plus sur Notre Approvisionnement",
  },
  globalReach: {
    eyebrow: "Rayonnement International",
    title: "De Marrakech vers le monde",
    intro:
      "Indiquez la destination et vos besoins. Les conditions de transport et d’importation sont étudiées avant devis.",
    mapCaption:
      "Un aperçu illustratif de nos axes d'exportation, non un relevé de localisations clients précises.",
    originName: "Marrakech, Maroc",
    originCaption: "Notre base commerciale à Marrakech, au Maroc.",
    regions: [
      { id: "europe", name: "Europe", caption: "Export préférentiel en franchise de droits (EUR.1) ; fret aérien et maritime via Tanger Med." },
      { id: "north-america", name: "Amérique du Nord", caption: "Courrier aérien et fret aérien via DHL, FedEx et UPS, avec documentation d'export complète." },
      { id: "middle-east", name: "Moyen-Orient", caption: "Fret aérien et service de courrier dans tout le Golfe, avec Aramex et partenaires." },
      { id: "africa", name: "Afrique", caption: "Fret régional sur tout le continent, coordonné depuis notre bureau export de Marrakech." },
      { id: "asia-pacific", name: "Asie-Pacifique", caption: "Fret maritime (LCL/FCL) via Tanger Med, avec options aériennes pour échantillons et commandes urgentes." },
    ],
    secondaryMarkets: [
      { id: "germany", name: "Allemagne" },
      { id: "unitedKingdom", name: "Royaume-Uni" },
      { id: "spain", name: "Espagne" },
      { id: "canada", name: "Canada" },
      { id: "brazil", name: "Brésil" },
      { id: "saudiArabia", name: "Arabie Saoudite" },
      { id: "senegal", name: "Sénégal" },
      { id: "china", name: "Chine" },
      { id: "japan", name: "Japon" },
      { id: "australia", name: "Australie" },
    ],
    illustrativeNote: "Rayonnement international illustratif — non une destination d'expédition confirmée.",
    contactTitle: "Contactez-Nous",
    contactDesc: "Discutez de vos besoins produits, de votre marché de destination, de votre conditionnement et de votre projet de gros avec notre équipe.",
    primaryCta: "Nous Contacter",
    secondaryCta: "Demander un Devis",
  },
  botanicalStory: {
    introLine1: "Enracinés au Maroc.",
    introLine2: "Connectés au Monde.",
    message: "Des Ingrédients Marocains Authentiques.",
    exitLabel: "Découvrir Nos Produits",
  },
};

const ar: Dictionary = {
  dir: "rtl",
  langName: "العربية",
  nav: {
    home: "الرئيسية",
    products: "المنتجات",
    solutions: "الحلول",
    industries: "القطاعات",
    wholesale: "البيع بالجملة",
    privateLabel: "العلامة الخاصة",
    export: "التصدير الدولي",
    quality: "الجودة والشهادات",
    benefits: "الفوائد",
    guides: "المدونة",
    about: "من نحن",
    faq: "الأسئلة الشائعة",
    contact: "اتصل بنا",
    requestQuote: "طلب عرض سعر",
  },
  topbar: {
    origin: "مراكش، المغرب",
    shipping: "طلبات الجملة الدولية",
    whatsappCta: "واتساب المبيعات B2B",
  },
  hero: {
    eyebrow: "منتجات مغربية للمشترين المهنيين",
    title: "كوّن مجموعتك من المنتجات المغربية.",
    subtitle:
      "اكتشف 18 منتجا من الزيوت والحمام والجمال التقليدي والعطور والأغذية المختارة. جهز قائمة شراء واحدة واطلب عرض سعر مناسبا.",
    primaryCta: "استكشف المنتجات",
    secondaryCta: "طلب عرض سعر",
    trustNote: "تؤكد الدرجات والكميات والوثائق لكل مرجع",
    searchPlaceholder: "ابحث عن منتج أو مكوّن...",
    searchButton: "بحث",
  },
  sections: {
    categoriesEyebrow: "تصفح الكتالوج",
    categoriesTitle: "اختر الفئة المناسبة",
    categoriesDesc:
      "قارن المنتجات الغذائية والتجميلية والأدوات قبل إعداد قائمة الشراء.",
    featuredEyebrow: "منتجات مختارة",
    featuredTitle: "اكتشف مجموعتنا",
    featuredDesc:
      "قارن أشكال المنتجات واطلب الشروط التجارية الحالية.",
    viewAllProducts: "تصفح الكتالوج الكامل",
    viewSpecs: "المواصفات التقنية",
    addToRfq: "طلب تسعيرة",
    whyMoroccoEyebrow: "ميزة التوريد الاستراتيجي",
    whyMoroccoTitle: "طلب شراء موحد من مراكش",
    whyMoroccoDesc:
      "اختر عدة منتجات وحدد الدرجة والكميات والوجهة. اطلب الوثائق الخاصة بكل مرجع.",
    servicesEyebrow: "حلول B2B متكاملة",
    servicesTitle: "خدمات مصممة للمستوردين والمصنّعين والعلامات التجارية",
    qualityEyebrow: "وثائق المنتجات",
    qualityTitle: "الوثائق ومراجعة الجودة",
    qualityDesc:
      "اطلب الوثائق المناسبة وتحقق من نطاق الشهادات قبل الطلب.",
    guidesEyebrow: "المرجعية المعرفية للتوريد",
    guidesTitle: "أدلة تقنية لفرق المشتريات B2B",
    guidesDesc:
      "دراسات موثقة حول فحص النقاء، لوائح التجميل الأوروبية والأمريكية، اقتصاديات الحد الأدنى للطلب، وكيمياء النباتات المغربية.",
    readGuide: "اقرأ الدليل التقني",
    faqEyebrow: "إجابات مباشرة لفرق المشتريات",
    faqTitle: "الأسئلة الشائعة حول الجملة والتصدير",
    ctaTitle: "هل أنت مستعد لتجربة العينات أو الحصول على أسعار الجملة؟",
    ctaDesc:
      "احصل على عرض سعر مخصص، وشهادات COA/MSDS، وخيارات شحن العينات خلال 24 ساعة عمل.",
    ctaPrimary: "ابدأ طلب عرض السعر",
    ctaSecondary: "تواصل عبر واتساب",
  },
  footer: {
    description:
      "كتالوج مغربي متعدد المنتجات للمهنيين. اكتشف المجموعة واطلب عرض سعر يناسب مشروعك.",
    catalogCol: "كتالوج المنتجات",
    solutionsCol: "حلول الأعمال B2B",
    companyCol: "الموارد والشركة",
    contactCol: "مكتب التصدير",
    paymentsLabel: "طرق الدفع الدولية المقبولة",
    logisticsLabel: "شركاء الشحن العالمي",
    rights: "Moroccan Products Online. جميع الحقوق محفوظة.",
    privacy: "سياسة الخصوصية",
    terms: "شروط الخدمة",
    hqLabel: "المكتب التجاري",
    factoryLabel: "وحدة الإنتاج",
  },
  rfq: {
    title: "طلب عرض سعر B2B أو حزمة عينات",
    subtitle:
      "شاركنا المنتجات المطلوبة، الكميات، التغليف، ودولة الوجهة وسيتواصل معك فريق التصدير خلال 24 ساعة.",
    companyName: "اسم الشركة / العلامة التجارية",
    contactName: "الاسم الكامل",
    email: "البريد الإلكتروني المهني",
    phone: "الهاتف / واتساب (مع رمز الدولة)",
    country: "دولة الوجهة",
    orderType: "نوع الطلب",
    productInterest: "المنتجات المطلوبة",
    volume: "الكمية / الحجم التقديري",
    incoterms: "شروط الشحن المفضلة (Incoterms)",
    notes: "متطلبات التغليف أو العلامة الخاصة أو الشهادات",
    submit: "إرسال طلب عرض السعر",
    submitting: "جاري الإرسال...",
    successTitle: "تم استلام طلب عرض السعر بنجاح",
    successDesc:
      "شكراً لتواصلك. تم تسجيل طلبك وسيتواصل معك مكتب التصدير في مراكش بالتسعيرة وشهادات COA/MSDS خلال 24 ساعة عمل.",
  },
  megaMenu: {
    viewAllProducts: "عرض كل المنتجات",
    productFinderLink: "مساعد اختيار المنتج",
    categoriesTitle: "تصفح حسب الفئة",
    popularProductsTitle: "منتجات مميزة",
    solutionsTitle: "الحلول",
    solutionsItems: [
      { label: "البيع بالجملة", href: "/wholesale" },
      { label: "العلامة الخاصة", href: "/private-label" },
      { label: "التصدير الدولي", href: "/export" },
    ],
    industriesTitle: "القطاعات",
    industriesItems: [
      { label: "علامات التجميل", href: "/industries/cosmetic-brands" },
      { label: "موزعو مستحضرات التجميل", href: "/industries/beauty-distributors" },
      { label: "المستوردون", href: "/industries/importers" },
      { label: "مصنعو مستحضرات التجميل", href: "/industries/cosmetic-manufacturers" },
      { label: "السبا والحمامات", href: "/industries/spas-hammams" },
      { label: "الفنادق والضيافة", href: "/industries/hotels-hospitality" },
      { label: "تجار التجزئة المحترفون", href: "/industries/professional-retailers" },
    ],
    viewAllIndustries: "عرض كل القطاعات",
  },
  productFinder: {
    eyebrow: "مساعد اختيار المنتج",
    title: "اعثر على المكوّن المغربي المناسب",
    intro:
      "اختر الفئة والاستعمال للعثور على المراجع المناسبة. يؤكد التوفر في عرض السعر.",
    step1Title: "ما الذي تبحث عنه؟",
    step2Title: "لأي استخدام؟",
    step3Title: "كيف تخطط للشراء؟",
    applications: [
      "العناية بالوجه",
      "العناية بالشعر",
      "العناية بالجسم",
      "التركيبات التجميلية",
      "الحمام المغربي الاحترافي",
      "منتجات السبا",
    ],
    purchasing: ["بالجملة", "علامة خاصة", "تغليف جاهز للبيع بالتجزئة"],
    back: "رجوع",
    next: "التالي",
    skip: "تخطي هذه الخطوة",
    reset: "البدء من جديد",
    resultsTitle: "المنتجات المطابقة",
    noResultsTitle: "لا توجد مطابقة دقيقة بعد",
    noResultsDesc:
      "حاول تعديل اختياراتك، أو تصفح الكتالوج الكامل.",
    viewProduct: "عرض المنتج",
    requestQuote: "طلب عرض سعر",
    browseAll: "تصفح كل المنتجات",
  },
  industries: {
    eyebrow: "من نخدم",
    title: "مصمم للمشترين المحترفين في قطاع التجميل",
    intro:
      "من علامات التجميل المستقلة إلى الموزعين الدوليين، تم تصميم عرضنا بالجملة وبالعلامة الخاصة وفق احتياجات المشترين المحترفين الفعلية.",
    items: [
      {
        name: "علامات التجميل",
        description:
          "مصنّعو التركيبات والعلامات المستقلة الذين يوردون الزيوت والطين والمياه النباتية المغربية الموثقة كمكونات أو كمنتجات نهائية بعلامة خاصة.",
      },
      {
        name: "موزعو مستحضرات التجميل",
        description:
          "خطط لتشكيلة متكاملة وتحقق من التوفر والتعبئة وشروط إعادة الطلب لكل مرجع.",
      },
      {
        name: "المستوردون",
        description:
          "مستوردون دوليون يحتاجون وثائق تصدير كاملة ورموز جمركية HS وتغليف جاهز لشروط Incoterms للتخليص الجمركي.",
      },
      {
        name: "مصنعو مستحضرات التجميل",
        description:
          "مصنّعون ومختبرات يدمجون زيت الأركان أو طين الغاسول أو الزيوت الأساسية في تركيباتهم الخاصة بكميات كبيرة.",
      },
      {
        name: "السبا والحمامات",
        description:
          "اختر الصابون البلدي والغاسول وقفاز الكيس والمحكة للاستخدام المهني.",
      },
      {
        name: "الفنادق والضيافة",
        description:
          "الفنادق والرياضات والمنتجعات التي توفر منتجات مغربية طبيعية لتجارب العناية والاسترخاء لضيوفها، عند توفرها فعلياً.",
      },
      {
        name: "تجار التجزئة المحترفون",
        description:
          "سلاسل البيع بالتجزئة والمتاجر المتخصصة الباحثة عن مستحضرات تجميل مغربية طبيعية جاهزة للبيع بعلامة خاصة موثوقة.",
      },
    ],
    ctaTitle: "لست متأكداً أين يقع نشاطك؟",
    ctaDesc:
      "أخبرنا عن نشاطك وسنوصي لك بالمنتجات وصيغة التوريد المناسبة.",
    ctaButton: "تواصل مع مكتب التصدير",
  },
  benefits: {
    eyebrow: "معرفة المكونات",
    title: "استعمالات المنتجات واختيارها",
    intro:
      "اكتشف الاستعمالات حسب الفئة. تختلف متطلبات السلامة والوثائق بين الأغذية والمستحضرات والأدوات.",
    applicationsLabel: "الاستخدامات الشائعة",
    exploreLabel: "استكشف المنتجات",
    ctaTitle: "هل لديك سؤال محدد حول التركيبات؟",
    ctaDesc:
      "يمكن لفريقنا التقني تقديم المشورة حول الامتثال لـ INCI ونسب الخلط والتوثيق الخاص بسوقك.",
    ctaButton: "تواصل مع فريقنا",
  },
  categoryCarousel: {
    headingLine1: "منتجات مغربية.",
    headingLine2: "توريد بكل وضوح.",
    description:
      "اختر مجموعة من الزيوت والجمال التقليدي ولوازم الحمام والعطور والمنتجات الغذائية المختارة.",
    browseAllCta: "تصفح جميع المنتجات",
    findOutMore: "اعرف المزيد",
    scrollForMore: "مرر لرؤية المزيد",
  },
  collaboration: {
    eyebrow: "خبرة مغربية",
    title: "خطوات شراء واضحة",
    paragraph1:
      "ابدأ بالمرجع والاستعمال المقصود. قارن الدرجات والعينات قبل اعتماد الطلب.",
    paragraph2:
      "تساعدك نقطة الاتصال في مراكش على إعداد عرض يشمل المجموعة والتعبئة والوجهة والوثائق المناسبة.",
    ctaLabel: "تعرف على مصادر توريدنا",
  },
  globalReach: {
    eyebrow: "حضور عالمي",
    title: "من مراكش إلى العالم",
    intro:
      "حدد الوجهة ومتطلبات المنتجات. تراجع شروط النقل والاستيراد قبل عرض السعر.",
    mapCaption:
      "دليل توضيحي لمسارات التصدير لدينا، وليس سجلاً لمواقع عملاء محددة.",
    originName: "مراكش، المغرب",
    originCaption: "مقرنا التجاري في مراكش، المغرب.",
    regions: [
      { id: "europe", name: "أوروبا", caption: "تصدير تفضيلي معفى من الرسوم (EUR.1)؛ شحن جوي وبحري عبر طنجة المتوسط." },
      { id: "north-america", name: "أمريكا الشمالية", caption: "بريد جوي سريع وشحن جوي عبر DHL وFedEx وUPS، مع وثائق تصدير كاملة." },
      { id: "middle-east", name: "الشرق الأوسط", caption: "شحن جوي وخدمة بريد سريع عبر دول الخليج، مع Aramex وشركاء آخرين." },
      { id: "africa", name: "أفريقيا", caption: "شحن إقليمي عبر القارة، بتنسيق من مكتب التصدير في مراكش." },
      { id: "asia-pacific", name: "آسيا والمحيط الهادئ", caption: "شحن بحري (LCL/FCL) عبر طنجة المتوسط، مع خيارات جوية للعينات والطلبات العاجلة." },
    ],
    secondaryMarkets: [
      { id: "germany", name: "ألمانيا" },
      { id: "unitedKingdom", name: "المملكة المتحدة" },
      { id: "spain", name: "إسبانيا" },
      { id: "canada", name: "كندا" },
      { id: "brazil", name: "البرازيل" },
      { id: "saudiArabia", name: "السعودية" },
      { id: "senegal", name: "السنغال" },
      { id: "china", name: "الصين" },
      { id: "japan", name: "اليابان" },
      { id: "australia", name: "أستراليا" },
    ],
    illustrativeNote: "حضور دولي توضيحي — وليس وجهة شحن مؤكدة.",
    contactTitle: "تواصل معنا",
    contactDesc: "ناقش مع فريقنا متطلبات منتجك وسوق الوجهة واحتياجات التغليف ومشروع الجملة الخاص بك.",
    primaryCta: "تواصل معنا",
    secondaryCta: "اطلب عرض سعر",
  },
  botanicalStory: {
    introLine1: "متجذرون في المغرب.",
    introLine2: "متصلون بالعالم.",
    message: "مكونات مغربية أصيلة.",
    exitLabel: "اكتشف منتجاتنا",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, fr, ar };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}
