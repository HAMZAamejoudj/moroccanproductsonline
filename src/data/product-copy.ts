import type { Locale } from "@/lib/site";
import type { Product } from "./products";
export interface ProductCopy { title:string; summary:string; description:string; applications:string[]; appearance:string; }
const copy: Record<string,Record<Locale,ProductCopy>> = {
  "olive-oil": {
    "en": {
      "title": "Olive Oil",
      "summary": "Olive oil for food or cosmetic purchasing projects; the intended grade must be specified.",
      "description": "Specify edible or cosmetic grade, extraction and filtration, harvest or lot information, acidity and packaging. For food supply, request the applicable food-safety and labeling documents; cosmetic grade is not a substitute for food grade.",
      "applications": [
        "Food sourcing",
        "Cosmetic formulation"
      ],
      "appearance": "Yellow to green oil"
    },
    "fr": {
      "title": "Huile d’olive",
      "summary": "Huile d’olive pour projets alimentaires ou cosmétiques ; préciser le grade recherché.",
      "description": "Précisez le grade alimentaire ou cosmétique, l’extraction, la filtration, le lot, l’acidité et le conditionnement. Pour l’alimentaire, demandez les documents sanitaires et d’étiquetage applicables ; un grade cosmétique ne remplace pas un grade alimentaire.",
      "applications": [
        "Approvisionnement alimentaire",
        "Formulation cosmétique"
      ],
      "appearance": "Huile jaune à verte"
    },
    "ar": {
      "title": "زيت الزيتون",
      "summary": "زيت الزيتون للمشاريع الغذائية أو التجميلية مع تحديد الدرجة المطلوبة.",
      "description": "حدد الدرجة الغذائية أو التجميلية وطريقة الاستخلاص والترشيح والدفعة والحموضة والتعبئة. للغذاء اطلب وثائق السلامة والوسم المناسبة؛ الدرجة التجميلية لا تعوض الغذائية.",
      "applications": [
        "التوريد الغذائي",
        "التركيبات التجميلية"
      ],
      "appearance": "زيت أصفر إلى أخضر"
    }
  },
  "daghmous-honey": {
    "en": {
      "title": "Daghmous Honey",
      "summary": "Traditional honey marketed under the Moroccan name daghmous.",
      "description": "Ask for the declared floral source, harvest region, moisture, authenticity testing and batch information. Confirm jar or bulk format, food labeling and import conditions; the name alone does not prove floral origin. No therapeutic claims are made.",
      "applications": [
        "Food retail",
        "Specialty food distribution"
      ],
      "appearance": "Honey; colour and consistency vary"
    },
    "fr": {
      "title": "Miel de daghmous",
      "summary": "Miel traditionnel commercialisé sous le nom marocain daghmous.",
      "description": "Demandez l’origine florale déclarée, la région de récolte, l’humidité, les analyses d’authenticité et le lot. Confirmez le format, l’étiquetage alimentaire et les conditions d’importation ; le nom ne prouve pas l’origine florale. Aucun effet thérapeutique n’est revendiqué.",
      "applications": [
        "Commerce alimentaire",
        "Distribution spécialisée"
      ],
      "appearance": "Miel ; couleur et consistance variables"
    },
    "ar": {
      "title": "عسل الدغموس",
      "summary": "عسل تقليدي معروف في المغرب باسم الدغموس.",
      "description": "اطلب المصدر الزهري المصرح به ومنطقة الجني والرطوبة وتحاليل الأصالة وبيانات الدفعة. أكد شكل التعبئة والوسم الغذائي وشروط الاستيراد؛ الاسم وحده لا يثبت المصدر الزهري. لا نقدم ادعاءات علاجية.",
      "applications": [
        "البيع الغذائي",
        "التوزيع المتخصص"
      ],
      "appearance": "عسل يختلف لونه وقوامه"
    }
  },
  "moroccan-blue-nila-powder": {
    "en": {
      "title": "Blue Nila Powder",
      "summary": "A traditional blue powder sold for Moroccan beauty ritual concepts.",
      "description": "Nila is a trade name that does not establish a single chemical or botanical identity. Request the exact composition, intended cosmetic use, purity and contaminant results before formulating.",
      "applications": [
        "Hammam concepts",
        "Rinse-off masks",
        "Body care formulation"
      ],
      "appearance": "Blue powder"
    },
    "fr": {
      "title": "Poudre de nila bleu",
      "summary": "Une poudre bleue traditionnelle pour les concepts de soins marocains.",
      "description": "Nila est une appellation commerciale, pas une identité chimique ou botanique unique. Demandez la composition exacte, l’usage cosmétique prévu, la pureté et les analyses de contaminants.",
      "applications": [
        "Concepts hammam",
        "Masques à rincer",
        "Formulation corps"
      ],
      "appearance": "Poudre bleue"
    },
    "ar": {
      "title": "مسحوق النيلة الزرقاء",
      "summary": "مسحوق أزرق تقليدي لمفاهيم العناية المغربية.",
      "description": "النيلة اسم تجاري لا يحدد هوية كيميائية أو نباتية واحدة. اطلب التركيبة الدقيقة والاستعمال التجميلي المقصود وتحاليل النقاوة والملوثات.",
      "applications": [
        "مفاهيم الحمام",
        "أقنعة تشطف",
        "تركيبات الجسم"
      ],
      "appearance": "مسحوق أزرق"
    }
  },
  "organic-cosmetic-argan-oil-bulk": {
    "en": {
      "title": "Cosmetic Argan Oil",
      "summary": "A versatile golden carrier oil for skin, hair and body formulations.",
      "description": "Choose this oil for an emollient base in facial oils, hair treatments and creams. Compare aroma, extraction method and batch quality before selecting a grade.",
      "applications": [
        "Facial oils",
        "Hair care",
        "Body oils",
        "Creams and lotions"
      ],
      "appearance": "Golden liquid"
    },
    "fr": {
      "title": "Huile d’argan cosmétique",
      "summary": "Une huile végétale dorée pour les soins du visage, des cheveux et du corps.",
      "description": "Une base émolliente polyvalente pour les huiles de soin, les soins capillaires et les crèmes. Comparez l’odeur, le procédé d’extraction et la qualité du lot avant de sélectionner le grade.",
      "applications": [
        "Huiles visage",
        "Soins capillaires",
        "Huiles corporelles",
        "Crèmes et lotions"
      ],
      "appearance": "Liquide doré"
    },
    "ar": {
      "title": "زيت الأركان التجميلي",
      "summary": "زيت نباتي ذهبي لتركيبات العناية بالبشرة والشعر والجسم.",
      "description": "قاعدة ملطفة متعددة الاستخدامات لزيوت الوجه والعناية بالشعر والكريمات. قارن الرائحة وطريقة الاستخلاص وجودة الدفعة قبل اختيار الدرجة.",
      "applications": [
        "زيوت الوجه",
        "العناية بالشعر",
        "زيوت الجسم",
        "الكريمات والمستحضرات"
      ],
      "appearance": "سائل ذهبي"
    }
  },
  "moroccan-aker-fassi-powder": {
    "en": {
      "title": "Aker Fassi Powder",
      "summary": "A red traditional beauty powder associated with poppy and pomegranate preparations.",
      "description": "Confirm the exact ingredient composition and permitted colorant use before developing a cosmetic. Test shade, dispersibility and batch consistency rather than assuming a standard formula.",
      "applications": [
        "Color cosmetic concepts",
        "Hammam",
        "Cosmetic formulation"
      ],
      "appearance": "Red powder"
    },
    "fr": {
      "title": "Poudre d’aker fassi",
      "summary": "Une poudre rouge traditionnelle associée aux préparations de coquelicot et de grenade.",
      "description": "Confirmez la composition exacte et l’usage autorisé des colorants avant développement. Testez la teinte, la dispersion et la régularité des lots.",
      "applications": [
        "Concepts maquillage",
        "Hammam",
        "Formulation cosmétique"
      ],
      "appearance": "Poudre rouge"
    },
    "ar": {
      "title": "مسحوق العكر الفاسي",
      "summary": "مسحوق أحمر تقليدي يرتبط بتحضيرات شقائق النعمان والرمان.",
      "description": "تحقق من التركيبة الدقيقة والاستخدام المسموح للملونات قبل التطوير. اختبر الدرجة اللونية والتشتت وتناسق الدفعات.",
      "applications": [
        "مفاهيم المكياج",
        "الحمام",
        "التركيبات التجميلية"
      ],
      "appearance": "مسحوق أحمر"
    }
  },
  "organic-prickly-pear-seed-oil-bulk": {
    "en": {
      "title": "Prickly Pear Seed Oil",
      "summary": "A distinctive seed oil for premium facial and body care ranges.",
      "description": "Specify seed oil rather than fruit macerate when requesting a sample. Evaluate the sensory profile and batch-specific fatty acid documentation for your formulation.",
      "applications": [
        "Face serums",
        "Facial oils",
        "Body care"
      ],
      "appearance": "Yellow to greenish oil"
    },
    "fr": {
      "title": "Huile de pépins de figue de Barbarie",
      "summary": "Une huile de graines pour les gammes de soin haut de gamme.",
      "description": "Précisez huile de pépins et non macérat de fruit lors de la demande d’échantillon. Évaluez le profil sensoriel et les données d’acides gras du lot.",
      "applications": [
        "Sérums visage",
        "Huiles visage",
        "Soins corps"
      ],
      "appearance": "Huile jaune à verdâtre"
    },
    "ar": {
      "title": "زيت بذور التين الشوكي",
      "summary": "زيت بذور مميز لمجموعات العناية الراقية بالوجه والجسم.",
      "description": "حدد زيت البذور وليس منقوع الثمار عند طلب العينة. قيّم الخصائص الحسية ووثائق الأحماض الدهنية للدفعة.",
      "applications": [
        "سيروم الوجه",
        "زيوت الوجه",
        "العناية بالجسم"
      ],
      "appearance": "زيت أصفر إلى أخضر"
    }
  },
  "moroccan-kessa-glove": {
    "en": {
      "title": "Moroccan Kessa Glove",
      "summary": "A textured exfoliating mitt for traditional Moroccan hammam routines.",
      "description": "Evaluate material, seam quality and texture on a sample. Specify hygiene instructions and appropriate gentle use; avoid use on irritated or broken skin.",
      "applications": [
        "Hammam",
        "Body exfoliation",
        "Spa kits"
      ],
      "appearance": "Textured textile mitt"
    },
    "fr": {
      "title": "Gant kessa marocain",
      "summary": "Un gant texturé exfoliant pour les rituels traditionnels du hammam.",
      "description": "Évaluez la matière, les coutures et la texture sur échantillon. Prévoyez des instructions d’hygiène et un usage doux ; évitez la peau irritée ou lésée.",
      "applications": [
        "Hammam",
        "Exfoliation du corps",
        "Coffrets spa"
      ],
      "appearance": "Gant textile texturé"
    },
    "ar": {
      "title": "قفاز الكيس المغربي",
      "summary": "قفاز تقشير محبب لطقوس الحمام المغربي التقليدي.",
      "description": "قيّم المادة والخياطة والملمس على عينة. حدد تعليمات النظافة والاستعمال اللطيف وتجنب البشرة المتهيجة أو المجروحة.",
      "applications": [
        "الحمام",
        "تقشير الجسم",
        "أطقم السبا"
      ],
      "appearance": "قفاز نسيجي محبب"
    }
  },
  "moroccan-rhassoul-clay-bulk": {
    "en": {
      "title": "Ghassoul Powder",
      "summary": "A mineral clay traditionally used in Moroccan hammam masks and cleansing preparations.",
      "description": "Choose the particle size and format for your process. Review mineral identity, microbiological quality and contaminant testing before formulation.",
      "applications": [
        "Face masks",
        "Hair masks",
        "Hammam",
        "Body wraps"
      ],
      "appearance": "Brown mineral powder or pieces"
    },
    "fr": {
      "title": "Poudre de ghassoul",
      "summary": "Une argile minérale traditionnelle des masques et soins lavants du hammam.",
      "description": "Choisissez la granulométrie et le format adaptés à votre procédé. Vérifiez l’identité minérale, la qualité microbiologique et les contaminants avant formulation.",
      "applications": [
        "Masques visage",
        "Masques capillaires",
        "Hammam",
        "Enveloppements"
      ],
      "appearance": "Poudre ou morceaux bruns"
    },
    "ar": {
      "title": "مسحوق الغاسول",
      "summary": "طين معدني تقليدي لأقنعة الحمام المغربي ومستحضرات التنظيف.",
      "description": "اختر حجم الحبيبات والشكل المناسبين لعملية التصنيع. تحقق من الهوية المعدنية والجودة الميكروبيولوجية والملوثات قبل التركيب.",
      "applications": [
        "أقنعة الوجه",
        "أقنعة الشعر",
        "الحمام",
        "لفائف الجسم"
      ],
      "appearance": "مسحوق أو قطع بنية"
    }
  },
  "moroccan-matliya": {
    "en": {
      "title": "Matliya – Traditional Aker Fassi Pot",
      "summary": "Traditional Moroccan cosmetic colour presented in a pot; exact format to confirm.",
      "description": "Unlike loose Aker Fassi powder, Matliya is a distinct presentation for a traditional colour product. Request the actual pot, complete formula, colourant identity, intended application area and safety assessment before ordering. Do not assume suitability for lips or eyes without documentation.",
      "applications": [
        "Traditional beauty assortment",
        "Colour cosmetic sourcing"
      ],
      "appearance": "Pot format to confirm"
    },
    "fr": {
      "title": "Matliya – pot traditionnel Aker Fassi",
      "summary": "Colorant cosmétique traditionnel marocain présenté en pot ; format à confirmer.",
      "description": "Contrairement à la poudre libre, la Matliya constitue une présentation distincte du produit colorant traditionnel. Demandez le pot réel, la formule complète, l’identité des colorants, la zone d’application et l’évaluation de sécurité. Ne présumez pas d’un usage sur les lèvres ou les yeux.",
      "applications": [
        "Assortiment beauté traditionnelle",
        "Approvisionnement en maquillage"
      ],
      "appearance": "Format du pot à confirmer"
    },
    "ar": {
      "title": "المطلية – وعاء العكر الفاسي",
      "summary": "لون تجميلي مغربي تقليدي يقدم في وعاء؛ الشكل للتأكيد.",
      "description": "تختلف المطلية عن مسحوق العكر الفاسي السائب في طريقة تقديم اللون التقليدي. اطلب الوعاء الفعلي والتركيبة وهوية الملونات ومنطقة الاستخدام وتقييم السلامة. لا تفترض ملاءمتها للشفاه أو العينين دون وثائق.",
      "applications": [
        "مجموعة الجمال التقليدي",
        "توريد مستحضرات التلوين"
      ],
      "appearance": "شكل الوعاء للتأكيد"
    }
  },
  "moroccan-beldi-black-soap-bulk": {
    "en": {
      "title": "Moroccan Beldi Black Soap",
      "summary": "Traditional olive-based cleansing paste for professional hammam rituals.",
      "description": "Evaluate the texture, fragrance and final composition with a sample. The product is intended for rinse-off care; agree on the usage instructions for your market.",
      "applications": [
        "Hammam",
        "Body cleansing",
        "Spa rituals"
      ],
      "appearance": "Soft dark paste"
    },
    "fr": {
      "title": "Savon noir beldi marocain",
      "summary": "Une pâte lavante traditionnelle à base d’olive pour les rituels professionnels du hammam.",
      "description": "Évaluez la texture, le parfum et la composition finale sur échantillon. Ce soin se rince ; convenez des instructions d’utilisation pour votre marché.",
      "applications": [
        "Hammam",
        "Nettoyage du corps",
        "Rituels spa"
      ],
      "appearance": "Pâte foncée souple"
    },
    "ar": {
      "title": "الصابون البلدي المغربي",
      "summary": "عجينة تنظيف تقليدية أساسها الزيتون لطقوس الحمام المهني.",
      "description": "قيّم القوام والرائحة والتركيبة النهائية بواسطة عينة. المنتج يشطف بالماء؛ اتفق على تعليمات الاستخدام المناسبة لسوقك.",
      "applications": [
        "الحمام",
        "تنظيف الجسم",
        "طقوس السبا"
      ],
      "appearance": "عجينة داكنة لينة"
    }
  },
  "musk-bars": {
    "en": {
      "title": "Musk Bars",
      "summary": "Solid fragrance bars for personal fragrance collections.",
      "description": "Compare scent, bar weight, base ingredients and packaging on a sample. Confirm whether the fragrance is intended for skin or ambient use, and request allergen labeling and applicable fragrance safety documentation. Musk scent does not establish an animal-derived ingredient.",
      "applications": [
        "Fragrance collections",
        "Retail assortment"
      ],
      "appearance": "Solid scented bar"
    },
    "fr": {
      "title": "Carrés de musc",
      "summary": "Parfums solides en carrés pour collections de parfumerie.",
      "description": "Comparez le parfum, le poids, la base et l’emballage sur échantillon. Confirmez l’usage cutané ou d’ambiance, puis demandez l’étiquetage des allergènes et les documents de sécurité applicables. Le parfum musqué ne prouve pas une origine animale.",
      "applications": [
        "Collections de parfums",
        "Assortiment de détail"
      ],
      "appearance": "Carré parfumé solide"
    },
    "ar": {
      "title": "مربعات المسك",
      "summary": "مربعات عطرية صلبة لمجموعات العطور الشخصية.",
      "description": "قارن الرائحة والوزن والمكونات الأساسية والتعبئة على عينة. أكد هل الاستعمال للبشرة أو لتعطير المكان واطلب وسم مسببات الحساسية ووثائق السلامة. رائحة المسك لا تثبت وجود مكون حيواني.",
      "applications": [
        "مجموعات العطور",
        "تشكيلات التجزئة"
      ],
      "appearance": "قطعة عطرية صلبة"
    }
  },
  "jojoba-oil": {
    "en": {
      "title": "Jojoba Oil",
      "summary": "A liquid plant wax used in cosmetic oils and conditioning formulations.",
      "description": "Review the declared grade, botanical identity and origin. Compare the sensory profile with other carrier oils before selecting it for a formulation or branded collection.",
      "applications": [
        "Face oils",
        "Hair care",
        "Body care"
      ],
      "appearance": "Pale golden liquid wax"
    },
    "fr": {
      "title": "Huile de jojoba",
      "summary": "Une cire végétale liquide utilisée dans les huiles et soins cosmétiques.",
      "description": "Vérifiez le grade déclaré, l’identité botanique et l’origine. Comparez le profil sensoriel aux autres huiles avant sélection pour une formulation ou une gamme.",
      "applications": [
        "Huiles visage",
        "Soins capillaires",
        "Soins corps"
      ],
      "appearance": "Cire liquide dorée pâle"
    },
    "ar": {
      "title": "زيت الجوجوبا",
      "summary": "شمع نباتي سائل يستخدم في الزيوت ومستحضرات العناية التجميلية.",
      "description": "راجع الدرجة والهوية النباتية والمنشأ المصرح بها. قارن الخصائص الحسية بالزيوت الأخرى قبل الاختيار للتركيبة أو المجموعة.",
      "applications": [
        "زيوت الوجه",
        "العناية بالشعر",
        "العناية بالجسم"
      ],
      "appearance": "شمع سائل ذهبي فاتح"
    }
  },
  "moroccan-black-seed-oil": {
    "en": {
      "title": "Nigella Sativa Black Seed Oil",
      "summary": "Nigella seed oil for botanical hair and skin care blends.",
      "description": "Its characteristic aroma can influence a formulation. Evaluate the sample and confirm botanical identity, oxidation parameters and the extraction method before ordering.",
      "applications": [
        "Hair oils",
        "Body oils",
        "Cosmetic formulation"
      ],
      "appearance": "Amber to dark oil"
    },
    "fr": {
      "title": "Huile de nigelle (Nigella sativa)",
      "summary": "Huile de graines de nigelle pour les mélanges de soin des cheveux et de la peau.",
      "description": "Son odeur caractéristique peut influencer la formule. Évaluez l’échantillon et confirmez l’identité botanique, les paramètres d’oxydation et le procédé d’extraction.",
      "applications": [
        "Huiles capillaires",
        "Huiles corps",
        "Formulation cosmétique"
      ],
      "appearance": "Huile ambrée à foncée"
    },
    "ar": {
      "title": "زيت حبة البركة (Nigella sativa)",
      "summary": "زيت بذور الحبة السوداء لخلطات العناية بالشعر والبشرة.",
      "description": "قد تؤثر رائحته المميزة على التركيبة. قيّم العينة وتحقق من الهوية النباتية ومؤشرات الأكسدة وطريقة الاستخلاص.",
      "applications": [
        "زيوت الشعر",
        "زيوت الجسم",
        "التركيبات التجميلية"
      ],
      "appearance": "زيت عنبري إلى داكن"
    }
  },
  "traditional-moroccan-kohl": {
    "en": {
      "title": "Traditional Moroccan Kohl",
      "summary": "Traditional eye cosmetic reference, subject to ingredient and market safety verification.",
      "description": "Traditional kohl may contain hazardous lead. Do not order for eye use or resale until the complete formula, contaminant tests and applicable market restrictions have been independently checked. Traditional kohl is not permitted for sale in the United States. No safety or suitability claim is made.",
      "applications": [
        "Regulatory review before purchase"
      ],
      "appearance": "Format and composition to confirm"
    },
    "fr": {
      "title": "Khôl traditionnel marocain",
      "summary": "Référence de maquillage traditionnel des yeux, sous réserve de vérification de la composition et de la sécurité.",
      "description": "Le khôl traditionnel peut contenir du plomb dangereux. Ne commandez pas pour application oculaire ou revente avant vérification indépendante de la formule, des contaminants et des restrictions du marché. Le khôl traditionnel n’est pas autorisé à la vente aux États-Unis. Aucune garantie de sécurité.",
      "applications": [
        "Examen réglementaire avant achat"
      ],
      "appearance": "Format et composition à confirmer"
    },
    "ar": {
      "title": "الكحل المغربي التقليدي",
      "summary": "منتج كحل تقليدي مرجعي يخضع للتحقق من المكونات والسلامة والسوق.",
      "description": "قد يحتوي الكحل التقليدي على رصاص خطر. لا تطلبه للاستخدام حول العين أو لإعادة البيع قبل التحقق المستقل من التركيبة وتحاليل الملوثات وقيود السوق. لا يسمح ببيع الكحل التقليدي في الولايات المتحدة. لا نقدم ضمانا للسلامة.",
      "applications": [
        "مراجعة تنظيمية قبل الشراء"
      ],
      "appearance": "الشكل والتركيبة للتأكيد"
    }
  },
  "frankincense-essential-oil": {
    "en": {
      "title": "Frankincense Oil",
      "summary": "Aromatic oil sold under the frankincense or loban name; grade to confirm.",
      "description": "Confirm whether the offered material is a distilled essential oil, an infusion or another extract. Request the Boswellia species, carrier if applicable, origin, composition and safety data. Do not assume it can be ingested or applied undiluted.",
      "applications": [
        "Fragrance formulation",
        "Cosmetic formulation subject to safety review"
      ],
      "appearance": "Aromatic oil; grade to confirm"
    },
    "fr": {
      "title": "Huile d’encens (loban)",
      "summary": "Huile aromatique commercialisée sous le nom d’encens ou loban ; grade à confirmer.",
      "description": "Confirmez s’il s’agit d’une huile essentielle distillée, d’un macérat ou d’un autre extrait. Demandez l’espèce de Boswellia, le support éventuel, l’origine, la composition et les données de sécurité. Ne présumez pas d’un usage oral ou pur sur la peau.",
      "applications": [
        "Formulation parfumée",
        "Formulation cosmétique après évaluation"
      ],
      "appearance": "Huile aromatique ; grade à confirmer"
    },
    "ar": {
      "title": "زيت اللبان",
      "summary": "زيت عطري يعرف باللبان؛ الدرجة للتأكيد.",
      "description": "أكد هل المنتج زيت عطري مقطر أو منقوع أو مستخلص آخر. اطلب نوع اللبان النباتي والزيت الحامل إن وجد والمنشأ والتركيبة وبيانات السلامة. لا تفترض ملاءمته للتناول أو الاستعمال دون تخفيف.",
      "applications": [
        "تركيبات العطور",
        "التركيبات التجميلية بعد تقييم السلامة"
      ],
      "appearance": "زيت عطري؛ الدرجة للتأكيد"
    }
  },
  "hair-spray": {
    "en": {
      "title": "Hair Spray",
      "summary": "Hair spray for professional hair-care and styling collections; function to confirm.",
      "description": "Confirm whether the actual formula is a styling spray, conditioning mist or another hair-care product. Request ingredients, packaging type, stability, instructions, safety data and aerosol or transport classification if applicable. Evaluate the spray pattern and performance on a sample.",
      "applications": [
        "Hair care",
        "Retail collections"
      ],
      "appearance": "Spray format to confirm"
    },
    "fr": {
      "title": "Spray capillaire",
      "summary": "Spray pour collections capillaires professionnelles ; fonction à confirmer.",
      "description": "Confirmez s’il s’agit d’un spray coiffant, d’une brume de soin ou d’un autre produit capillaire. Demandez la formule, le contenant, la stabilité, le mode d’emploi, la sécurité et la classification aérosol ou transport si applicable. Évaluez la pulvérisation sur échantillon.",
      "applications": [
        "Soins capillaires",
        "Collections de détail"
      ],
      "appearance": "Format spray à confirmer"
    },
    "ar": {
      "title": "بخاخ الشعر",
      "summary": "بخاخ لمجموعات العناية بالشعر والتصفيف؛ الوظيفة للتأكيد.",
      "description": "أكد هل التركيبة بخاخ للتصفيف أو رذاذ للعناية أو منتج آخر للشعر. اطلب المكونات والتعبئة والثبات والتعليمات والسلامة وتصنيف الرذاذ أو النقل عند الاقتضاء. قيّم أداء الرش على عينة.",
      "applications": [
        "العناية بالشعر",
        "مجموعات التجزئة"
      ],
      "appearance": "شكل البخاخ للتأكيد"
    }
  },
  "moroccan-mehka": {
    "en": {
      "title": "Moroccan Mehka – Foot Exfoliation Tool",
      "summary": "Traditional foot exfoliation accessory for hammam and personal-care assortments.",
      "description": "Confirm the material, dimensions, abrasive texture and any handle or textile covering before ordering. Review hygiene, cleaning and replacement instructions. Avoid use on broken or irritated skin; the item is an accessory, not a cosmetic formula.",
      "applications": [
        "Foot care",
        "Hammam",
        "Spa accessories"
      ],
      "appearance": "Material and shape to confirm"
    },
    "fr": {
      "title": "Mehka marocaine – accessoire de soin des pieds",
      "summary": "Accessoire traditionnel d’exfoliation des pieds pour assortiments hammam.",
      "description": "Confirmez la matière, les dimensions, la texture abrasive et la présence d’un manche ou d’un revêtement textile. Vérifiez les consignes d’hygiène, de nettoyage et de remplacement. Évitez la peau lésée ou irritée ; il s’agit d’un accessoire, pas d’une formule cosmétique.",
      "applications": [
        "Soins des pieds",
        "Hammam",
        "Accessoires spa"
      ],
      "appearance": "Matière et forme à confirmer"
    },
    "ar": {
      "title": "المحكة المغربية للقدمين",
      "summary": "أداة تقشير تقليدية للقدمين ضمن مجموعات الحمام والعناية.",
      "description": "أكد المادة والأبعاد ودرجة الخشونة ووجود مقبض أو غطاء نسيجي. راجع تعليمات النظافة والتنظيف والاستبدال. تجنب الجلد المتضرر أو المتهيج؛ المنتج أداة وليس تركيبة تجميلية.",
      "applications": [
        "العناية بالقدمين",
        "الحمام",
        "لوازم السبا"
      ],
      "appearance": "المادة والشكل للتأكيد"
    }
  },
  "almond-oil": {
    "en": {
      "title": "Almond Oil",
      "summary": "Sweet almond oil for cosmetic formulation and professional hair, skin and body care.",
      "description": "Confirm cold-pressed/unrefined status, botanical grade, origin and packaging before ordering. This entry refers to almond oil, a distinct product from whole almonds.",
      "applications": [
        "Hair care",
        "Skin care",
        "Body oils"
      ],
      "appearance": "Pale golden oil"
    },
    "fr": {
      "title": "Huile d’amande douce",
      "summary": "Huile d’amande douce pour la formulation cosmétique et le soin professionnel des cheveux, de la peau et du corps.",
      "description": "Confirmez le statut pressé à froid/non raffiné, le grade botanique, l’origine et le conditionnement avant commande. Cette fiche concerne l’huile d’amande, un produit distinct des amandes entières.",
      "applications": [
        "Soin des cheveux",
        "Soin de la peau",
        "Huiles corporelles"
      ],
      "appearance": "Huile dorée pâle"
    },
    "ar": {
      "title": "زيت اللوز الحلو",
      "summary": "زيت اللوز الحلو لتركيبات التجميل والعناية المهنية بالشعر والبشرة والجسم.",
      "description": "تأكد من حالة العصر على البارد/غير المكرر والدرجة النباتية والمنشأ والتعبئة قبل الطلب. تخص هذه البطاقة زيت اللوز، وهو منتج مختلف عن حبات اللوز الكاملة.",
      "applications": [
        "العناية بالشعر",
        "العناية بالبشرة",
        "زيوت الجسم"
      ],
      "appearance": "زيت ذهبي فاتح"
    }
  }
};
export function productCopy(product:Product,locale:Locale):ProductCopy {return copy[product.slug]?.[locale] ?? {title:product.shortTitle,summary:product.summary,description:product.geoAnswer,applications:product.applications,appearance:product.appearance};}
export function isInquiryProduct(product:Product) {return product.inquiryOnly === true;}
