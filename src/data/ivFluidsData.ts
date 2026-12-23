import {
  BadgeDefinition,
  BloodProductRow,
  ClinicalCase,
  ColloidRow,
  CrystalloidRow,
  FluidDistributionItem,
  QuizQuestion,
} from '../types/clinical';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_clinical_infusion_1795863238559.jpg';

export const UI_TEXT = {
  brandTitle: {
    en: 'IV Fluid Case Lab',
    ar: 'مختبر السوائل الوريدية',
  },
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    cases: { en: 'Cases', ar: 'الحالات' },
    reference: { en: 'Reference', ar: 'المرجع' },
    visualizer: { en: 'Distribution', ar: 'التوزع' },
    calculator: { en: 'Calculator', ar: 'الحاسبة' },
    quiz: { en: 'Final Quiz', ar: 'الاختبار' },
    startCases: { en: 'Start Cases', ar: 'ابدأ الحالات' },
  },
  hero: {
    kicker: {
      en: 'Emergency Medicine & Critical Care Training',
      ar: 'تدريب طب الطوارئ والعناية المركزة',
    },
    title: {
      en: 'IV Fluids: Emergency & Critical Care Case Lab',
      ar: 'السوائل الوريدية: مختبر حالات الطوارئ والعناية المركزة',
    },
    subtitle: {
      en: 'Master bedside fluid selection, dosing, compartment physiology, and life-saving precautions across 17 applied ER and ICU scenarios.',
      ar: 'أتقن اختيار السوائل الوريدية في الطوارئ والعناية المركزة، والجرعات، وتوزع السوائل في الأحياز، والاحتياطات الحرجة عبر 17 حالة سريرية تطبيقية.',
    },
    primaryCta: { en: 'Start Cases', ar: 'ابدأ الحالات السريرية' },
    secondaryCta: { en: 'Quick Reference', ar: 'المرجع السريع' },
    imageAlt: {
      en: 'ICU intravenous fluid infusion bags connected to a volumetric pump beside a hemodynamic monitor',
      ar: 'أكياس سوائل وريدية في العناية المركزة متصلة بمضخة تسريب بجانب شاشة مراقبة العلامات الحيوية',
    },
  },
  progress: {
    casesCompleted: { en: 'Cases Completed', ar: 'الحالات المكتملة' },
    accuracyScore: { en: 'Case Accuracy', ar: 'دقة الإجابات' },
    quizBest: { en: 'Final Quiz Best', ar: 'أعلى درجة للاختبار' },
    badgesEarned: { en: 'Badges Earned', ar: 'الأوسمة المكتسبة' },
    notAttempted: { en: 'Not attempted', ar: 'لم يُختبر بعد' },
    resetProgress: { en: 'Reset Progress', ar: 'إعادة ضبط التقدم' },
    resetConfirm: { en: 'Confirm Reset', ar: 'تأكيد المسح' },
    cancel: { en: 'Cancel', ar: 'إلغاء' },
  },
  categories: {
    all: { en: 'All Fluids', ar: 'جميع السوائل' },
    crystalloids: { en: 'Crystalloids', ar: 'البلورانيات' },
    colloids: { en: 'Colloids', ar: 'الغروانيات' },
    blood: { en: 'Blood Products', ar: 'مشتقات الدم' },
    maintenance: { en: 'Maintenance & Special', ar: 'المحاليل الصائنة وحالات خاصة' },
  },
  settings: {
    all: { en: 'All Settings', ar: 'كل الأقسام' },
    ER: { en: 'ER', ar: 'الطوارئ' },
    ICU: { en: 'ICU', ar: 'العناية المركزة' },
  },
  difficulties: {
    all: { en: 'All Levels', ar: 'كل المستويات' },
    Easy: { en: 'Easy', ar: 'سهل' },
    Medium: { en: 'Medium', ar: 'متوسط' },
    Hard: { en: 'Hard', ar: 'صعب' },
  },
  statusLabels: {
    normal: { en: 'NOMINAL', ar: 'طبيعي' },
    warning: { en: 'CAUTION', ar: 'تنبيه' },
    critical: { en: 'CRITICAL', ar: 'حرج' },
    low: { en: 'LOW', ar: 'منخفض' },
    high: { en: 'HIGH', ar: 'مرتفع' },
    completed: { en: 'Completed', ar: 'مكتمل' },
    pending: { en: 'Pending', ar: 'قيد الانتظار' },
  },
  caseView: {
    sceneHeader: { en: 'Clinical Scene & Bedside Snapshot', ar: 'المشهد السريري والمراقبة السريرية' },
    monitorTitle: { en: 'Bedside Monitor', ar: 'شاشة المراقبة الحيوية' },
    labsTitle: { en: 'Key Laboratory Panel', ar: 'التحاليل المخبرية الأساسية' },
    q1Badge: { en: 'Decision 1 of 2 · Initial Fluid Choice', ar: 'القرار 1 من 2 · اختيار السائل الأولي' },
    q2Badge: { en: 'Decision 2 of 2 · Monitoring & Precautions', ar: 'القرار 2 من 2 · المراقبة والاحتياطات' },
    correctLabel: { en: 'Correct Clinical Decision', ar: 'قرار سريري صحيح' },
    incorrectLabel: { en: 'Suboptimal or Unsafe Choice', ar: 'خيار غير أمثل أو محفوف بالمخاطر' },
    optionRationale: { en: 'Option Breakdown', ar: 'تحليل الخيارات' },
    continueToQ2: { en: 'Continue to Question 2', ar: 'المتابعة للسؤال الثاني' },
    viewSummary: { en: 'View Clinical Summary', ar: 'عرض الملخص السريري' },
    summaryTitle: { en: 'Bedside Clinical Summary', ar: 'الملخص السريري السريع' },
    firstActions: { en: 'First Actions', ar: 'الإجراءات الأولى' },
    whyThisFluid: { en: 'Why This Fluid', ar: 'لماذا هذا السائل' },
    whyNotOthers: { en: 'Why Not the Others', ar: 'لماذا نستبعد الخيارات الأخرى' },
    pitfalls: { en: 'Critical Pitfalls', ar: 'أخطاء يجب تجنبها' },
    nextCase: { en: 'Next Case', ar: 'الحالة التالية' },
    backToLibrary: { en: 'Back to Library', ar: 'العودة لمكتبة الحالات' },
    retryCase: { en: 'Retry Case', ar: 'إعادة الحالة' },
    openCalculatorPreset: {
      en: 'Open Maintenance Calculator (70 kg, 39.2°C)',
      ar: 'فتح حاسبة السوائل الصائنة (70 كغ، 39.2°م)',
    },
  },
  footer: {
    disclaimer: {
      en: 'For educational purposes only. Not a substitute for clinical judgment or local protocols.',
      ar: 'لأغراض تعليمية فقط. لا يُغني عن التقدير السريري أو البروتوكولات المحلية المعتمدة.',
    },
  },
};

export const CRYSTALLOID_VS_COLLOID = {
  crystalloids: {
    title: { en: 'Crystalloids', ar: 'المحاليل البلورانية (Crystalloids)' },
    points: {
      en: [
        'Water combined with electrolytes and/or glucose (small molecules).',
        'Small solutes freely cross capillary membranes into the interstitial space.',
        'Used for resuscitation, extracellular replacement, and daily maintenance.',
        'Distribute across the Extracellular Fluid (ECF) compartment (or TBW for D5W).',
        'Generate minimal or zero oncotic pressure; roughly 25% of isotonic crystalloid remains intravascular.',
      ],
      ar: [
        'ماء مع شوارد (كهارل) أو غلوكوز (جزيئات صغيرة الوزن الجزيئي).',
        'تعبر الأغشية الشعرية بسهولة إلى الحيز الخلالي.',
        'تُستخدم لتعويض السوائل، الإنعاش الأولي، والحاجة اليومية الصائنة.',
        'تتوزع عبر السائل خارج الخلوي (ECF) باستثناء D5W الذي يتوزع في إجمالي ماء الجسم.',
        'ذات ضغط غرواني (أونكوتي) ضئيل أو معدوم؛ يبقى حوالي 25% من المحلول متساوي التوتر داخل الأوعية.',
      ],
    },
  },
  colloids: {
    title: { en: 'Colloids', ar: 'المحاليل الغروانية (Colloids)' },
    points: {
      en: [
        'Large molecules (proteins or synthetic starches/polysaccharides) suspended in solution.',
        'Do not readily cross intact capillary endothelial membranes.',
        'Generate colloid oncotic pressure that retains water inside the vascular space.',
        'Expand plasma volume more efficiently per liter than crystalloids (1:1 for iso-oncotic; ~4–5x for 25% albumin).',
        'Higher cost and specific adverse effects (nephrotoxicity with HES, anaphylaxis/coagulopathy with Dextran).',
      ],
      ar: [
        'جزيئات كبيرة (بروتينات أو نشويات/سكريات متعددة صناعية) معلّقة في محلول.',
        'لا تعبر الأغشية الشعرية السليمة بسهولة.',
        'تولّد ضغطاً غروانياً (أونكوتياً) يحبس الماء داخل الحيز الوعائي.',
        'توسّع حجم البلازما بكفاءة أعلى للتر الواحد مقارنة بالبلورانيات.',
        'أعلى تكلفة ولها تأثيرات جانبية نوعية (سمية كلوية مع HES، تحسس واضطراب تخثر مع الديكستران).',
      ],
    },
  },
};

export const CRYSTALLOID_TABLE: CrystalloidRow[] = [
  {
    id: 'd5w',
    name: { en: 'D5W (5% Dextrose in Water)', ar: 'D5W (دكستروز 5% في الماء)' },
    tonicity: { en: 'Isotonic in bag · Physiologically hypotonic', ar: 'متساوي التوتر بالكيس · منخفض التوتر حيوياً' },
    glucoseG: '50 g/L',
    kcal: '170 kcal/L',
    na: '0',
    cl: '0',
    k: '0',
    ca: '0',
    lactate: '0',
    osmolarity: '~252–278 mOsm/L',
    distribution: { en: 'Total Body Water (TBW: ~66% ICF)', ar: 'إجمالي ماء الجسم (~66% داخل خلوي)' },
    clinicalNotes: {
      en: 'Free water deficit in hypernatremia, calorie source, hypoglycemia/starvation ketosis prevention, TPN base. Never use alone for hypovolemic shock.',
      ar: 'تعويض نقص الماء الحر في فرط صوديوم الدم، مصدر طاقة، منع الحماض الكيتوني الجوعي. لا يُستخدم وحده لصدمة نقص الحجم.',
    },
  },
  {
    id: 'ns',
    name: { en: 'Normal Saline (0.9% NaCl)', ar: 'المحلول الملحي النظامي (0.9% NaCl)' },
    tonicity: { en: 'Isotonic', ar: 'متساوي التوتر' },
    glucoseG: '0',
    kcal: '0',
    na: '154',
    cl: '154',
    k: '0',
    ca: '0',
    lactate: '0',
    osmolarity: '~308 mOsm/L',
    distribution: { en: 'ECF (~75% Interstitial / ~25% Intravascular)', ar: 'خارج خلوي (~75% خلالي / ~25% وعائي)' },
    clinicalNotes: {
      en: 'Hypovolemia, hypovolemic hyponatremia, DKA initial bolus. High Cl⁻ (154 mEq/L) risks hyperchloremic metabolic acidosis and AKI in large volumes.',
      ar: 'نقص الحجم، نقص صوديوم الدم ناقص الحجم. الكميات الكبيرة تسبب حماضاً استقلابياً مفرط الكلور وأذية كلوية حادة.',
    },
  },
  {
    id: 'half-ns',
    name: { en: '0.45% NaCl (Half Normal Saline)', ar: '0.45% NaCl (نصف ملحي)' },
    tonicity: { en: 'Hypotonic', ar: 'منخفض التوتر' },
    glucoseG: '0',
    kcal: '0',
    na: '77',
    cl: '77',
    k: '0',
    ca: '0',
    lactate: '0',
    osmolarity: '~154 mOsm/L',
    distribution: { en: 'ECF + ICF (shifts water into cells)', ar: 'خارج وداخل خلوي (يدخل الماء للخلايا)' },
    clinicalNotes: {
      en: 'Hypernatremia when water deficit exceeds solute deficit (stable patients). Avoid in hypotonic hyponatremia or initial shock resuscitation.',
      ar: 'فرط صوديوم الدم عندما يفوق عجز الماء عجز الشوارد (مرضى مستقرون). يُتجنب في نقص الصوديوم منخفض التوتر والإنعاش الأولي.',
    },
  },
  {
    id: 'hyper-ns',
    name: { en: '3% NaCl (Hypertonic Saline)', ar: '3% NaCl (محلول ملحي مفرط التوتر)' },
    tonicity: { en: 'Hypertonic', ar: 'مفرط التوتر' },
    glucoseG: '0',
    kcal: '0',
    na: '513',
    cl: '513',
    k: '0',
    ca: '0',
    lactate: '0',
    osmolarity: '~1026 mOsm/L',
    distribution: { en: 'Draws water from ICF → ECF', ar: 'يسحب الماء من داخل الخلايا للخارج' },
    clinicalNotes: {
      en: 'Severe symptomatic hyponatremia (seizures/coma) and selected raised ICP emergencies. Strict protocol + serial Na⁺ to prevent osmotic demyelination.',
      ar: 'نقص صوديوم الدم الشديد العرضي (اختلاجات/سبات) وارتفاع التوتر القحفي. يتطلب مراقبة لصيقة للصوديوم لمنع أذية الميالين التناضحية.',
    },
  },
  {
    id: 'rl',
    name: { en: "Ringer's Lactate (Lactated Ringer's)", ar: 'رينغر لاكتات (Ringer’s Lactate)' },
    tonicity: { en: 'Balanced Isotonic', ar: 'متساوي التوتر متوازن' },
    glucoseG: '0',
    kcal: '0',
    na: '130',
    cl: '109',
    k: '4',
    ca: '3',
    lactate: '28',
    osmolarity: '272 mOsm/L',
    distribution: { en: 'ECF (~75% Interstitial / ~25% Intravascular)', ar: 'خارج خلوي (~75% خلالي / ~25% وعائي)' },
    clinicalNotes: {
      en: 'Preferred balanced crystalloid for burns, trauma, sepsis, and surgery. Lactate converts to HCO₃⁻ in liver. Caution in severe hyperkalemia/renal or liver failure.',
      ar: 'مفضل في الحروق والرضوض والجراحة. يتحول اللاكتات إلى بيكربونات بالكبد. حذر في القصور الكلوي الشديد أو الكبدي.',
    },
  },
];

export const COLLOID_TABLE: ColloidRow[] = [
  {
    id: 'alb5',
    name: { en: 'Albumin 5%', ar: 'ألبومين 5%' },
    oncoticProfile: { en: 'Iso-oncotic (1:1 plasma expansion)', ar: 'متساوي الضغط الغرواني (توسيع 1:1)' },
    composition: { en: '50 g/L human albumin in isotonic saline (~130–160 mEq/L Na⁺)', ar: '50 غ/ل ألبومين بشري في محلول متساوي التوتر' },
    indications: {
      en: 'Intravascular volume depletion refractory to adequate crystalloids; plasmapheresis.',
      ar: 'نقص الحجم داخل الوعائي غير المستجيب للبلورانيات الكافية؛ فصادة البلازما.',
    },
    cautions: {
      en: 'Expensive; risk of volume overload in heart failure; no routine survival benefit over crystalloids in unselected shock.',
      ar: 'مكلف؛ خطر فرط الحمل الحجمي في قصور القلب؛ لا ميزة بقاء روتينية مقارنة بالبلورانيات.',
    },
  },
  {
    id: 'alb25',
    name: { en: 'Albumin 25%', ar: 'ألبومين 25%' },
    oncoticProfile: { en: 'Hyperoncotic (draws interstitial fluid intravascularly)', ar: 'مفرط الضغط الغرواني (يسحب السوائل من الخلال)' },
    composition: { en: '250 g/L human albumin in low-volume vehicle (50–100 mL bottles)', ar: '250 غ/ل ألبومين بشري بحجم صغير (50-100 مل)' },
    indications: {
      en: 'Large-volume paracentesis (>5 L) in cirrhosis, spontaneous bacterial peritonitis (SBP), hepatorenal syndrome (with vasoconstrictors).',
      ar: 'بزل الحبن الكبير (>5 لتر) في التشمع، التهاب الصفاق الجرثومي العفوي، المتلازمة الكبدية الكلوية.',
    },
    cautions: {
      en: 'Not for routine nutritional hypoalbuminemia; can precipitate pulmonary edema if cardiac reserve is poor.',
      ar: 'لا يُعطى روتينياً لنقص الألبومين الغذائي؛ قد يسبب وذمة رئة لدى مرضى قصور القلب.',
    },
  },
  {
    id: 'hes',
    name: { en: 'HES (Hetastarch / Tetrastarch 6%)', ar: 'هيدروكسي إيثيل النشا (HES 6%)' },
    oncoticProfile: { en: 'Synthetic iso-oncotic colloid', ar: 'غرواني صناعي متساوي الضغط الغرواني' },
    composition: { en: 'Hydroxyethyl starch 60 g/L in saline or balanced electrolyte base', ar: 'نشا هيدروكسي إيثيل 60 غ/ل في محلول ملحي أو متوازن' },
    indications: {
      en: 'Historically used for intravascular expansion; now heavily restricted in critical care.',
      ar: 'استُخدم سابقاً لتوسيع البلازما؛ مقيّد بشدة حالياً في العناية المركزة.',
    },
    cautions: {
      en: 'Nephrotoxicity / AKI & RRT requirement (especially in sepsis), platelet dysfunction, coagulopathy/bleeding, hyperamylasemia, pruritus.',
      ar: 'سمية كلوية وأذية كلوية حادة (خاصة في الإنتان)، اضطراب الصفيحات والتخثر، النزف، وارتفاع أميلاز الدم.',
    },
  },
  {
    id: 'dextran',
    name: { en: 'Dextran 40 / Dextran 70', ar: 'ديكستران 40 / 70' },
    oncoticProfile: { en: 'Synthetic hyperoncotic / iso-oncotic polysaccharide', ar: 'متعدد سكاريد صناعي' },
    composition: { en: 'Glucose polymers (MW 40 kDa or 70 kDa) in NS or D5W', ar: 'بوليمرات غلوكوز (وزن جزيئي 40 أو 70 كيلو دالتون)' },
    indications: {
      en: 'Limited specialized microcirculatory or plasma expansion contexts.',
      ar: 'استخدامات محدودة خاصة بالدوران الدقيق أو توسيع البلازما.',
    },
    cautions: {
      en: 'Severe anaphylactic/allergic reactions (rash, bronchospasm, shock), antiplatelet/coagulation impairment, osmotic AKI, crossmatch interference.',
      ar: 'تفاعلات تأقية وتحسسية شديدة (طفح، وزيز، هبوط ضغط)، اضطراب التخثر، أذية كلوية، وتداخل مع تصالب الدم.',
    },
  },
];

export const BLOOD_PRODUCT_TABLE: BloodProductRow[] = [
  {
    id: 'whole-blood',
    name: { en: 'Whole Blood', ar: 'الدم الكامل (Whole Blood)' },
    volumePerUnit: '~450–500 mL',
    primaryContents: {
      en: 'RBCs, plasma, clotting factors (labile factors decline with storage), minimal functional platelets.',
      ar: 'كريات حمراء وبلازما وعوامل تخثر (تقل العوامل غير المستقرة بالتخزين).',
    },
    indications: {
      en: 'Massive hemorrhagic shock / trauma resuscitation protocols where balanced component therapy or low-titer O whole blood is used.',
      ar: 'صدمة النزف الهائل وبروتوكولات الإنعاش الرضي بالدم الكامل.',
    },
    keyPrecautions: {
      en: 'ABO compatibility required; risk of volume overload (TACO), TRALI, hemolytic reactions, citrate toxicity.',
      ar: 'توافق الزمر إلزامي؛ خطر فرط الحمل الحجمي وتفاعلات نقل الدم.',
    },
  },
  {
    id: 'prbc',
    name: { en: 'Packed RBCs (pRBC)', ar: 'كريات الدم الحمراء المكدسة (pRBC)' },
    volumePerUnit: '~250–300 mL',
    primaryContents: {
      en: 'Concentrated erythrocytes (Hct ~55–65%); raises Hb by ~1 g/dL per unit in adults.',
      ar: 'كريات حمراء مركزة؛ ترفع الهيموغلوبين ~1 غ/دل لكل وحدة عند البالغين.',
    },
    indications: {
      en: 'Symptomatic anemia or acute hemorrhage with impaired oxygen-carrying capacity (e.g., Hb <7 g/dL, or higher in active ischemia/hemorrhage).',
      ar: 'فقر الدم العرضي أو النزف الحاد مع ضعف نقل الأكسجين.',
    },
    keyPrecautions: {
      en: 'Type & crossmatch (or O-negative/O-positive in life-threatening trauma); monitor for acute hemolytic reaction, TRALI, TACO, hypocalcemia in massive transfusion.',
      ar: 'تحديد الزمرة والتصالب؛ مراقبة تفاعلات الانحلال، TRALI، TACO، ونقص الكالسيوم عند النقل الكتلي.',
    },
  },
  {
    id: 'ffp',
    name: { en: 'Fresh Frozen Plasma (FFP)', ar: 'البلازما الطازجة المجمدة (FFP)' },
    volumePerUnit: '~200–250 mL',
    primaryContents: {
      en: 'All soluble coagulation factors (including V, VIII, II, VII, IX, X) and fibrinogen (~400–500 mg/unit).',
      ar: 'جميع عوامل التخثر الذائبة وفيبرينوجين.',
    },
    indications: {
      en: 'Active bleeding with coagulopathy (warfarin overdose/prolonged INR when PCC unavailable, DIC, massive transfusion).',
      ar: 'النزف الفعال مع اعتلال التخثر (تسمم الوارفارين، تطاول INR، التخثر المنتشر، النقل الكتلي).',
    },
    keyPrecautions: {
      en: 'ABO compatible; dose 10–15 mL/kg; high risk of TACO and TRALI. Do not transfuse solely for mild INR elevation without bleeding.',
      ar: 'توافق ABO؛ الجرعة 10-15 مل/كغ؛ خطر TACO وTRALI. لا تُنقل لمجرد ارتفاع طفيف في INR دون نزف.',
    },
  },
  {
    id: 'platelets',
    name: { en: 'Platelets', ar: 'الصفيحات الدموية (Platelets)' },
    volumePerUnit: '~200–300 mL (1 apheresis unit)',
    primaryContents: {
      en: 'Concentrated platelets (~3×10¹¹/unit); raises count by ~30,000–50,000/µL.',
      ar: 'صفيحات مركزة؛ ترفع التعداد بنحو 30,000–50,000/ميكرولتر.',
    },
    indications: {
      en: 'Active bleeding with thrombocytopenia (<50,000/µL, or <100,000/µL in CNS/ocular bleeding), or prophylaxis <10,000/µL.',
      ar: 'نزف فعال مع نقص الصفيحات (<50,000) أو وقاية عندما تكون <10,000.',
    },
    keyPrecautions: {
      en: 'Stored at 20–24°C (highest bacterial contamination risk); check 1-hour post-transfusion count; generally contraindicated in TTP/HIT unless life-threatening bleed.',
      ar: 'تُحفظ بدرجة حرارة الغرفة (أعلى خطر للتلوث الجرثومي)؛ تقييم الصفيحات بعد ساعة؛ تُتجنب في TTP/HIT إلا عند نزف مهدد للحياة.',
    },
  },
  {
    id: 'cryo',
    name: { en: 'Cryoprecipitate', ar: 'الرسابة القرية (Cryoprecipitate)' },
    volumePerUnit: '~10–20 mL/unit (pool 10 units = ~150 mL)',
    primaryContents: {
      en: 'Concentrated Fibrinogen (~150–250 mg/unit), Factor VIII, Factor XIII, vWF, fibronectin.',
      ar: 'فيبرينوجين مركز، العامل الثامن، العامل الثالث عشر، وعامل فون ويلبراند.',
    },
    indications: {
      en: 'Hypofibrinogenemia (<100–150 mg/dL, or <200 mg/dL in obstetric hemorrhage), DIC, massive transfusion coagulopathy.',
      ar: 'نقص فيبرينوجين الدم (خاصة النزف التوليدي الشديد)، التخثر المنتشر داخل الأوعية.',
    },
    keyPrecautions: {
      en: 'Delivers high fibrinogen with minimal fluid volume compared to FFP; ABO compatibility preferred; monitor serial fibrinogen levels.',
      ar: 'توفر فيبرينوجين عالٍ بحجم سائل قليل مقارنة بالبلازما؛ مراقبة مستوى الفيبرينوجين.',
    },
  },
];

export const DISTRIBUTION_FLUIDS: FluidDistributionItem[] = [
  {
    id: 'd5w',
    name: { en: 'D5W (5% Dextrose)', ar: 'D5W (دكستروز 5%)' },
    category: { en: 'Free Water / Crystalloid', ar: 'ماء حر / بلوراني' },
    osmolarity: { en: '252 mOsm/L (0 mEq/L Na⁺)', ar: '252 ملي أسمول/ل (صوديوم 0)' },
    icfMl: 664,
    interstitialMl: 252,
    intravascularMl: 84,
    mechanism: {
      en: 'Dextrose is rapidly metabolized by cells into CO₂ and H₂O, leaving pure electrolyte-free water that equilibrates evenly across Total Body Water (2/3 ICF, 1/3 ECF).',
      ar: 'يُستقلب الدكستروز سريعاً داخل الخلايا، مخلفاً ماءً حراً خالياً من الشوارد يتوزع بالتساوي عبر إجمالي ماء الجسم (ثلثان داخل الخلايا وثلث خارجها).',
    },
    clinicalTakeaway: {
      en: 'Only ~84 mL of 1 L stays in the blood vessels—useless for shock resuscitation, ideal for intracellular dehydration / hypernatremia.',
      ar: 'يبقى ~84 مل فقط من كل 1 لتر داخل الأوعية الدموية—غير صالح لإنعاش الصدمة، مثالي لتعويض نقص الماء الحر وفرط الصوديوم.',
    },
  },
  {
    id: 'ns',
    name: { en: 'Normal Saline 0.9%', ar: 'محلول ملحي نظامي 0.9%' },
    category: { en: 'Isotonic Crystalloid', ar: 'بلوراني متساوي التوتر' },
    osmolarity: { en: '308 mOsm/L (154 Na⁺ / 154 Cl⁻)', ar: '308 ملي أسمول/ل' },
    icfMl: 0,
    interstitialMl: 752,
    intravascularMl: 248,
    mechanism: {
      en: 'Sodium cannot freely enter cells due to the Na⁺/K⁺-ATPase pump, confining the isotonic fluid strictly to the Extracellular Fluid (ECF: 3/4 interstitial, 1/4 intravascular).',
      ar: 'يبقى الصوديوم خارج الخلايا بفعل مضخة الصوديوم والبوتاسيوم، لذا ينحصر المحلول في الحيز خارج الخلوي (ثلاثة أرباع خلالي وربع وعائي).',
    },
    clinicalTakeaway: {
      en: 'About 248 mL expands plasma per liter infused—roughly 3–4 L of crystalloid is needed to replace 1 L of acute intravascular blood loss.',
      ar: 'يوسّع حوالي 248 مل فقط من البلازما لكل لتر معطى—تحتاج نحو 3–4 لترات لتعويض لتر واحد من فقدان الدم الحاد.',
    },
  },
  {
    id: 'rl',
    name: { en: "Ringer's Lactate", ar: 'رينغر لاكتات' },
    category: { en: 'Balanced Isotonic Crystalloid', ar: 'بلوراني متساوي التوتر متوازن' },
    osmolarity: { en: '272 mOsm/L (Na⁺ 130 / Cl⁻ 109 / K⁺ 4)', ar: '272 ملي أسمول/ل' },
    icfMl: 0,
    interstitialMl: 752,
    intravascularMl: 248,
    mechanism: {
      en: 'Physiologically matched sodium and balanced anions distribute exclusively within the ECF compartment (75% interstitial, 25% intravascular) with less chloride load than NS.',
      ar: 'يتوزع تماماً كالمحلول متساوي التوتر داخل الحيز خارج الخلوي (75% خلالي، 25% وعائي) مع عبء كلور أقل من المحلول الملحي.',
    },
    clinicalTakeaway: {
      en: 'Identical compartment volume expansion (~248 mL intravascular per 1 L) to Normal Saline, with lower risk of hyperchloremic metabolic acidosis.',
      ar: 'يمنح نفس التوسع الوعائي (~248 مل لكل لتر) مقارنة بالملحي النظامي ولكن بخطر أقل للحماض مفرط الكلور.',
    },
  },
  {
    id: 'albumin5',
    name: { en: 'Albumin 5%', ar: 'ألبومين 5%' },
    category: { en: 'Iso-oncotic Colloid', ar: 'غرواني متساوي الضغط الغرواني' },
    osmolarity: { en: '~300 mOsm/L (50 g/L Albumin)', ar: '~300 ملي أسمول/ل' },
    icfMl: 0,
    interstitialMl: 0,
    intravascularMl: 1000,
    mechanism: {
      en: 'Large albumin molecules (66.5 kDa) cannot cross intact capillary endothelium, exerting colloid oncotic pressure that retains the entire 1000 mL inside the vascular compartment.',
      ar: 'لا تعبر جزيئات الألبومين الكبيرة بطانة الشعيرات السليمة، فتولد ضغطاً أونكوتياً يُبقي كامل الـ 1000 مل داخل الحيز الوعائي.',
    },
    clinicalTakeaway: {
      en: '1:1 intravascular plasma expansion—4× the intravascular retention of isotonic crystalloids when capillary integrity is preserved.',
      ar: 'توسيع وعائي بنسبة 1:1—أربعة أضعاف البقاء داخل الأوعية مقارنة بالبلورانيات عند سلامة الشعيرات.',
    },
  },
  {
    id: 'hes6',
    name: { en: 'HES 6% (Hetastarch / Tetrastarch)', ar: 'هيدروكسي إيثيل النشا 6%' },
    category: { en: 'Synthetic Colloid', ar: 'غرواني صناعي' },
    osmolarity: { en: '~308 mOsm/L (60 g/L Starch)', ar: '~308 ملي أسمول/ل' },
    icfMl: 0,
    interstitialMl: 0,
    intravascularMl: 1000,
    mechanism: {
      en: 'High-molecular-weight synthetic starch polymers remain within the vascular lumen, holding water intravascularly via oncotic force.',
      ar: 'تبقى جزيئات النشا الصناعي كبيرة الحجم داخل اللمعة الوعائية وتحتفظ بالماء عبر الضغط الأونكوتي.',
    },
    clinicalTakeaway: {
      en: 'Stays 100% intravascular (~1000 mL) initially, but carries major nephrotoxicity and coagulopathy warnings in critically ill and septic patients.',
      ar: 'يبقى 100% داخل الأوعية مبدئياً (~1000 مل)، لكنه محظور أو مقيد بشدة بسبب السمية الكلوية واضطراب التخثر في الإنتان.',
    },
  },
  {
    id: 'prbc',
    name: { en: 'Packed RBCs', ar: 'كريات دم حمراء مكدسة' },
    category: { en: 'Blood Product', ar: 'مشتقات الدم' },
    osmolarity: { en: '~300 mOsm/L (Cellular suspension)', ar: '~300 ملي أسمول/ل' },
    icfMl: 0,
    interstitialMl: 0,
    intravascularMl: 1000,
    mechanism: {
      en: 'Intact erythrocytes and plasma suspension remain strictly inside the vascular tree, directly augmenting both intravascular volume and oxygen-carrying hemoglobin.',
      ar: 'تبقى الكريات الحمراء السليمة داخل الشجرة الوعائية حصراً، مما يرفع الحجم الوعائي وقدرة حمل الأكسجين معاً.',
    },
    clinicalTakeaway: {
      en: '100% intravascular retention plus oxygen delivery restoration—essential in hemorrhagic anemia, never a substitute for simple crystalloid dehydration.',
      ar: 'بقاء وعائي 100% مع استعادة نقل الأكسجين—أساسي في فقر الدم النزفي ولا يُستخدم للجفاف البسيط.',
    },
  },
];

export const CLINICAL_CASES: ClinicalCase[] = [
  // CASE 1 - D5W
  {
    id: 'case-1',
    number: 1,
    fluidCategory: 'crystalloids',
    fluidTag: { en: 'D5W', ar: 'D5W' },
    setting: 'ICU',
    difficulty: 'Easy',
    title: {
      en: 'Post-Pneumonia Confusion & Hypernatremia',
      ar: 'تخليط ذهني وفرط صوديوم الدم بعد ذات الرئة',
    },
    subtitle: {
      en: 'Free water deficit replacement without hemodynamic shock',
      ar: 'تعويض عجز الماء الحر دون صدمة دورانية',
    },
    scene: {
      presentation: {
        en: 'A 68-year-old man in the ICU recovering from pneumonia is increasingly confused with dry mucous membranes after 4 days of poor oral intake and insensible losses. He is hemodynamically stable with no signs of shock.',
        ar: 'رجل بعمر 68 عاماً في العناية المركزة يتعافى من ذات رئة، يعاني من تخليط ذهني وجفاف الأغشية المخاطية بعد 4 أيام من قلة الوارد الفموي. الحالة الدورانية مستقرة ولا توجد علامات صدمة.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '118/76', unit: 'mmHg', status: 'normal' },
        { label: { en: 'HR', ar: 'النبض' }, value: '92', unit: 'bpm', status: 'normal' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '37.4', unit: '°C', status: 'normal' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '96', unit: '%', status: 'normal' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '162', unit: 'mEq/L', reference: '135–145', flag: 'critical' },
        { name: { en: 'Serum K⁺', ar: 'بوتاسيوم المصل' }, value: '3.9', unit: 'mEq/L', reference: '3.5–5.0', flag: 'normal' },
        { name: { en: 'Glucose', ar: 'غلوكوز الدم' }, value: '104', unit: 'mg/dL', reference: '70–110', flag: 'normal' },
        { name: { en: 'BUN / Cr', ar: 'البولة / الكرياتينين' }, value: '34 / 1.3', unit: 'mg/dL', reference: 'Cr 0.7–1.2', flag: 'high' },
      ],
    },
    question1: {
      prompt: {
        en: 'He is hemodynamically stable (no shock). What IV fluid should you start to correct his hypernatremia?',
        ar: 'المريض مستقر هيموديناميكياً (دون صدمة). ما السائل الوريدي الأنسب للبدء بتصحيح فرط صوديوم الدم؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'D5W (5% Dextrose in Water)', ar: 'D5W (دكستروز 5% في الماء)' },
          feedback: {
            en: 'Correct. D5W provides pure free water once dextrose is metabolized, directly addressing the free water deficit in euvolemic/mildly dehydrated hypernatremia when there is no shock.',
            ar: 'صحيح. يوفر D5W ماءً حراً نقياً بعد استقلاب الغلوكوز، مما يعالج عجز الماء الحر في فرط صوديوم الدم بغياب الصدمة.',
          },
        },
        {
          id: 'b',
          label: { en: 'Normal Saline (0.9% NaCl) bolus', ar: 'بلعة محلول ملحي نظامي 0.9% NaCl' },
          feedback: {
            en: 'Incorrect. 0.9% NaCl has 154 mEq/L Na⁺ and ~308 mOsm/L; in a stable hypernatremic patient without shock, it fails to deliver sufficient free water and can worsen hypernatremia.',
            ar: 'غير صحيح. يحتوي المحلول الملحي 0.9% على 154 مك/ل صوديوم؛ في مريض مستقر دون صدمة لا يوفر ماءً حراً كافياً وقد يفاقم فرط الصوديوم.',
          },
        },
        {
          id: 'c',
          label: { en: '3% NaCl (Hypertonic Saline)', ar: 'محلول ملحي مفرط التوتر 3% NaCl' },
          feedback: {
            en: 'Dangerous. 3% NaCl contains 513 mEq/L Na⁺ and is indicated for severe symptomatic hyponatremia—giving it here would catastrophically worsen hypernatremia.',
            ar: 'خطر جداً. يحتوي 3% NaCl على 513 مك/ل صوديوم ويُستخدم لنقص الصوديوم الشديد؛ إعطاؤه هنا يفاقم فرط الصوديوم بشكل كارثي.',
          },
        },
        {
          id: 'd',
          label: { en: 'Albumin 25%', ar: 'ألبومين 25%' },
          feedback: {
            en: 'Incorrect. Hyperoncotic albumin draws fluid into the intravascular space and provides no free water for intracellular dehydration.',
            ar: 'غير صحيح. الألبومين 25% يوسع الحيز الوعائي ولا يوفر ماءً حراً لتعويض التجفاف داخل الخلوي.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'Which monitoring strategy and precaution is most critical while infusing D5W in this patient?',
        ar: 'ما هي استراتيجية المراقبة والاحتياط الأكثر أهمية أثناء تسريب D5W لهذا المريض؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Correct Na⁺ slowly (≤8–10 mEq/L per 24h) with serial serum sodium & glucose checks',
            ar: 'تصحيح الصوديوم ببطء (≤8–10 مك/ل خلال 24 ساعة) مع معايرة متسلسلة للصوديوم والغلوكوز',
          },
          feedback: {
            en: 'Correct. Chronic hypernatremia (>48h) triggers brain idiogenic osmoles; rapid lowering with D5W causes cerebral edema. Also monitor blood glucose and potassium.',
            ar: 'صحيح. فرط الصوديوم المزمن يولّد أسمولات دماغية؛ الخفض السريع يسبب وذمة دماغية. تجب أيضاً مراقبة الغلوكوز والبوتاسيوم.',
          },
        },
        {
          id: 'b',
          label: {
            en: 'Infuse 2 L rapidly over 1 hour to normalize Na⁺ below 145 mEq/L immediately',
            ar: 'تسريب 2 لتر بسرعة خلال ساعة لخفض الصوديوم تحت 145 فوراً',
          },
          feedback: {
            en: 'Unsafe. Rapid free water infusion shifts water acutely into brain cells, risking severe cerebral edema, seizures, and herniation.',
            ar: 'غير آمن. التسريب السريع للماء الحر يسبب دخول الماء لخلايا الدماغ ووذمة دماغية حادة واختلاجات.',
          },
        },
        {
          id: 'c',
          label: {
            en: 'Switch to D5W for all future trauma/hemorrhage resuscitation because it stays intravascular',
            ar: 'اعتماد D5W مستقبلاً في إنعاش الرضوض والنزف لأنه يبقى داخل الأوعية',
          },
          feedback: {
            en: 'False. Only ~84 mL per liter of D5W remains intravascular—it must NEVER be used alone for hypovolemia or shock.',
            ar: 'خاطئ. يبقى ~84 مل فقط من كل لتر D5W داخل الأوعية، لذا يُمنع استخدامه وحده لنقص الحجم أو الصدمة.',
          },
        },
        {
          id: 'd',
          label: {
            en: 'Avoid checking electrolytes for 48 hours once the infusion rate is set',
            ar: 'عدم فحص الشوارد لمدة 48 ساعة بعد ضبط معدل التسريب',
          },
          feedback: {
            en: 'Incorrect. Serial sodium checks (every 2–4 hours initially) are mandatory to titrate rate safely and avoid overshoot or hyponatremia.',
            ar: 'غير صحيح. المعايرة المتسلسلة للصوديوم كل 2–4 ساعات ضرورية لضبط المعدل وتجنب التصحيح المفرط.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Confirm hemodynamic stability (if hypotensive/shocked, restore perfusion with isotonic crystalloid FIRST before switching to free water).',
          'Calculate free water deficit and start D5W at a controlled rate targeting ≤8–10 mEq/L Na⁺ drop in 24 hours.',
          'Order serial serum Na⁺, K⁺, and capillary/serum glucose every 2–4 hours.',
        ],
        ar: [
          'تأكد من الاستقرار الهيموديناميكي (عند وجود صدمة ابدأ ببلوراني متساوي التوتر أولاً قبل الماء الحر).',
          'احسب عجز الماء الحر وابدأ D5W بمعدل مضبوط يستهدف خفض الصوديوم ≤8–10 مك/ل خلال 24 ساعة.',
          'اطلب معايرة متسلسلة للصوديوم والبوتاسيوم والغلوكوز كل 2–4 ساعات.',
        ],
      },
      whyThisFluid: {
        en: [
          'D5W supplies 50 g/L glucose (170 kcal/L) and 0 mEq/L Na⁺, distributing throughout Total Body Water (~664 mL ICF / ~252 mL interstitial / ~84 mL intravascular per L).',
          'Key indications: free water deficit in hypernatremia, modest energy supply, preventing starvation ketosis, hypoglycemia correction, and TPN component.',
        ],
        ar: [
          'يوفر D5W غلوكوز 50 غ/ل (170 كالوري/ل) وصوديوم 0، ويتوزع في إجمالي ماء الجسم (~664 مل داخل خلوي).',
          'الاستطبابات: عجز الماء الحر في فرط الصوديوم، مصدر طاقة، منع الكيتوز الجوعي، نقص السكر، ومكوّن في التغذية الوريدية.',
        ],
      },
      whyNotOthers: {
        en: [
          '0.9% NaCl has 154 mEq/L Na⁺ and cannot efficiently lower serum sodium when shock is absent.',
          '3% NaCl worsens hypernatremia.',
          'Colloids expand plasma volume without correcting intracellular free water deficit.',
        ],
        ar: [
          'المحلول الملحي 0.9% يحتوي 154 مك/ل صوديوم ولا يخفض الصوديوم بكفاءة بغياب الصدمة.',
          '3% NaCl يفاقم فرط الصوديوم.',
          'الغروانيات توسع البلازما دون تعويض عجز الماء داخل الخلايا.',
        ],
      },
      pitfalls: {
        en: [
          'NEVER use D5W alone to treat hypovolemia or shock (only ~8.4% remains intravascular).',
          'Rapid infusion risks iatrogenic hyponatremia and cerebral edema.',
          'Watch for hyperglycemia and worsening hypokalemia (insulin surge shifts K⁺ intracellularly).',
        ],
        ar: [
          'يُمنع استخدام D5W وحده لعلاج نقص الحجم أو الصدمة (8.4% فقط يبقى وعائياً).',
          'التسريب السريع قد يسبب نقص صوديوم الدم ووذمة دماغية.',
          'راقب فرط سكر الدم ونقص البوتاسيوم (ارتفاع الأنسولين يدخل البوتاسيوم للخلايا).',
        ],
      },
    },
  },

  // CASE 2 - Normal Saline 0.9%
  {
    id: 'case-2',
    number: 2,
    fluidCategory: 'crystalloids',
    fluidTag: { en: '0.9% NaCl', ar: '0.9% NaCl' },
    setting: 'ER',
    difficulty: 'Easy',
    title: {
      en: 'Acute Gastroenteritis & Hypovolemic Shock',
      ar: 'التهاب معدة وأمعاء حاد وصدمة نقص الحجم',
    },
    subtitle: {
      en: 'Rapid extracellular expansion in hypovolemic hyponatremia',
      ar: 'التوسيع السريع للسائل خارج الخلوي في نقص الحجم ونقص الصوديوم',
    },
    scene: {
      presentation: {
        en: 'A 25-year-old woman arrives in the ER after 3 days of severe vomiting and watery diarrhea. She is dizzy, hypotensive, tachycardic, and has minimal urine output.',
        ar: 'شابة بعمر 25 عاماً تصل للطوارئ بعد 3 أيام من الإقياء والإسهال الشديدين. تعاني من دوار وهبوط ضغط وتسرع قلب وشح بول.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '85/55', unit: 'mmHg', status: 'critical' },
        { label: { en: 'HR', ar: 'النبض' }, value: '122', unit: 'bpm', status: 'critical' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '37.1', unit: '°C', status: 'normal' },
        { label: { en: 'Urine Output', ar: 'الصادر البولي' }, value: '10', unit: 'mL/hr', status: 'critical' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '132', unit: 'mEq/L', reference: '135–145', flag: 'low' },
        { name: { en: 'Serum K⁺', ar: 'بوتاسيوم المصل' }, value: '3.4', unit: 'mEq/L', reference: '3.5–5.0', flag: 'low' },
        { name: { en: 'Serum Cl⁻', ar: 'كلور المصل' }, value: '95', unit: 'mEq/L', reference: '98–106', flag: 'low' },
        { name: { en: 'Creatinine', ar: 'الكرياتينين' }, value: '1.6', unit: 'mg/dL', reference: '0.6–1.1', flag: 'high' },
      ],
    },
    question1: {
      prompt: {
        en: 'What fluid do you start with for immediate resuscitation in this hypovolemic, hypotensive patient?',
        ar: 'ما السائل الذي تبدأ به للإنعاش الفوري لهذه المريضة المصابة بنقص الحجم وهبوط الضغط؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'Normal Saline (0.9% NaCl) IV bolus', ar: 'محلول ملحي نظامي 0.9% NaCl وريدياً' },
          feedback: {
            en: 'Correct. 0.9% NaCl expands the ECF directly (~248 mL intravascular, ~752 mL interstitial per 1 L), treating both hypovolemic shock and hypovolemic hyponatremia.',
            ar: 'صحيح. يوسّع المحلول الملحي 0.9% الحيز خارج الخلوي مباشرة (~248 مل وعائي و~752 مل خلالي لكل لتر)، ويعالج نقص الحجم ونقص الصوديوم.',
          },
        },
        {
          id: 'b',
          label: { en: 'D5W (5% Dextrose in Water)', ar: 'D5W (دكستروز 5% في الماء)' },
          feedback: {
            en: 'Incorrect. D5W leaves the vascular space into cells (~66% ICF), failing to restore blood pressure and worsening her hyponatremia (Na⁺ 132).',
            ar: 'غير صحيح. ينتقل D5W إلى داخل الخلايا ولا يرفع الضغط الدموي، كما يفاقم نقص صوديوم الدم.',
          },
        },
        {
          id: 'c',
          label: { en: '0.45% NaCl (Half Normal Saline)', ar: 'محلول نصف ملحي 0.45% NaCl' },
          feedback: {
            en: 'Incorrect. Hypotonic 0.45% NaCl is unsuitable for acute shock resuscitation and can worsen hyponatremia.',
            ar: 'غير صحيح. المحلول منخفض التوتر 0.45% لا يصلح لإنعاش الصدمة الحادة وقد يفاقم نقص الصوديوم.',
          },
        },
        {
          id: 'd',
          label: { en: '3% NaCl (Hypertonic Saline)', ar: 'محلول ملحي مفرط التوتر 3% NaCl' },
          feedback: {
            en: 'Incorrect. Her Na⁺ is 132 mEq/L without seizures or raised ICP; she needs isotonic volume expansion, not hypertonic saline.',
            ar: 'غير صحيح. الصوديوم 132 دون اختلاجات أو ارتفاع توتر قحفي؛ تحتاج لتوسيع حجمي متساوي التوتر.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'After giving 2–3 L of Normal Saline, what major complication of large-volume 0.9% NaCl must you monitor for?',
        ar: 'بعد إعطاء 2–3 لترات من المحلول الملحي 0.9%، ما الاختلاط الأساسي للكميات الكبيرة الذي يجب مراقبته؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Hyperchloremic metabolic acidosis and acute kidney injury (AKI)',
            ar: 'الحماض الاستقلابي مفرط الكلور والأذية الكلوية الحادة (AKI)',
          },
          feedback: {
            en: 'Correct. 0.9% NaCl contains supraphysiologic chloride (154 mEq/L vs serum ~100 mEq/L), which can induce hyperchloremic metabolic acidosis and renal vasoconstriction/AKI.',
            ar: 'صحيح. يحتوي 0.9% NaCl على كلور مرتفع (154 مك/ل مقابل ~100 في المصل)، ما قد يسبب حماضاً مفرط الكلور وتقبضاً وعائياً كلوياً.',
          },
        },
        {
          id: 'b',
          label: { en: 'Severe hypoglycemia', ar: 'نقص سكر دم شديد' },
          feedback: {
            en: 'Incorrect. Normal saline does not directly cause hypoglycemia.',
            ar: 'غير صحيح. المحلول الملحي النظامي لا يسبب نقص سكر الدم مباشرة.',
          },
        },
        {
          id: 'c',
          label: { en: 'Allergic anaphylaxis to sodium chloride', ar: 'صدمة تأقية تحسسية لكلوريد الصوديوم' },
          feedback: {
            en: 'Incorrect. Anaphylaxis is a risk with Dextran or blood products, not NaCl.',
            ar: 'غير صحيح. الصدمة التأقية من مخاطر الديكستران أو مشتقات الدم وليس كلوريد الصوديوم.',
          },
        },
        {
          id: 'd',
          label: { en: 'Hyperkalemia from added potassium in NS', ar: 'فرط بوتاسيوم الدم بسبب وجود البوتاسيوم في المحلول' },
          feedback: {
            en: 'Incorrect. Normal Saline contains 0 mEq/L potassium.',
            ar: 'غير صحيح. المحلول الملحي 0.9% خالٍ تماماً من البوتاسيوم.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Establish large-bore IV access and administer isotonic bolus (500–1000 mL 0.9% NaCl), reassessing BP, HR, and capillary refill.',
          'Monitor urine output target ≥0.5 mL/kg/hr and replace K⁺ once urine output is confirmed.',
          'Watch serum Na⁺ so chronic/subacute hyponatremia does not overcorrect too rapidly once ADH turns off.',
        ],
        ar: [
          'تأمين مدخل وريدي واسع وإعطاء بلعة متساوية التوتر (500–1000 مل 0.9% NaCl) مع إعادة تقييم الضغط والنبض.',
          'مراقبة الصادر البولي (هدف ≥0.5 مل/كغ/ساعة) وتعويض البوتاسيوم بعد التأكد من إدرار البول.',
          'مراقبة صوديوم المصل لتجنب الارتفاع السريع عند زوال نقص الحجم.',
        ],
      },
      whyThisFluid: {
        en: [
          '0.9% NaCl (Na⁺ 154, Cl⁻ 154, ~308 mOsm/L) stays in the ECF (~248 mL intravascular, ~752 mL interstitial per 1 L).',
          'Ideal for hypovolemic shock, hypovolemic hyponatremia, and vomiting-induced hypochloremia.',
        ],
        ar: [
          'يبقى 0.9% NaCl في السائل خارج الخلوي (~248 مل وعائي، ~752 مل خلالي لكل لتر).',
          'مثالي لصدمة نقص الحجم، نقص الصوديوم ناقص الحجم، ونقص الكلور الناتج عن الإقياء.',
        ],
      },
      whyNotOthers: {
        en: [
          'D5W and 0.45% NaCl are hypotonic/free-water solutions that leave the intravascular space and worsen hyponatremia.',
          '3% NaCl is reserved for severe neurological symptoms from hyponatremia.',
        ],
        ar: [
          'D5W و0.45% NaCl محاليل منخفضة التوتر تغادر الأوعية وتفاقم نقص الصوديوم.',
          '3% NaCl محصور بنقص الصوديوم العرضي الشديد.',
        ],
      },
      pitfalls: {
        en: [
          'Large volumes of 0.9% NaCl cause hyperchloremic metabolic acidosis and increased AKI risk.',
          'Monitor for rapid Na⁺ auto-correction once volume depletion resolves and ADH suppresses.',
        ],
        ar: [
          'الكميات الكبيرة من 0.9% NaCl تسبب حماضاً استقلابياً مفرط الكلور وترفع خطر الأذية الكلوية.',
          'احذر الارتفاع السريع المفاجئ في الصوديوم بعد زوال تثبيط ADH.',
        ],
      },
    },
  },

  // CASE 3 - Normal Saline Caution
  {
    id: 'case-3',
    number: 3,
    fluidCategory: 'crystalloids',
    fluidTag: { en: '0.9% NaCl Caution', ar: 'حذر 0.9% NaCl' },
    setting: 'ER',
    difficulty: 'Medium',
    title: {
      en: 'Heart Failure & Cirrhosis with Mild Dehydration',
      ar: 'قصور قلب وتشمع كبد مع تجفاف خفيف',
    },
    subtitle: {
      en: 'Navigating sodium overload risk in edematous patients',
      ar: 'إدارة خطر فرط حمل الصوديوم لدى المرضى المصابين بالوذمة',
    },
    scene: {
      presentation: {
        en: 'A 72-year-old man with chronic HFrEF (EF 30%) and decompensated liver cirrhosis presents to the ER with mild dehydration after 1 day of poor intake, alongside bilateral pitting leg edema and mild dyspnea on exertion.',
        ar: 'رجل بعمر 72 عاماً مصاب بقصور قلب مزمن وتشمع كبد غير معاوض، يراجع الطوارئ بتجفاف خفيف بعد يوم من قلة الوارد الفموي مع وذمات انطباعية بالساقين وزلة جهدية خفيفة.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '108/68', unit: 'mmHg', status: 'normal' },
        { label: { en: 'HR', ar: 'النبض' }, value: '88', unit: 'bpm', status: 'normal' },
        { label: { en: 'RR', ar: 'التنفس' }, value: '20', unit: '/min', status: 'warning' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '93', unit: '%', status: 'warning' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '133', unit: 'mEq/L', reference: '135–145', flag: 'low' },
        { name: { en: 'Creatinine', ar: 'الكرياتينين' }, value: '1.5', unit: 'mg/dL', reference: '0.7–1.2', flag: 'high' },
        { name: { en: 'Albumin', ar: 'الألبومين' }, value: '2.4', unit: 'g/dL', reference: '3.5–5.0', flag: 'low' },
        { name: { en: 'BNP', ar: 'BNP' }, value: '1420', unit: 'pg/mL', reference: '<100', flag: 'critical' },
      ],
    },
    question1: {
      prompt: {
        en: 'What is the main concern if you administer standard large boluses of Normal Saline (0.9% NaCl) to this patient?',
        ar: 'ما القلق الرئيسي عند إعطاء بلعات قياسية كبيرة من المحلول الملحي 0.9% NaCl لهذا المريض؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Sodium and volume overload precipitating pulmonary edema & worsening ascites',
            ar: 'فرط حمل الصوديوم والسوائل مما يفاقم الوذمة الرئوية والحبن',
          },
          feedback: {
            en: 'Correct. Each liter of NS delivers 154 mEq of sodium (nearly 9 g of NaCl salt), 75% of which enters the interstitial space—causing acute pulmonary edema and worsening third-spacing in heart/liver failure.',
            ar: 'صحيح. كل لتر من 0.9% NaCl يعطي 154 مك من الصوديوم، و75% منه ينتقل للحيز الخلالي مما يسبب وذمة رئة حادة وتفاقم الوذمة والحبن.',
          },
        },
        {
          id: 'b',
          label: { en: 'Hyperkalemic cardiac arrest from potassium in NS', ar: 'توقف قلب بفرط البوتاسيوم بسبب المحلول الملحي' },
          feedback: {
            en: 'Incorrect. Normal Saline contains zero potassium.',
            ar: 'غير صحيح. المحلول الملحي لا يحتوي على بوتاسيوم.',
          },
        },
        {
          id: 'c',
          label: { en: 'Rapid severe hypoglycemia', ar: 'نقص سكر دم حاد وسريع' },
          feedback: {
            en: 'Incorrect. NS does not trigger hypoglycemia.',
            ar: 'غير صحيح. المحلول الملحي لا يسبب نقص سكر الدم.',
          },
        },
        {
          id: 'd',
          label: { en: 'Osmotic demyelination syndrome from 0.9% NaCl at Na⁺ 133', ar: 'انحلال الميالين التناضحي عند صوديوم 133' },
          feedback: {
            en: 'Incorrect. The primary immediate threat here is sodium/fluid overload in heart and liver failure.',
            ar: 'غير صحيح. الخطر المباشر هنا هو فرط حمل الصوديوم والسوائل في قصور القلب والكبد.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'If he truly requires IV fluid for mild hypovolemia, how should you administer and monitor it?',
        ar: 'إذا احتاج فعلاً لسوائل وريدية لتجفاف خفيف، كيف يجب إعطاؤها ومراقبتها؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Give cautious small volumes (e.g. 250 mL) and reassess lung crackles, SpO₂, JVP, and urine output after each',
            ar: 'إعطاء كميات صغيرة بحذر (مثلاً 250 مل) مع فحص خراخر الرئة والأكسجة والضغط الوريدي الوداجي والصادر البولي بعد كل جرعة',
          },
          feedback: {
            en: 'Correct. Small, reassessed aliquots prevent decompensated pulmonary edema while gently restoring perfusion.',
            ar: 'صحيح. الجرعات الصغيرة مع التقييم المتكرر تمنع الوذمة الرئوية وتحسن التروية بأمان.',
          },
        },
        {
          id: 'b',
          label: { en: 'Run 2 L NS wide open over 30 minutes', ar: 'تسريب 2 لتر بسرعة خلال 30 دقيقة' },
          feedback: {
            en: 'Unsafe. Rapid 2 L infusion in HFrEF + cirrhosis will likely cause flash pulmonary edema.',
            ar: 'غير آمن. تسريب 2 لتر بسرعة في مريض قصور قلب وتشمع سيؤدي غالباً لوذمة رئة حادة.',
          },
        },
        {
          id: 'c',
          label: { en: 'Infuse HES 6% 1000 mL routinely', ar: 'إعطاء HES 6% بمقدار 1000 مل روتينياً' },
          feedback: {
            en: 'Incorrect. HES causes nephrotoxicity and bleeding risk in liver failure and is contraindicated.',
            ar: 'غير صحيح. HES يسبب سمية كلوية واضطراب تخثر في مرضى الكبد.',
          },
        },
        {
          id: 'd',
          label: { en: 'Avoid any monitoring once the IV bag is hung', ar: 'عدم الحاجة للمراقبة بعد تعليق كيس المحلول' },
          feedback: {
            en: 'Unsafe. Close bedside cardiopulmonary reassessment is essential.',
            ar: 'غير آمن. المراقبة السريرية القلبية والتنفسية اللصيقة إلزامية.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Verify true intravascular volume depletion vs baseline third-spacing edema (ultrasound IVC/lungs, lactate, orthostatics).',
          'Prefer oral rehydration if tolerated; if IV needed, give small 250 mL aliquots slowly.',
          'Reassess SpO₂, respiratory rate, lung auscultation, and JVP after every bolus.',
        ],
        ar: [
          'تحقق من نقص الحجم داخل الوعائي مقابل الوذمة الخلالية المزمنة.',
          'فضّل الإماهة الفموية إن أمكن؛ وعند الحاجة للوريدي أعطِ 250 مل ببطء.',
          'أعد تقييم الأكسجة والتنفس وإصغاء الرئتين والوريد الوداجي بعد كل بلعة.',
        ],
      },
      whyThisFluid: {
        en: [
          'When perfusion truly drops, small cautious isotonic volumes can restore renal perfusion without triggering massive sodium load.',
        ],
        ar: [
          'عند هبوط التروية الفعلي، تساعد الكميات المتساوية التوتر الصغيرة والحذرة على دعم التروية الكلوية دون تحميل مفرط للصوديوم.',
        ],
      },
      whyNotOthers: {
        en: [
          'Large-volume 0.9% NaCl delivers excessive sodium (154 mEq/L) and chloride.',
          'Routine synthetic colloids (HES) risk AKI and coagulopathy.',
        ],
        ar: [
          'الكميات الكبيرة من 0.9% NaCl تسبب عبء صوديوم (154 مك/ل) وكلور مفرط.',
          'الغروانيات الصناعية ترفع خطر الأذية الكلوية والنزف.',
        ],
      },
      pitfalls: {
        en: [
          'Treating peripheral edema as volume overload when intravascular volume is depleted—or conversely flooding a failing heart with routine 1–2 L boluses.',
          'Ignoring worsening hypoxia or basal crackles during infusion.',
        ],
        ar: [
          'إعطاء بلعات روتينية (1–2 لتر) لمريض قصور قلب أو تشمع يسبب وذمة رئة حادة.',
          'إهمال مراقبة نقص الأكسجة أو الخراخر الرئوية أثناء التسريب.',
        ],
      },
    },
  },

  // CASE 4 - Hypotonic Saline 0.45%
  {
    id: 'case-4',
    number: 4,
    fluidCategory: 'crystalloids',
    fluidTag: { en: '0.45% NaCl', ar: '0.45% NaCl' },
    setting: 'ICU',
    difficulty: 'Medium',
    title: {
      en: 'Post-Resuscitation Hypernatremia (Water > Solute Deficit)',
      ar: 'فرط صوديوم الدم بعد الإنعاش (عجز الماء > عجز الشوارد)',
    },
    subtitle: {
      en: 'Targeted hypotonic replacement in a hemodynamically stable ICU patient',
      ar: 'التعويض منخفض التوتر الموجه لمريض مستقر في العناية المركزة',
    },
    scene: {
      presentation: {
        en: 'A 55-year-old post-resuscitation ICU patient (3 days after abdominal sepsis stabilization) is now hemodynamically stable off vasopressors, but has developed hypernatremia with ongoing hypotonic renal/GI fluid losses.',
        ar: 'مريض بعمر 55 عاماً في العناية المركزة بعد استقرار حالة إنتان بطني بثلاثة أيام، مستقر هيموديناميكياً دون رافعات ضغط، لكنه طوّر فرط صوديوم الدم مع خسائر سوائل منخفضة التوتر.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '124/74', unit: 'mmHg', status: 'normal' },
        { label: { en: 'HR', ar: 'النبض' }, value: '84', unit: 'bpm', status: 'normal' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '37.2', unit: '°C', status: 'normal' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '98', unit: '%', status: 'normal' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '156', unit: 'mEq/L', reference: '135–145', flag: 'critical' },
        { name: { en: 'Serum Cl⁻', ar: 'كلور المصل' }, value: '118', unit: 'mEq/L', reference: '98–106', flag: 'high' },
        { name: { en: 'Serum K⁺', ar: 'بوتاسيوم المصل' }, value: '4.1', unit: 'mEq/L', reference: '3.5–5.0', flag: 'normal' },
        { name: { en: 'Glucose', ar: 'غلوكوز الدم' }, value: '148', unit: 'mg/dL', reference: '70–110', flag: 'high' },
      ],
    },
    question1: {
      prompt: {
        en: 'He is stable with a water deficit greater than his solute deficit (Na⁺ 156 mEq/L) and mild hyperglycemia. Which fluid matches this mixed hypotonic deficit?',
        ar: 'المريض مستقر مع عجز ماء أكبر من عجز الشوارد (صوديوم 156) وارتفاع خفيف بسكر الدم. ما السائل الأنسب لهذا العجز المختلط؟',
      },
      options: [
        {
          id: 'a',
          label: { en: '0.45% NaCl (Half Normal Saline)', ar: '0.45% NaCl (نصف محلول ملحي)' },
          feedback: {
            en: 'Correct. 0.45% NaCl (Na⁺ 77, Cl⁻ 77, ~154 mOsm/L) is hypotonic, supplying both modest sodium/extracellular support and free water across ECF + ICF without adding dextrose.',
            ar: 'صحيح. المحلول 0.45% NaCl (صوديوم 77، كلور 77) منخفض التوتر، يوفر دعماً خارج خلوي معتدلاً مع ماء حر دون إضافة دكستروز.',
          },
        },
        {
          id: 'b',
          label: { en: 'Normal Saline (0.9% NaCl)', ar: 'محلول ملحي نظامي 0.9% NaCl' },
          feedback: {
            en: 'Incorrect. 0.9% NaCl adds more Na⁺ (154) and Cl⁻ (154) and will maintain or worsen his hypernatremia and hyperchloremia.',
            ar: 'غير صحيح. 0.9% NaCl يضيف صوديوم وكلور مرتفعين وسيفاقم فرط الصوديوم والكلور.',
          },
        },
        {
          id: 'c',
          label: { en: '3% NaCl (Hypertonic Saline)', ar: 'محلول ملحي مفرط التوتر 3% NaCl' },
          feedback: {
            en: 'Contraindicated. 3% NaCl severely worsens hypernatremia.',
            ar: 'مضاد استطباب. 3% NaCl يفاقم فرط الصوديوم بشدة.',
          },
        },
        {
          id: 'd',
          label: { en: 'HES 6%', ar: 'HES 6%' },
          feedback: {
            en: 'Incorrect. Synthetic colloids do not correct free water deficits and increase AKI risk post-sepsis.',
            ar: 'غير صحيح. الغروانيات الصناعية لا تعوض نقص الماء الحر وترفع خطر الأذية الكلوية بعد الإنتان.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'Which clinical situation is an absolute contraindication or major pitfall for 0.45% NaCl?',
        ar: 'ما الحالة السريرية التي تُعد مضاد استطباب أو خطأً جسيماً عند استخدام 0.45% NaCl؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Hypotonic hyponatremia and initial resuscitation of severe hypovolemic shock (risks cellular swelling & fails to restore BP)',
            ar: 'نقص الصوديوم منخفض التوتر والإنعاش الأولي لصدمة نقص الحجم الشديدة (يسبب تورم الخلايا ولا يرفع الضغط)',
          },
          feedback: {
            en: 'Correct. Because 0.45% NaCl shifts water into cells, it worsens hypotonic hyponatremia (cerebral edema) and fails to sustain intravascular volume in shock.',
            ar: 'صحيح. لأنه ينقل الماء لداخل الخلايا، يفاقم نقص الصوديوم (وذمة دماغية) ولا يحافظ على الحجم الوعائي في الصدمة.',
          },
        },
        {
          id: 'b',
          label: { en: 'Hypernatremia in a stable ICU patient', ar: 'فرط صوديوم الدم لدى مريض مستقر بالعناية' },
          feedback: {
            en: 'Incorrect. That is actually an appropriate indication for 0.45% NaCl.',
            ar: 'غير صحيح. هذه في الواقع حالة مناسبة لاستخدام 0.45% NaCl.',
          },
        },
        {
          id: 'c',
          label: { en: 'Patients with elevated serum chloride of 118 mEq/L', ar: 'ارتفاع كلور المصل إلى 118 مك/ل' },
          feedback: {
            en: 'Incorrect. While 0.45% NaCl still has 77 mEq/L Cl⁻, that is far lower than 0.9% NaCl; the classic contraindications are hypotonic hyponatremia and shock resuscitation.',
            ar: 'غير صحيح. مضادات الاستطباب الكلاسيكية هي نقص الصوديوم منخفض التوتر والإنعاش الأولي للصدمة.',
          },
        },
        {
          id: 'd',
          label: { en: 'Mild hyperglycemia', ar: 'ارتفاع سكر الدم الخفيف' },
          feedback: {
            en: 'Incorrect. 0.45% NaCl contains zero glucose, making it safe in mild hyperglycemia.',
            ar: 'غير صحيح. 0.45% NaCl خالٍ من الغلوكوز.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Verify stable hemodynamics and exclude ongoing shock before choosing hypotonic fluid.',
          'Infuse 0.45% NaCl slowly with a Na⁺ reduction cap of ≤8–10 mEq/L per 24 hours.',
          'Check serum Na⁺, Cl⁻, and neurological status every 4 hours.',
        ],
        ar: [
          'تأكد من الاستقرار الهيموديناميكي قبل اختيار محلول منخفض التوتر.',
          'سرّب 0.45% NaCl ببطء بحيث لا يتجاوز انخفاض الصوديوم 8–10 مك/ل خلال 24 ساعة.',
          'عاير الصوديوم والكلور والحالة العصبية كل 4 ساعات.',
        ],
      },
      whyThisFluid: {
        en: [
          '0.45% NaCl (Na⁺ 77, Cl⁻ 77, ~154 mOsm/L) replaces mixed water-and-solute deficits when water deficit exceeds solute deficit.',
          'Distributes across both ECF and ICF, gently restoring intracellular hydration.',
        ],
        ar: [
          '0.45% NaCl (صوديوم 77، كلور 77) يعوض العجز المختلط عندما يفوق عجز الماء عجز الشوارد.',
          'يتوزع بين الحيزين خارج وداخل الخلوي فيعوض التجفاف الخلوي بلطف.',
        ],
      },
      whyNotOthers: {
        en: [
          '0.9% NaCl provides too much Na⁺/Cl⁻ and worsens hypernatremia.',
          '3% NaCl would worsen hypernatremia dangerously.',
        ],
        ar: [
          '0.9% NaCl يضيف صوديوم وكلور مفرطين ويفاقم فرط الصوديوم.',
          '3% NaCl يفاقم الحالة بشكل خطير.',
        ],
      },
      pitfalls: {
        en: [
          'Never use 0.45% NaCl for initial resuscitation of severe hypovolemia.',
          'Avoid in hypotonic hyponatremia or patients at risk for cerebral edema (acute brain injury).',
        ],
        ar: [
          'لا يُستخدم 0.45% NaCl مطلقاً في الإنعاش الأولي لصدمة نقص الحجم.',
          'يُتجنب في نقص الصوديوم منخفض التوتر أو أذيات الدماغ الحادة (خطر التورم الخلوي).',
        ],
      },
    },
  },

  // CASE 5 - Hypertonic Saline 3%
  {
    id: 'case-5',
    number: 5,
    fluidCategory: 'crystalloids',
    fluidTag: { en: '3% NaCl', ar: '3% NaCl' },
    setting: 'ER',
    difficulty: 'Hard',
    title: {
      en: 'Marathon Runner with Seizures & Severe Hyponatremia',
      ar: 'عدّاء ماراثون باختلاجات ونقص صوديوم دم شديد',
    },
    subtitle: {
      en: 'Emergency hypertonic saline protocol for acute cerebral edema',
      ar: 'بروتوكول المحلول الملحي مفرط التوتر للوذمة الدماغية الحادة',
    },
    scene: {
      presentation: {
        en: 'A 40-year-old marathon runner collapses near the finish line after drinking large amounts of plain water during the race. In the ER he develops generalized tonic-clonic seizures.',
        ar: 'عدّاء ماراثون بعمر 40 عاماً ينهار قرب خط النهاية بعد شرب كميات كبيرة من الماء الصافي أثناء السباق، ويصاب في الطوارئ باختلاجات معممة.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '142/88', unit: 'mmHg', status: 'warning' },
        { label: { en: 'HR', ar: 'النبض' }, value: '108', unit: 'bpm', status: 'warning' },
        { label: { en: 'GCS', ar: 'غلاسكو' }, value: '8/15', unit: 'score', status: 'critical' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '94', unit: '%', status: 'warning' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '112', unit: 'mEq/L', reference: '135–145', flag: 'critical' },
        { name: { en: 'Serum Osm', ar: 'الأسمولية' }, value: '234', unit: 'mOsm/kg', reference: '275–295', flag: 'critical' },
        { name: { en: 'Serum K⁺', ar: 'بوتاسيوم المصل' }, value: '3.8', unit: 'mEq/L', reference: '3.5–5.0', flag: 'normal' },
        { name: { en: 'Glucose', ar: 'غلوكوز الدم' }, value: '98', unit: 'mg/dL', reference: '70–110', flag: 'normal' },
      ],
      alertNote: {
        en: 'CRITICAL NEUROLOGIC EMERGENCY: Severe symptomatic hyponatremia with active seizures.',
        ar: 'حالة عصبية طارئة حرجة: نقص صوديوم دم شديد عرضي مع اختلاجات فعالة.',
      },
    },
    question1: {
      prompt: {
        en: 'What fluid is indicated immediately under a monitored protocol to halt cerebral edema and seizures?',
        ar: 'ما السائل المستطب فوراً ضمن بروتوكول مراقب لإيقاف الوذمة الدماغية والاختلاجات؟',
      },
      options: [
        {
          id: 'a',
          label: { en: '3% NaCl (Hypertonic Saline) monitored bolus', ar: 'بلعة مراقبة من المحلول الملحي مفرط التوتر 3% NaCl' },
          feedback: {
            en: 'Correct. 3% NaCl (513 mEq/L Na⁺, ~1026 mOsm/L) rapidly draws water out of swollen brain cells (e.g., 100–150 mL over 10–20 min) to raise Na⁺ by 4–6 mEq/L and stop seizures.',
            ar: 'صحيح. يسحب 3% NaCl (صوديوم 513 مك/ل) الماء بسرعة من خلايا الدماغ المتورمة لرفع الصوديوم 4–6 مك/ل وإيقاف الاختلاجات.',
          },
        },
        {
          id: 'b',
          label: { en: 'Normal Saline (0.9% NaCl) slow infusion', ar: 'تسريب بطيء لمحلول 0.9% NaCl' },
          feedback: {
            en: 'Too slow/insufficient. In exercise-associated hyponatremic encephalopathy with seizures, 0.9% NaCl acts too slowly and may even worsen hyponatremia if SIADH/ADH is high.',
            ar: 'بطيء وغير كافٍ. في اعتلال الدماغ بنقص الصوديوم مع اختلاجات، لا يكفي 0.9% NaCl وقد يفشل في سحب الماء من الدماغ.',
          },
        },
        {
          id: 'c',
          label: { en: 'D5W infusion', ar: 'تسريب D5W' },
          feedback: {
            en: 'Lethal error. D5W delivers pure free water, worsening cerebral edema and triggering fatal brain herniation.',
            ar: 'خطأ قاتل. يعطي D5W ماءً حراً يفاقم الوذمة الدماغية وقد يؤدي للانفتاق الدماغي.',
          },
        },
        {
          id: 'd',
          label: { en: "Ringer's Lactate", ar: 'رينغر لاكتات' },
          feedback: {
            en: "Incorrect. Ringer's Lactate is mildly hypotonic (Na⁺ 130, 272 mOsm/L) and cannot rapidly reverse severe hyponatremic brain swelling.",
            ar: 'غير صحيح. رينغر لاكتات ذو صوديوم 130 وأسمولية 272 لا يعكس تورم الدماغ الحاد بالسرعة المطلوبة.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'What is another key emergency indication for 3% NaCl, and what is the critical complication of overly rapid Na⁺ correction?',
        ar: 'ما هو الاستطباب الطارئ الآخر لـ 3% NaCl، وما الاختلاط الخطير للتصحيح المفرط السرعة للصوديوم؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Used in selected raised ICP emergencies; overly rapid correction risks osmotic demyelination syndrome (ODS)',
            ar: 'يُستخدم في حالات مختارة من ارتفاع التوتر القحفي؛ والتصحيح المفرط السرعة يسبب متلازمة انحلال الميالين التناضحي (ODS)',
          },
          feedback: {
            en: 'Correct. 3% NaCl is also used to reduce elevated intracranial pressure (ICP). Serial Na⁺ monitoring (e.g. q2h) prevents excessive correction (>8–10 mEq/L/24h) and devastating neurological injury (ODS).',
            ar: 'صحيح. يُستخدم أيضاً لخفض التوتر القحفي المرتفع. مراقبة الصوديوم المتكررة تمنع التصحيح المفرط وأذية الميالين التناضحية.',
          },
        },
        {
          id: 'b',
          label: {
            en: 'Used for routine maintenance hydration; rapid correction causes hypoglycemia',
            ar: 'يُستخدم للإماهة الصائنة الروتينية؛ والتصحيح السريع يسبب نقص سكر الدم',
          },
          feedback: {
            en: 'Incorrect. 3% NaCl is never a routine maintenance fluid, and the major neurological risk is osmotic demyelination.',
            ar: 'غير صحيح. لا يُستخدم 3% NaCl كمحلول صائن روتيني، والخطر العصبي هو انحلال الميالين التناضحي.',
          },
        },
        {
          id: 'c',
          label: {
            en: 'Used in DKA maintenance; rapid correction causes acute hyperkalemia',
            ar: 'يُستخدم في الحماض الكيتوني؛ والتصحيح السريع يسبب فرط بوتاسيوم الدم',
          },
          feedback: {
            en: 'Incorrect. 3% NaCl is used in severe symptomatic hyponatremia and raised ICP, not routine DKA.',
            ar: 'غير صحيح. يُستخدم لارتفاع التوتر القحفي ونقص الصوديوم العرضي الشديد.',
          },
        },
        {
          id: 'd',
          label: {
            en: 'Used for massive GI hemorrhage; rapid correction causes anaphylaxis',
            ar: 'يُستخدم للنزف الهضمي الهائل؛ والتصحيح السريع يسبب صدمة تأقية',
          },
          feedback: {
            en: 'Incorrect. Blood products and balanced crystalloids treat hemorrhage.',
            ar: 'غير صحيح. النزف يعالج بمشتقات الدم والبلورانيات المتوازنة.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Protect airway and administer 3% NaCl bolus (100–150 mL IV over 10–20 min; repeat up to 2–3× if seizures persist) under ICU/ER monitoring.',
          'Target an acute initial rise of 4–6 mEq/L to relieve brain edema, then slow down.',
          'Check serum Na⁺ every 2 hours and cap total 24-hour increase (≤8–10 mEq/L in chronic/uncertain duration).',
        ],
        ar: [
          'حماية الطريق الهوائي وإعطاء بلعة 3% NaCl (100–150 مل خلال 10–20 دقيقة) تحت مراقبة لصيقة.',
          'استهدف رفع الصوديوم بمقدار 4–6 مك/ل مبدئياً لإيقاف الوذمة الدماغية ثم أبطئ.',
          'افحص صوديوم المصل كل ساعتين ولا تتجاوز زيادة 8–10 مك/ل خلال 24 ساعة.',
        ],
      },
      whyThisFluid: {
        en: [
          '3% NaCl (Na⁺ 513 mEq/L, Cl⁻ 513 mEq/L, ~1026 mOsm/L) creates an immediate osmotic gradient pulling water out of swollen neurons.',
          'Also utilized in selected raised ICP / herniation emergencies.',
        ],
        ar: [
          '3% NaCl (صوديوم 513، أسمولية ~1026) يولّد مدروجاً تناضحياً فورياً يسحب الماء من الخلايا الدماغية المتورمة.',
          'يُستخدم أيضاً في حالات مختارة من ارتفاع التوتر القحفي الحاد.',
        ],
      },
      whyNotOthers: {
        en: [
          'D5W and hypotonic fluids worsen cerebral edema and risk fatal herniation.',
          '0.9% NaCl and RL act too slowly in active hyponatremic seizures.',
        ],
        ar: [
          'D5W والسوائل منخفضة التوتر تفاقم الوذمة الدماغية وتهدد بالانفتاق.',
          '0.9% NaCl ورينغر لاكتات بطيئان جداً أثناء الاختلاجات.',
        ],
      },
      pitfalls: {
        en: [
          'Over-correction (>8–10 mEq/L in 24h) risks Osmotic Demyelination Syndrome (ODS / locked-in state).',
          'Watch for sudden water diuresis (aquaresis) causing rapid spontaneous Na⁺ spike once ADH shuts off.',
        ],
        ar: [
          'التصحيح السريع (>8–10 مك/ل خلال 24 ساعة) يسبب متلازمة انحلال الميالين التناضحي.',
          'راقب الإدرار المائي المفاجئ الذي قد يرفع الصوديوم بسرعة تلقائياً.',
        ],
      },
    },
  },

  // CASE 6 - Ringer's Lactate in Burns
  {
    id: 'case-6',
    number: 6,
    fluidCategory: 'crystalloids',
    fluidTag: { en: "Ringer's Lactate", ar: 'رينغر لاكتات' },
    setting: 'ER',
    difficulty: 'Medium',
    title: {
      en: 'Major Thermal Burns (25% TBSA) Resuscitation',
      ar: 'إنعاش حروق حرارية واسعة (25% من مساحة الجسم)',
    },
    subtitle: {
      en: 'Balanced crystalloid resuscitation for burn capillary leak',
      ar: 'الإنعاش بالبلورانيات المتوازنة في تسرب الشعيرات بالحروق',
    },
    scene: {
      presentation: {
        en: 'A 30-year-old man (75 kg) arrives in the ER 3 hours after sustaining 25% total body surface area (TBSA) partial- and full-thickness thermal burns. He is hypotensive, tachycardic, and in severe pain.',
        ar: 'شاب بعمر 30 عاماً (75 كغ) يصل الطوارئ بعد 3 ساعات من إصابته بحروق حرارية بنسبة 25% من مساحة سطح الجسم. يعاني من هبوط ضغط وتسرع قلب وألم شديد.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '88/56', unit: 'mmHg', status: 'critical' },
        { label: { en: 'HR', ar: 'النبض' }, value: '126', unit: 'bpm', status: 'critical' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '36.3', unit: '°C', status: 'warning' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '97', unit: '%', status: 'normal' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '136', unit: 'mEq/L', reference: '135–145', flag: 'normal' },
        { name: { en: 'Serum K⁺', ar: 'بوتاسيوم المصل' }, value: '4.3', unit: 'mEq/L', reference: '3.5–5.0', flag: 'normal' },
        { name: { en: 'Lactate', ar: 'اللاكتات' }, value: '3.8', unit: 'mmol/L', reference: '<2.0', flag: 'high' },
        { name: { en: 'Hct', ar: 'الهيماتوكريت' }, value: '52', unit: '%', reference: '40–50', flag: 'high' },
      ],
    },
    question1: {
      prompt: {
        en: 'Which IV fluid is the guideline-preferred choice for initial burn resuscitation?',
        ar: 'ما السائل الوريدي المفضل حسب الإرشادات للإنعاش الأولي في الحروق الواسعة؟',
      },
      options: [
        {
          id: 'a',
          label: { en: "Ringer's Lactate (Balanced Crystalloid)", ar: 'رينغر لاكتات (بلوراني متوازن)' },
          feedback: {
            en: "Correct. Ringer's Lactate replaces isotonic burn losses with lower chloride (109 mEq/L vs 154 in NS) and contains lactate (28 mEq/L) metabolized to bicarbonate, preventing hyperchloremic acidosis during large-volume burn resuscitation.",
            ar: 'صحيح. يعوض رينغر لاكتات فقدان السوائل متساوية التوتر بكلور أقل (109 مقابل 154) ولاكتات يتحول لبيكربونات مما يمنع الحماض مفرط الكلور.',
          },
        },
        {
          id: 'b',
          label: { en: 'Normal Saline (0.9% NaCl) exclusively at 8–10 L', ar: 'محلول ملحي 0.9% NaCl حصراً بكمية 8–10 لترات' },
          feedback: {
            en: 'Suboptimal. Massive 0.9% NaCl volumes cause severe hyperchloremic metabolic acidosis and increase AKI risk.',
            ar: 'غير أمثل. الكميات الهائلة من 0.9% NaCl تسبب حماضاً استقلابياً مفرط الكلور وتزيد خطر الأذية الكلوية.',
          },
        },
        {
          id: 'c',
          label: { en: 'D5W', ar: 'D5W' },
          feedback: {
            en: 'Incorrect. D5W provides free water that leaves the intravascular compartment and causes hyponatremia and edema.',
            ar: 'غير صحيح. D5W يخرج من الأوعية الدموية ولا يعالج صدمة الحروق.',
          },
        },
        {
          id: 'd',
          label: { en: 'HES 6% in the first 3 hours', ar: 'HES 6% في الساعات الثلاث الأولى' },
          feedback: {
            en: 'Incorrect. Colloids leak through damaged burn capillaries early on, and HES carries major nephrotoxicity.',
            ar: 'غير صحيح. تتسرب الغروانيات باكراً عبر شعيرات الحروق المتأذية، كما يسبب HES سمية كلوية.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: "How is the lactate in Ringer's Lactate handled by the body, and in which patients is RL used with caution?",
        ar: 'كيف يتعامل الجسم مع اللاكتات في رينغر لاكتات، وما الحالات التي تستدعي الحذر عند استخدامه؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Lactate is metabolized to bicarbonate by the liver; use caution in severe renal impairment (contains K⁺ 4 mEq/L) and severe hepatic failure',
            ar: 'يُستقلب اللاكتات إلى بيكربونات في الكبد؛ يُستعمل بحذر في القصور الكلوي الشديد (يحوي بوتاسيوم 4 مك/ل) والقصور الكبدي الشديد',
          },
          feedback: {
            en: 'Correct. Hepatic metabolism converts lactate to HCO₃⁻; severe liver failure impairs this conversion, and severe renal failure/hyperkalemia requires caution due to K⁺ 4 mEq/L.',
            ar: 'صحيح. يحوّل الكبد اللاكتات إلى بيكربونات؛ وفي القصور الكبدي الشديد تضعف هذه العملية، وفي القصور الكلوي الشديد نراقب البوتاسيوم (4 مك/ل).',
          },
        },
        {
          id: 'b',
          label: { en: 'Lactate worsens lactic acidosis directly and contains zero potassium', ar: 'اللاكتات يفاقم الحماض اللبني مباشرة ويخلو من البوتاسيوم' },
          feedback: {
            en: 'Incorrect. Sodium lactate in RL acts as a buffer (converted to bicarbonate), and RL contains 4 mEq/L K⁺.',
            ar: 'غير صحيح. لاكتات الصوديوم يعمل كدارئ يتحول لبيكربونات، ويحتوي المحلول على 4 مك/ل بوتاسيوم.',
          },
        },
        {
          id: 'c',
          label: { en: 'Lactate is excreted unchanged in urine; avoid in mild fever', ar: 'يُطرح اللاكتات دون تغيير بالبول؛ يُتجنب في الحمى الخفيفة' },
          feedback: {
            en: 'Incorrect. It is hepatically metabolized to bicarbonate.',
            ar: 'غير صحيح. يُستقلب كبدياً إلى بيكربونات.',
          },
        },
        {
          id: 'd',
          label: { en: 'RL contains 154 mEq/L chloride and 513 mEq/L sodium', ar: 'يحتوي رينغر لاكتات على 154 كلور و513 صوديوم' },
          feedback: {
            en: 'Incorrect. RL has Na⁺ 130, Cl⁻ 109, K⁺ 4, Ca²⁺ 3, Lactate 28 mEq/L (osmolarity 272 mOsm/L).',
            ar: 'غير صحيح. تركيبته: صوديوم 130، كلور 109، بوتاسيوم 4، كالسيوم 3، لاكتات 28.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Assess airway (inhalation injury) and start Ringer’s Lactate guided by burn formula (e.g., Parkland: 4 mL × kg × %TBSA, half in first 8h from burn time; remember he is already 3h post-burn).',
          'Titrate infusion strictly to urine output target (0.5 mL/kg/hr in adults) to avoid fluid creep.',
        ],
        ar: [
          'تقييم الطريق الهوائي والبدء برينغر لاكتات وفق معادلات الحروق مع احتساب الساعات الثلاث المنقضية.',
          'معايرة معدل التسريب حسب الصادر البولي (0.5 مل/كغ/ساعة عند البالغين) لتجنب فرط السوائل.',
        ],
      },
      whyThisFluid: {
        en: [
          "Composition per L: Na⁺ 130, Cl⁻ 109, K⁺ 4, Ca²⁺ 3, Lactate 28 mEq/L (272 mOsm/L).",
          'Balanced electrolyte profile avoids hyperchloremic acidosis during massive volume resuscitation.',
        ],
        ar: [
          'التركيب لكل لتر: صوديوم 130، كلور 109، بوتاسيوم 4، كالسيوم 3، لاكتات 28 مك/ل (272 ملي أسمول/ل).',
          'متوازن الشوارد ويقلل خطر الحماض مفرط الكلور عند إعطاء كميات كبيرة.',
        ],
      },
      whyNotOthers: {
        en: [
          '0.9% NaCl causes hyperchloremic acidosis in large burn volumes.',
          'D5W causes hyponatremia and fails to expand ECF.',
        ],
        ar: [
          '0.9% NaCl يسبب حماضاً مفرط الكلور في الكميات الكبيرة.',
          'D5W يسبب نقص الصوديوم ولا يوسع الحيز خارج الخلوي.',
        ],
      },
      pitfalls: {
        en: [
          'Caution in severe renal failure/hyperkalemia (contains K⁺ 4 mEq/L) and severe hepatic failure (impaired lactate clearance).',
          'Do not mix RL in the same line with packed RBCs (calcium 3 mEq/L can cause clotting with citrate).',
        ],
        ar: [
          'الحذر في القصور الكلوي الشديد (يحوي بوتاسيوم 4) والقصور الكبدي الشديد.',
          'لا يُمزج مع كريات الدم الحمراء بنفس الخط الوريدي (الكالسيوم قد يسبب تخثر الدم).',
        ],
      },
    },
  },

  // CASE 7 - Initial Resuscitation / Surgery
  {
    id: 'case-7',
    number: 7,
    fluidCategory: 'crystalloids',
    fluidTag: { en: "Ringer's Lactate", ar: 'رينغر لاكتات' },
    setting: 'ER',
    settingLabel: { en: 'ER → OR', ar: 'طوارئ ← عمليات' },
    difficulty: 'Easy',
    title: {
      en: 'Abdominal Trauma Heading to Operating Room',
      ar: 'رض بطني متجه لغرفة العمليات',
    },
    subtitle: {
      en: 'Initial resuscitation fluid in surgical isotonic losses',
      ar: 'السائل المفضل للإنعاش الأولي وتعويض الخسائر الجراحية متساوية التوتر',
    },
    scene: {
      presentation: {
        en: 'A 34-year-old trauma patient with blunt abdominal injury and ongoing third-space/isotonic fluid losses is being stabilized in the ER prior to urgent laparotomy in the operating room.',
        ar: 'مريض رضوض بعمر 34 عاماً مصاب برض بطني كليل مع خسائر سوائل متساوية التوتر مستمرة، يتم تثبيته في الطوارئ قبل نقله لفتح البطن الإسعافي.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '94/60', unit: 'mmHg', status: 'warning' },
        { label: { en: 'HR', ar: 'النبض' }, value: '114', unit: 'bpm', status: 'warning' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '36.7', unit: '°C', status: 'normal' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '98', unit: '%', status: 'normal' },
      ],
      labs: [
        { name: { en: 'Hemoglobin', ar: 'الهيموغلوبين' }, value: '11.4', unit: 'g/dL', reference: '13.5–17.5', flag: 'low' },
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '139', unit: 'mEq/L', reference: '135–145', flag: 'normal' },
        { name: { en: 'Serum K⁺', ar: 'بوتاسيوم المصل' }, value: '4.0', unit: 'mEq/L', reference: '3.5–5.0', flag: 'normal' },
        { name: { en: 'Lactate', ar: 'اللاكتات' }, value: '2.7', unit: 'mmol/L', reference: '<2.0', flag: 'high' },
      ],
    },
    question1: {
      prompt: {
        en: 'Which fluid is commonly preferred for initial resuscitation and perioperative isotonic losses here?',
        ar: 'ما السائل المفضل عادةً للإنعاش الأولي وتعويض الخسائر الجراحية متساوية التوتر هنا؟',
      },
      options: [
        {
          id: 'a',
          label: { en: "Ringer's Lactate (Balanced Crystalloid)", ar: 'رينغر لاكتات (بلوراني متوازن)' },
          feedback: {
            en: "Correct. Ringer's Lactate is the preferred balanced crystalloid for trauma/perioperative isotonic losses—widely available, low cost, and avoids hyperchloremic acidosis.",
            ar: 'صحيح. رينغر لاكتات هو البلوراني المتوازن المفضل للخسائر الجراحية والرضوض—متوفر، منخفض التكلفة، ويتجنب الحماض مفرط الكلور.',
          },
        },
        {
          id: 'b',
          label: { en: 'Albumin 5% as first-line over crystalloids', ar: 'ألبومين 5% كخط أول بدلاً من البلورانيات' },
          feedback: {
            en: 'Incorrect. Large trials show no consistent survival advantage for routine colloid use over crystalloids, at much higher cost.',
            ar: 'غير صحيح. لا توجد ميزة بقاء ثابتة للغروانيات الروتينية على البلورانيات، مع تكلفة أعلى بكثير.',
          },
        },
        {
          id: 'c',
          label: { en: 'D5W', ar: 'D5W' },
          feedback: {
            en: 'Incorrect. D5W does not sustain intravascular volume and risks perioperative hyponatremia.',
            ar: 'غير صحيح. D5W لا يحافظ على الحجم الوعائي.',
          },
        },
        {
          id: 'd',
          label: { en: '0.45% NaCl', ar: '0.45% NaCl' },
          feedback: {
            en: 'Incorrect. Hypotonic fluids are contraindicated for acute trauma/surgical volume resuscitation.',
            ar: 'غير صحيح. المحاليل منخفضة التوتر غير صالحة لإنعاش الرضوض.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'Why are balanced crystalloids preferred over routine colloids for initial surgical/trauma resuscitation?',
        ar: 'لماذا تُفضل البلورانيات المتوازنة على الغروانيات الروتينية في الإنعاش الجراحي والرضي الأولي؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Low cost, immediate availability, and no consistent survival advantage for routine colloid use',
            ar: 'انخفاض التكلفة، التوفر الواسع، وعدم وجود ميزة بقاء ثابتة للاستخدام الروتيني للغروانيات',
          },
          feedback: {
            en: 'Correct. Balanced crystalloids match clinical survival outcomes of routine colloids without cost or synthetic colloid toxicities (unless specific blood/albumin indications exist).',
            ar: 'صحيح. تحقق البلورانيات المتوازنة نتائج بقاء مكافئة بتكلفة أقل ودون سميات الغروانيات الصناعية.',
          },
        },
        {
          id: 'b',
          label: { en: 'Crystalloids remain 100% intravascular forever', ar: 'تبقى البلورانيات 100% داخل الأوعية للأبد' },
          feedback: {
            en: 'Incorrect. Only ~25% of isotonic crystalloid stays intravascular.',
            ar: 'غير صحيح. ~25% فقط يبقى داخل الأوعية.',
          },
        },
        {
          id: 'c',
          label: { en: 'Crystalloids carry hemoglobin for oxygen delivery', ar: 'تحمل البلورانيات هيموغلوبين لنقل الأكسجين' },
          feedback: {
            en: 'Incorrect. Only RBC products restore hemoglobin.',
            ar: 'غير صحيح. فقط كريات الدم الحمراء تنقل الأكسجين.',
          },
        },
        {
          id: 'd',
          label: { en: 'Colloids are contraindicated in all ICU patients', ar: 'الغروانيات ممنوعة تماماً في كل مرضى العناية' },
          feedback: {
            en: 'Incorrect. Specific colloids (like albumin in cirrhosis/SBP/paracentesis) have clear evidence-based roles, just not routine superiority over crystalloids in initial resuscitation.',
            ar: 'غير صحيح. للألبومين استطبابات مثبتة نوعية، لكنه لا يتفوق روتينياً كخيار أول في الإنعاش الأولي.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Start warmed balanced crystalloid (Ringer’s Lactate) via two large-bore IVs; keep type & crossmatch ready if ongoing hemorrhage drops Hb.',
          'Avoid excessive crystalloid dilution—escalate early to blood products if hemorrhagic shock progresses.',
        ],
        ar: [
          'ابدأ برينغر لاكتات مدفأ عبر خطين وريديين واسعين؛ حضّر التصالب الدموي تحسباً للنزف.',
          'تجنب تمديد الدم المفرط وانتقل باكراً لمشتقات الدم إذا استمرت صدمة النزف.',
        ],
      },
      whyThisFluid: {
        en: [
          'Balanced crystalloid composition mirrors plasma closely, is inexpensive, widely stocked, and avoids hyperchloremic acidosis.',
        ],
        ar: [
          'تركيبته المتوازنة تقارب البلازما، رخيص ومتوفر، ويقلل خطر الحماض مفرط الكلور.',
        ],
      },
      whyNotOthers: {
        en: [
          'Routine colloids show no consistent survival benefit over crystalloids for initial trauma resuscitation.',
          'Avoid RL in severe head trauma with cerebral edema if hyperosmolar/0.9% NaCl is specifically mandated by local neurotrauma protocol.',
        ],
        ar: [
          'الغروانيات الروتينية لا تقدم ميزة بقاء ثابتة في الإنعاش الأولي.',
          'تنبيه: في رضوض الرأس الشديدة يُفضل المحلول الملحي 0.9% وفق بعض بروتوكولات الجراحة العصبية لأن رينغر لاكتات أقل أسمولية قليلاً.',
        ],
      },
      pitfalls: {
        en: [
          'Over-resuscitation with crystalloids alone in active bleeding causes dilutional coagulopathy and hypothermia.',
        ],
        ar: [
          'الإفراط بالبلورانيات وحدها أثناء النزف الفعال يسبب اعتلال التخثر التمديدي وانخفاض الحرارة.',
        ],
      },
    },
  },

  // CASE 8 - Albumin 25%
  {
    id: 'case-8',
    number: 8,
    fluidCategory: 'colloids',
    fluidTag: { en: 'Albumin 25%', ar: 'ألبومين 25%' },
    setting: 'ICU',
    difficulty: 'Hard',
    title: {
      en: 'Cirrhosis Post Large-Volume Paracentesis (6 L)',
      ar: 'تشمع كبد بعد بزل حبن كبير الحجم (6 لترات)',
    },
    subtitle: {
      en: 'Preventing paracentesis-induced circulatory dysfunction with hyperoncotic albumin',
      ar: 'الوقاية من اضطراب الدوران التالي للبزل باستخدام الألبومين مفرط الضغط الغرواني',
    },
    scene: {
      presentation: {
        en: 'A 52-year-old man with decompensated cirrhosis and tense ascites is in the ICU immediately after a 6-liter large-volume paracentesis. His blood pressure is trending downward.',
        ar: 'رجل بعمر 52 عاماً مصاب بتشمع كبد غير معاوض وحبن موتر، في العناية المركزة مباشرة بعد بزل 6 لترات من سائل الحبن، ويُظهر اتجاهاً لهبوط الضغط.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '96/58', unit: 'mmHg', status: 'warning' },
        { label: { en: 'HR', ar: 'النبض' }, value: '104', unit: 'bpm', status: 'warning' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '36.9', unit: '°C', status: 'normal' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '96', unit: '%', status: 'normal' },
      ],
      labs: [
        { name: { en: 'Albumin', ar: 'الألبومين' }, value: '2.1', unit: 'g/dL', reference: '3.5–5.0', flag: 'low' },
        { name: { en: 'Creatinine', ar: 'الكرياتينين' }, value: '1.4', unit: 'mg/dL', reference: '0.7–1.2', flag: 'high' },
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '130', unit: 'mEq/L', reference: '135–145', flag: 'low' },
        { name: { en: 'INR', ar: 'INR' }, value: '1.8', unit: '', reference: '0.9–1.1', flag: 'high' },
      ],
    },
    question1: {
      prompt: {
        en: 'Following a 6 L paracentesis in cirrhosis, which fluid is specifically indicated to prevent circulatory dysfunction and AKI?',
        ar: 'بعد بزل 6 لترات من الحبن لدى مريض تشمع كبد، ما السائل المستطب نوعياً للوقاية من اضطراب الدوران والأذية الكلوية؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'Albumin 25% (Hyperoncotic Albumin)', ar: 'ألبومين 25% (مفرط الضغط الغرواني)' },
          feedback: {
            en: 'Correct. For paracentesis >5 L, hyperoncotic Albumin 25% (typically 6–8 g per liter removed) expands intravascular oncotic pressure without flooding the patient with sodium and free fluid.',
            ar: 'صحيح. عند بزل أكثر من 5 لترات يُعطى الألبومين 25% (عادة 6–8 غ لكل لتر مبزول) لرفع الضغط الأونكوتي داخل الأوعية دون إغراق المريض بالصوديوم والسوائل.',
          },
        },
        {
          id: 'b',
          label: { en: 'D5W 2 L', ar: 'D5W بمقدار 2 لتر' },
          feedback: {
            en: 'Incorrect. D5W worsens hyponatremia (Na⁺ 130) and rapidly re-accumulates in ascites without restoring effective circulating volume.',
            ar: 'غير صحيح. يفاقم D5W نقص الصوديوم ويتسرب سريعاً دون حفظ الحجم الوعائي الفعال.',
          },
        },
        {
          id: 'c',
          label: { en: 'HES 6%', ar: 'HES 6%' },
          feedback: {
            en: 'Unsafe. HES increases AKI and bleeding risks in cirrhotic patients.',
            ar: 'غير آمن. يرفع HES خطر الأذية الكلوية والنزف في مرضى التشمع.',
          },
        },
        {
          id: 'd',
          label: { en: '3% NaCl', ar: '3% NaCl' },
          feedback: {
            en: 'Incorrect. Hypertonic saline does not replace post-paracentesis oncotic loss and risks rapid fluid/sodium overload.',
            ar: 'غير صحيح. لا يعوض النقص الأونكوتي بعد البزل.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'Which statement accurately summarizes evidence-based indications vs misuse of Albumin 25%?',
        ar: 'أي عبارة تلخص بدقة الاستطبابات المثبتة مقابل سوء استخدام الألبومين 25%؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Indicated in large-volume paracentesis, SBP, hepatorenal syndrome (combination therapy), and refractory shock; NOT routine for malnutrition hypoalbuminemia',
            ar: 'مستطب في البزل الكبير، التهاب الصفاق الجرثومي العفوي، المتلازمة الكبدية الكلوية، والصدمة المعندة؛ ولا يُعطى روتينياً لنقص الألبومين الغذائي',
          },
          feedback: {
            en: 'Correct. Albumin 25% has clear mortality/renal benefits in cirrhosis complications (LVP >5 L, SBP, HRS with vasoconstrictors) and plasmapheresis/selected volume expansion, but is NOT a nutritional supplement.',
            ar: 'صحيح. له فائدة مثبتة في مضاعفات التشمع (البزل الكبير، SBP، المتلازمة الكبدية الكلوية مع مقبضات الأوعية)، وليس مكملاً غذائياً.',
          },
        },
        {
          id: 'b',
          label: {
            en: 'Should be infused daily to normalize serum albumin in all malnourished patients',
            ar: 'يُعطى يومياً لتطبيع ألبومين المصل لدى جميع مرضى سوء التغذية',
          },
          feedback: {
            en: 'Incorrect. Infusing albumin solely for nutritional hypoalbuminemia shows no clinical benefit and wastes costly resources.',
            ar: 'غير صحيح. إعطاء الألبومين لنقص الألبومين الغذائي لا يفيد سريرياً.',
          },
        },
        {
          id: 'c',
          label: { en: 'First-line treatment for hypernatremia', ar: 'علاج خط أول لفرط صوديوم الدم' },
          feedback: {
            en: 'Incorrect. Free water (D5W) treats hypernatremia.',
            ar: 'غير صحيح. الماء الحر (D5W) يعالج فرط الصوديوم.',
          },
        },
        {
          id: 'd',
          label: { en: 'Contains clotting factors to reverse warfarin', ar: 'يحتوي عوامل تخثر لعكس الوارفارين' },
          feedback: {
            en: 'Incorrect. FFP/PCC reverses warfarin, not albumin.',
            ar: 'غير صحيح. البلازما الطازجة المجمدة هي التي تحوي عوامل التخثر.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Administer Albumin 25% (6–8 g per liter of ascites removed when >5 L drained).',
          'Monitor blood pressure, renal function (Cr), electrolytes, and urine output over the next 24–48 hours.',
        ],
        ar: [
          'إعطاء ألبومين 25% (6–8 غ لكل لتر مبزول عند بزل >5 لتر).',
          'مراقبة الضغط الدموي ووظائف الكلى والشوارد والصادر البولي خلال 24–48 ساعة.',
        ],
      },
      whyThisFluid: {
        en: [
          'Hyperoncotic 25% albumin restores effective arterial blood volume and prevents post-paracentesis circulatory dysfunction (PICD) with minimal sodium/water load.',
          'Also proven in spontaneous bacterial peritonitis (SBP) and hepatorenal syndrome (combined with terlipressin/norepinephrine).',
        ],
        ar: [
          'يرفع الألبومين 25% مفرط الضغط الغرواني الحجم الشرياني الفعال ويمنع اضطراب الدوران بعد البزل بأقل عبء مائي/ملحي.',
          'له دور مثبت أيضاً في SBP والمتلازمة الكبدية الكلوية مع المقبضات الوعائية.',
        ],
      },
      whyNotOthers: {
        en: [
          'Large crystalloid infusions rapidly leak into the peritoneal cavity in portal hypertension.',
          'Synthetic colloids (HES/Dextran) harm renal function and coagulation in cirrhosis.',
        ],
        ar: [
          'البلورانيات تتسرب سريعاً لتجويف الصفاق في فرط التوتر البابي.',
          'الغروانيات الصناعية تؤذي الكلية والتخثر في التشمع.',
        ],
      },
      pitfalls: {
        en: [
          'Using albumin routinely to "treat a lab number" in malnutrition hypoalbuminemia.',
          'Infusing 25% albumin rapidly in patients with underlying heart failure (can trigger acute pulmonary edema).',
        ],
        ar: [
          'استخدام الألبومين روتينياً لعلاج نقص الألبومين الناتج عن سوء التغذية.',
          'التسريب السريع للألبومين 25% لدى مرضى قصور القلب قد يحرض وذمة رئة.',
        ],
      },
    },
  },

  // CASE 9 - Albumin 5%
  {
    id: 'case-9',
    number: 9,
    fluidCategory: 'colloids',
    fluidTag: { en: 'Albumin 5%', ar: 'ألبومين 5%' },
    setting: 'ICU',
    difficulty: 'Medium',
    title: {
      en: 'Refractory Intravascular Depletion in the ICU',
      ar: 'نقص الحجم الوعائي المعند في العناية المركزة',
    },
    subtitle: {
      en: 'Iso-oncotic 1:1 plasma expansion when crystalloids alone fall short',
      ar: 'توسيع البلازما متساوي الضغط الغرواني بنسبة 1:1 عند عدم كفاية البلورانيات',
    },
    scene: {
      presentation: {
        en: 'A 60-year-old post-operative ICU patient remains hypotensive with persistent intravascular volume depletion (low CVP/collapsing IVC) despite already receiving 3.5 L of balanced crystalloids, and tissue edema is worsening.',
        ar: 'مريض بعمر 60 عاماً في العناية المركزة بعد الجراحة، لا يزال يعاني من هبوط ضغط ونقص حجم وعائي رغم تلقيه 3.5 لتر من البلورانيات المتوازنة، مع تزايد الوذمة النسيجية.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '86/52', unit: 'mmHg', status: 'critical' },
        { label: { en: 'HR', ar: 'النبض' }, value: '116', unit: 'bpm', status: 'critical' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '37.3', unit: '°C', status: 'normal' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '94', unit: '%', status: 'warning' },
      ],
      labs: [
        { name: { en: 'Albumin', ar: 'الألبومين' }, value: '2.0', unit: 'g/dL', reference: '3.5–5.0', flag: 'low' },
        { name: { en: 'Hemoglobin', ar: 'الهيموغلوبين' }, value: '10.6', unit: 'g/dL', reference: '13.5–17.5', flag: 'low' },
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '138', unit: 'mEq/L', reference: '135–145', flag: 'normal' },
        { name: { en: 'Lactate', ar: 'اللاكتات' }, value: '3.1', unit: 'mmol/L', reference: '<2.0', flag: 'high' },
      ],
    },
    question1: {
      prompt: {
        en: 'Which colloid retains fluid directly inside the vascular space (~1000 mL per 1 L) to expand plasma volume here?',
        ar: 'أي محلول غرواني يحتفظ بالسائل مباشرة داخل الحيز الوعائي (~1000 مل لكل لتر) لتوسيع حجم البلازما هنا؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'Albumin 5% (Iso-oncotic Albumin)', ar: 'ألبومين 5% (متساوي الضغط الغرواني)' },
          feedback: {
            en: 'Correct. Albumin 5% is iso-oncotic with human plasma—1 L remains intravascular (~1000 mL plasma expansion) without worsening interstitial edema as rapidly as further large crystalloid boluses.',
            ar: 'صحيح. الألبومين 5% متساوي الضغط الغرواني مع البلازما—يبقى اللتر منه داخل الأوعية لتوسيع البلازما 1:1 دون زيادة الوذمة الخلالية بالقدر ذاته.',
          },
        },
        {
          id: 'b',
          label: { en: 'D5W 1000 mL', ar: 'D5W بمقدار 1000 مل' },
          feedback: {
            en: 'Incorrect. Only 84 mL of 1 L D5W stays intravascular.',
            ar: 'غير صحيح. 84 مل فقط من D5W تبقى داخل الأوعية.',
          },
        },
        {
          id: 'c',
          label: { en: 'HES 6%', ar: 'HES 6%' },
          feedback: {
            en: 'Unsafe. HES is restricted in critically ill ICU patients due to AKI and coagulopathy.',
            ar: 'غير آمن. مقيد في مرضى العناية بسبب السمية الكلوية واضطراب التخثر.',
          },
        },
        {
          id: 'd',
          label: { en: '0.45% NaCl', ar: '0.45% NaCl' },
          feedback: {
            en: 'Incorrect. Hypotonic fluid shifts intracellularly and worsens hypotension.',
            ar: 'غير صحيح. المحلول منخفض التوتر يفاقم هبوط الضغط.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'What is the essential physiological difference between Albumin 5% and Albumin 25%?',
        ar: 'ما الفرق الفيزيولوجي الجوهري بين ألبومين 5% وألبومين 25%؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: '5% is iso-oncotic (direct 1:1 intravascular volume replacement); 25% is hyperoncotic (draws interstitial fluid into vessels using small volume)',
            ar: '5% متساوي الضغط الغرواني (تعويض وعائي مباشر 1:1)؛ و25% مفرط الضغط الغرواني (يسحب السوائل الخلالية لداخل الأوعية بحجم صغير)',
          },
          feedback: {
            en: 'Correct. Use 5% when you need to give intravascular volume directly; use 25% when the patient is volume/sodium-restricted or edematous (e.g., cirrhosis/ascites) and you want oncotic mobilization.',
            ar: 'صحيح. يُستخدم 5% عند الحاجة لتوسيع حجمي مباشر، و25% عند الرغبة بسحب السوائل الخلالية بحجم تسريب صغير.',
          },
        },
        {
          id: 'b',
          label: { en: '25% is hypotonic free water for hypernatremia', ar: '25% ماء حر منخفض التوتر لفرط الصوديوم' },
          feedback: {
            en: 'Incorrect. 25% is hyperoncotic, not free water.',
            ar: 'غير صحيح. 25% مفرط الضغط الغرواني وليس ماءً حراً.',
          },
        },
        {
          id: 'c',
          label: { en: '5% contains RBCs while 25% contains platelets', ar: '5% يحوي كريات حمراء و25% يحوي صفيحات' },
          feedback: {
            en: 'Incorrect. Both are purified human albumin solutions, not cellular blood products.',
            ar: 'غير صحيح. كلاهما محلول ألبومين بشري نقي.',
          },
        },
        {
          id: 'd',
          label: { en: 'There is no difference except bottle size', ar: 'لا فرق بينهما سوى حجم العبوة' },
          feedback: {
            en: 'Incorrect. Concentration (50 g/L vs 250 g/L) completely changes oncotic pull and volume kinetics.',
            ar: 'غير صحيح. التركيز (50 غ/ل مقابل 250 غ/ل) يغيّر التأثير الأونكوتي وحركية السوائل كلياً.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Reassess dynamic fluid responsiveness (pulse pressure variation, passive leg raise, bedside echo) before giving further boluses.',
          'Infuse Albumin 5% (250–500 mL) and monitor MAP, lactate clearance, and oxygenation; initiate vasopressors if distributive/vasoplegic shock persists.',
        ],
        ar: [
          'أعد تقييم الاستجابة للسوائل قبل إعطاء بلعات إضافية.',
          'سرّب ألبومين 5% (250–500 مل) وراقب الضغط المتوسط واللاكتات والأكسجة؛ وابدأ بمقبضات الأوعية إذا استمر هبوط الضغط.',
        ],
      },
      whyThisFluid: {
        en: [
          'Albumin 5% is iso-oncotic: 1 L expands the intravascular space by ~1000 mL vs ~248 mL for isotonic crystalloids.',
          'Useful when high crystalloid volumes have failed or tissue edema is escalating.',
        ],
        ar: [
          'ألبومين 5% متساوي الضغط الغرواني: 1 لتر يوسع الحيز الوعائي بنحو 1000 مل مقارنة بـ ~248 مل للبلورانيات.',
          'مفيد عند فشل الكميات الكبيرة من البلورانيات أو تفاقم الوذمة النسيجية.',
        ],
      },
      whyNotOthers: {
        en: [
          'Albumin 25% pulls fluid from an already depleted interstitium if given without adequate total body fluid.',
          'HES carries nephrotoxicity and bleeding risks.',
        ],
        ar: [
          'ألبومين 25% قد يسحب من خلال مستنزف أصلاً إذا لم يكن هناك فائض خلالي.',
          'HES يحمل خطر السمية الكلوية والنزف.',
        ],
      },
      pitfalls: {
        en: [
          'Avoid using Albumin 5% in traumatic brain injury (SAFE trial showed worse outcomes vs 0.9% NaCl in TBI).',
          'Always check hemoglobin—if Hb drops significantly, give Packed RBCs rather than albumin.',
        ],
        ar: [
          'تجنب الألبومين في إصابات الدماغ الرضية (TBI).',
          'راقب الهيموغلوبين دائماً؛ إذا انخفض بشدة فأعطِ كريات حمراء مكدسة.',
        ],
      },
    },
  },

  // CASE 10 - HES
  {
    id: 'case-10',
    number: 10,
    fluidCategory: 'colloids',
    fluidTag: { en: 'HES', ar: 'HES' },
    setting: 'ICU',
    difficulty: 'Hard',
    title: {
      en: 'Septic ICU Patient with Rising Creatinine After Colloid',
      ar: 'مريض إنتان بالعناية مع ارتفاع الكرياتينين بعد محلول غرواني',
    },
    subtitle: {
      en: 'Recognizing HES-induced nephrotoxicity and coagulopathy',
      ar: 'تمييز السمية الكلوية واعتلال التخثر المحدث بـ HES',
    },
    scene: {
      presentation: {
        en: 'A 65-year-old septic patient in the ICU received repeated infusions of a synthetic colloid yesterday for blood pressure support. Today his urine output has dropped and his serum creatinine jumped from 1.1 to 2.3 mg/dL alongside oozing from arterial line sites.',
        ar: 'مريض إنتان بعمر 65 عاماً في العناية المركزة تلقى بالأمس تسريبات متكررة من غرواني صناعي لدعم الضغط. اليوم تراجع الصادر البولي وارتفع الكرياتينين من 1.1 إلى 2.3 ملغ/دل مع نزّ دموي من موضع القثطار الشرياني.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '102/60', unit: 'mmHg', status: 'normal' },
        { label: { en: 'HR', ar: 'النبض' }, value: '104', unit: 'bpm', status: 'warning' },
        { label: { en: 'Urine Output', ar: 'الصادر البولي' }, value: '15', unit: 'mL/hr', status: 'critical' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '38.1', unit: '°C', status: 'warning' },
      ],
      labs: [
        { name: { en: 'Creatinine', ar: 'الكرياتينين' }, value: '2.3', unit: 'mg/dL', reference: 'Baseline 1.1', flag: 'critical' },
        { name: { en: 'Amylase', ar: 'الأميلاز' }, value: '215', unit: 'U/L', reference: '30–110', flag: 'high' },
        { name: { en: 'aPTT', ar: 'aPTT' }, value: '48', unit: 'sec', reference: '25–35', flag: 'high' },
        { name: { en: 'Platelets', ar: 'الصفيحات' }, value: '142', unit: '×10³/µL', reference: '150–400', flag: 'low' },
      ],
    },
    question1: {
      prompt: {
        en: 'Which synthetic colloid is the most likely cause of this acute kidney injury and bleeding tendency?',
        ar: 'أي محلول غرواني صناعي هو السبب الأرجح لهذه الأذية الكلوية الحادة والميل للنزف؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'HES (Hydroxyethyl Starch / Hetastarch / Tetrastarch)', ar: 'HES (هيدروكسي إيثيل النشا)' },
          feedback: {
            en: 'Correct. HES causes osmotic nephrosis / AKI—especially in sepsis and critically ill patients—along with impaired platelet function, factor VIII/vWF reduction, bleeding, and hyperamylasemia.',
            ar: 'صحيح. يسبب HES أذية كلوية حادة (خاصة في الإنتان ومرضى العناية)، واضطراب وظيفة الصفيحات والتخثر والنزف، وارتفاع أميلاز الدم.',
          },
        },
        {
          id: 'b',
          label: { en: "Ringer's Lactate", ar: 'رينغر لاكتات' },
          feedback: {
            en: "Incorrect. Ringer's Lactate is a balanced crystalloid associated with lower AKI rates than saline and does not cause hyperamylasemia or platelet dysfunction.",
            ar: 'غير صحيح. رينغر لاكتات بلوراني متوازن لا يسبب هذه المضاعفات.',
          },
        },
        {
          id: 'c',
          label: { en: 'Albumin 5%', ar: 'ألبومين 5%' },
          feedback: {
            en: 'Incorrect. Albumin 5% is a natural colloid and does not cause HES-type osmotic nephrotoxicity or hyperamylasemia.',
            ar: 'غير صحيح. الألبومين غرواني طبيعي لا يسبب هذه السمية الكلوية المميزة لـ HES.',
          },
        },
        {
          id: 'd',
          label: { en: 'D5W', ar: 'D5W' },
          feedback: {
            en: 'Incorrect. D5W is a crystalloid free-water solution, not a synthetic colloid.',
            ar: 'غير صحيح. D5W محلول بلوراني وليس غروانياً صناعياً.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'What is the full adverse-effect profile and current clinical status of HES in critical care?',
        ar: 'ما هي مجمل التأثيرات الجانبية لـ HES ووضعه السريري الحالي في العناية المركزة؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Nephrotoxicity (AKI/dialysis), coagulation abnormalities, impaired platelets, bleeding risk, hyperamylasemia; restricted in sepsis & critical care',
            ar: 'سمية كلوية، اضطرابات تخثر وضعف صفيحات وخطر نزف، وارتفاع أميلاز؛ ومقيّد أو محظور في الإنتان والعناية المركزة',
          },
          feedback: {
            en: 'Correct. Landmark ICU trials (6S, CHEST) proved increased renal replacement therapy and mortality/bleeding, leading regulatory bodies to restrict HES.',
            ar: 'صحيح. أثبتت التجارب السريرية الكبرى زيادة الحاجة للغسيل الكلوي والنزف في الإنتان، ما أدى لتقييد استخدامه بشدة.',
          },
        },
        {
          id: 'b',
          label: { en: 'Causes only mild hypernatremia; first-line in sepsis', ar: 'يسبب فقط فرط صوديوم خفيف؛ وهو خط أول في الإنتان' },
          feedback: {
            en: 'False. Surviving Sepsis guidelines strongly recommend AGAINST using HES in sepsis.',
            ar: 'خاطئ. توصي إرشادات الإنتان بعدم استخدام HES إطلاقاً في مرضى الإنتان.',
          },
        },
        {
          id: 'c',
          label: { en: 'Improves platelet aggregation and prevents GI bleeding', ar: 'يحسّن تجمع الصفيحات ويمنع النزف' },
          feedback: {
            en: 'False. HES coats platelets and lowers factor VIII/vWF, worsening bleeding.',
            ar: 'خاطئ. يضعف HES الصفيحات وعوامل التخثر ويزيد النزف.',
          },
        },
        {
          id: 'd',
          label: { en: 'Reduces serum amylase to zero', ar: 'يخفض أميلاز المصل إلى الصفر' },
          feedback: {
            en: 'False. HES complexes with amylase and slows its renal clearance, causing elevated serum amylase.',
            ar: 'خاطئ. يرتبط HES بالأميلاز ويبطئ طرحه فيسبب ارتفاع أميلاز الدم.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Discontinue HES immediately and switch resuscitation to balanced crystalloids (or albumin if colloid needed).',
          'Monitor serial creatinine, urine output, coagulation profile (PT/aPTT/fibrinogen), and bleeding sites.',
          'Evaluate need for renal replacement therapy if oliguric AKI progresses.',
        ],
        ar: [
          'أوقف HES فوراً واستبدله بالبلورانيات المتوازنة (أو الألبومين عند الحاجة لغرواني).',
          'راقب الكرياتينين والصادر البولي وفحوص التخثر ومواضع النزف.',
          'قيّم الحاجة للتحال الكلوي إذا تفاقم القصور الكلوي شحيح البول.',
        ],
      },
      whyThisFluid: {
        en: [
          'Identifying HES toxicity explains the classic triad in ICU: acute renal failure + coagulopathy/bleeding + asymptomatic hyperamylasemia.',
        ],
        ar: [
          'تمييز سمية HES يفسر الثلاثي الكلاسيكي: أذية كلوية حادة + اعتلال تخثر ونزف + ارتفاع أميلاز الدم.',
        ],
      },
      whyNotOthers: {
        en: [
          'Balanced crystalloids (RL) and Albumin (outside TBI) are far safer alternatives when volume expansion is required in sepsis.',
        ],
        ar: [
          'البلورانيات المتوازنة والألبومين بدائل أكثر أماناً بكثير عند الحاجة للتوسيع الحجمي في الإنتان.',
        ],
      },
      pitfalls: {
        en: [
          'Never use HES in septic shock, preexisting renal impairment, or coagulopathy.',
          'Do not misdiagnose HES-induced macroamylasemia/hyperamylasemia as acute pancreatitis without lipase confirmation.',
        ],
        ar: [
          'لا تستخدم HES في الصدمة الإنتانية أو القصور الكلوي أو اعتلال التخثر.',
          'لا تخلط بين ارتفاع الأميلاز المحدث بـ HES والتهاب البنكرياس الحاد دون فحص الليباز.',
        ],
      },
    },
  },

  // CASE 11 - Dextran
  {
    id: 'case-11',
    number: 11,
    fluidCategory: 'colloids',
    fluidTag: { en: 'Dextran 70', ar: 'ديكستران 70' },
    setting: 'ER',
    difficulty: 'Medium',
    title: {
      en: 'Acute Rash, Wheezing & Shock During Dextran Infusion',
      ar: 'طفح ووزيز وهبوط ضغط حاد أثناء تسريب ديكستران 70',
    },
    subtitle: {
      en: 'Emergency recognition of dextran anaphylaxis and adverse profile',
      ar: 'التعرف الإسعافي على صدمة الديكستران التأقية وتأثيراته الجانبية',
    },
    scene: {
      presentation: {
        en: 'Minutes after starting an infusion of Dextran 70 in the ER, a patient develops generalized urticarial rash, facial flushing, audible wheezing, and sudden hypotension.',
        ar: 'بعد دقائق من بدء تسريب ديكستران 70 في الطوارئ، يظهر لدى المريض طفح شروي معمم ووزيز صدري مسموع وهبوط ضغط مفاجئ.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '74/44', unit: 'mmHg', status: 'critical' },
        { label: { en: 'HR', ar: 'النبض' }, value: '134', unit: 'bpm', status: 'critical' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '87', unit: '%', status: 'critical' },
        { label: { en: 'RR', ar: 'التنفس' }, value: '28', unit: '/min', status: 'critical' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '139', unit: 'mEq/L', reference: '135–145', flag: 'normal' },
        { name: { en: 'Hb', ar: 'الهيموغلوبين' }, value: '12.5', unit: 'g/dL', reference: '13.5–17.5', flag: 'low' },
        { name: { en: 'Creatinine', ar: 'الكرياتينين' }, value: '1.1', unit: 'mg/dL', reference: '0.7–1.2', flag: 'normal' },
        { name: { en: 'Platelets', ar: 'الصفيحات' }, value: '195', unit: '×10³/µL', reference: '150–400', flag: 'normal' },
      ],
      alertNote: {
        en: 'ANAPHYLAXIS ALERT: Acute airway/circulatory compromise immediately after infusion onset.',
        ar: 'تنبيه صدمة تأقية: تدهور حاد في التنفس والدوران فور بدء التسريب.',
      },
    },
    question1: {
      prompt: {
        en: 'What is occurring and what is your immediate first action?',
        ar: 'ما الذي يحدث وما هو الإجراء الإسعافي الأولي الفوري؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Allergic/anaphylactic reaction to Dextran — stop infusion immediately and treat as anaphylaxis emergency (IM epinephrine, O₂, crystalloid)',
            ar: 'تفاعل تحسسي/تأقي تجاه الديكستران — إيقاف التسريب فوراً وعلاج التأق الإسعافي (إبينفرين عضلي، أكسجين، بلوراني)',
          },
          feedback: {
            en: 'Correct. Dextran can trigger severe IgG/immune-complex anaphylactoid reactions. Immediately stop the Dextran line, give IM epinephrine (0.3–0.5 mg), high-flow O₂, and crystalloid resuscitation.',
            ar: 'صحيح. يسبب الديكستران تفاعلات تأقية شديدة. أوقف التسريب فوراً، وأعطِ الإبينفرين العضلي والأكسجين والبلورانيات.',
          },
        },
        {
          id: 'b',
          label: { en: 'Slow the Dextran rate by half and continue observing', ar: 'تخفيف سرعة تسريب الديكستران للنصف والمراقبة' },
          feedback: {
            en: 'Lethal error. Continuing the offending allergen in anaphylactic shock can be fatal.',
            ar: 'خطأ قاتل. استمرار إعطاء المادة المحسسة أثناء الصدمة التأقية قد يؤدي للوفاة.',
          },
        },
        {
          id: 'c',
          label: { en: 'Give Albumin 25% without stopping Dextran', ar: 'إعطاء ألبومين 25% دون إيقاف الديكستران' },
          feedback: {
            en: 'Unsafe. The trigger infusion must be stopped immediately and epinephrine administered.',
            ar: 'غير آمن. يجب إيقاف الديكستران فوراً وإعطاء الإبينفرين.',
          },
        },
        {
          id: 'd',
          label: { en: 'Administer IV furosemide for volume overload', ar: 'إعطاء فوروسيميد وريدي لعلاج فرط الحجم' },
          feedback: {
            en: 'Dangerous. The patient is in distributive anaphylactic shock (BP 74/44), not pulmonary edema.',
            ar: 'خطير. المريض في صدمة تأقية توزيعية (الضغط 74/44) وليس في فرط حجم.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'Beyond anaphylaxis, what are the other classic adverse effects of Dextran 40/70?',
        ar: 'ما هي التأثيرات الجانبية الكلاسيكية الأخرى لديكستران 40/70 إضافةً للتحسس؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Coagulation disturbances (impaired platelet/factor activity) and renal complications (osmotic AKI)',
            ar: 'اضطرابات التخثر (تثبيط الصفيحات وعوامل التخثر) ومضاعفات كلوية (أذية كلوية حادة)',
          },
          feedback: {
            en: 'Correct. Dextran impairs platelet adhesiveness and clot stability (bleeding risk), causes osmotic tubular injury (especially Dextran 40 in dehydrated patients), and interferes with blood crossmatching.',
            ar: 'صحيح. يضعف الديكستران التصاق الصفيحات ويزيد النزف، ويسبب أذية أنبوبية كلوية، كما يتداخل مع فحوص التصالب الدموي.',
          },
        },
        {
          id: 'b',
          label: { en: 'Severe hyperkalemia and hypercalcemia', ar: 'فرط بوتاسيوم وكالسيوم الدم الشديد' },
          feedback: {
            en: 'Incorrect. Dextran does not directly load potassium or calcium.',
            ar: 'غير صحيح. لا يسبب الديكستران فرط بوتاسيوم أو كالسيوم.',
          },
        },
        {
          id: 'c',
          label: { en: 'Osmotic demyelination syndrome', ar: 'انحلال الميالين التناضحي' },
          feedback: {
            en: 'Incorrect. That occurs with rapid Na⁺ correction in chronic hyponatremia.',
            ar: 'غير صحيح. يحدث ذلك عند التصحيح السريع لنقص الصوديوم المزمن.',
          },
        },
        {
          id: 'd',
          label: { en: 'None — Dextran has zero systemic adverse effects', ar: 'لا توجد تأثيرات جانبية جهازية للديكستران' },
          feedback: {
            en: 'Incorrect. Its significant toxicity profile is why clinical use has declined sharply.',
            ar: 'غير صحيح. آثاره الجانبية هي السبب في تراجع استخدامه السريري.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'STOP the Dextran infusion immediately and disconnect the tubing.',
          'Administer Epinephrine 0.3–0.5 mg IM (anterolateral thigh), high-flow oxygen, and bronchodilator for wheezing.',
          'Give isotonic crystalloid bolus (0.9% NaCl or RL) and prepare H1/H2 blockers + corticosteroids as adjuncts.',
        ],
        ar: [
          'أوقف تسريب الديكستران فوراً وافصل الأنبوب.',
          'أعطِ إبينفرين 0.3–0.5 ملغ عضلياً مع أكسجين عالي التدفق وموسع قصبي للوزيز.',
          'أعطِ بلعة بلوراني متساوي التوتر ومضادات الهيستامين والستيروئيدات كعلاج مساعد.',
        ],
      },
      whyThisFluid: {
        en: [
          'Dextran hypersensitivity can occur even on first exposure due to cross-reacting antibodies; rapid recognition saves lives.',
        ],
        ar: [
          'قد يحدث التحسس للديكستران حتى في التعرض الأول بسبب أضداد متصالبة؛ والتمييز الفوري ينقذ الحياة.',
        ],
      },
      whyNotOthers: {
        en: [
          'Once anaphylaxis occurs, replace volume with crystalloids rather than synthetic colloids.',
        ],
        ar: [
          'عند حدوث التأق يجب التعويض بالبلورانيات وتجنب الغروانيات الصناعية.',
        ],
      },
      pitfalls: {
        en: [
          'Remember Dextran also causes coagulation defects, osmotic renal injury, and false blood crossmatching interference.',
          'Draw blood bank specimens BEFORE administering dextran if ever used.',
        ],
        ar: [
          'تذكر أن الديكستران يسبب اضطراب تخثر، وأذية كلوية، وتداخلاً مع تصالب الدم.',
          'اسحب عينات مصرف الدم قبل إعطاء الديكستران إن استُخدم.',
        ],
      },
    },
  },

  // CASE 12 - Packed RBCs
  {
    id: 'case-12',
    number: 12,
    fluidCategory: 'blood',
    fluidTag: { en: 'Packed RBCs', ar: 'كريات حمراء مكدسة' },
    setting: 'ER',
    difficulty: 'Easy',
    title: {
      en: 'Trauma Hemorrhage with Hemoglobin 6.2 g/dL',
      ar: 'نزف رضي مع هيموغلوبين 6.2 غ/دل',
    },
    subtitle: {
      en: 'Restoring oxygen-carrying capacity in acute blood loss',
      ar: 'استعادة قدرة نقل الأكسجين في النزف الحاد',
    },
    scene: {
      presentation: {
        en: 'A 28-year-old trauma patient arrives in the ER following a motor vehicle collision with pelvic/femoral bleeding. After 1 L of crystalloid, he remains tachycardic, pale, and dyspneic with poor tissue oxygen delivery.',
        ar: 'شاب بعمر 28 عاماً يصل الطوارئ بعد حادث سير مع نزف حوضي وفخذي. بعد لتر من البلوراني لا يزال متسرع القلب وشاحباً ومجهداً تنفسياً مع ضعف إيصال الأكسجين.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '84/50', unit: 'mmHg', status: 'critical' },
        { label: { en: 'HR', ar: 'النبض' }, value: '128', unit: 'bpm', status: 'critical' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '91', unit: '%', status: 'warning' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '36.1', unit: '°C', status: 'warning' },
      ],
      labs: [
        { name: { en: 'Hemoglobin', ar: 'الهيموغلوبين' }, value: '6.2', unit: 'g/dL', reference: '13.5–17.5', flag: 'critical' },
        { name: { en: 'Lactate', ar: 'اللاكتات' }, value: '4.6', unit: 'mmol/L', reference: '<2.0', flag: 'critical' },
        { name: { en: 'Platelets', ar: 'الصفيحات' }, value: '180', unit: '×10³/µL', reference: '150–400', flag: 'normal' },
        { name: { en: 'INR', ar: 'INR' }, value: '1.1', unit: '', reference: '0.9–1.1', flag: 'normal' },
      ],
    },
    question1: {
      prompt: {
        en: 'What fluid/product do you administer now to restore oxygen delivery?',
        ar: 'ما السائل أو المشتق الدموي الذي تعطيه الآن لاستعادة إيصال الأكسجين؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'Packed Red Blood Cells (pRBCs)', ar: 'كريات الدم الحمراء المكدسة (pRBCs)' },
          feedback: {
            en: 'Correct. Packed RBCs directly increase hemoglobin concentration (~1 g/dL per unit) and oxygen-carrying capacity while staying 100% intravascular.',
            ar: 'صحيح. ترفع الكريات الحمراء المكدسة الهيموغلوبين مباشرة (~1 غ/دل لكل وحدة) وتستعيد نقل الأكسجين مع بقاء 100% داخل الأوعية.',
          },
        },
        {
          id: 'b',
          label: { en: '3 more liters of Normal Saline alone', ar: '3 لترات إضافية من المحلول الملحي 0.9% فقط' },
          feedback: {
            en: 'Dangerous. Additional crystalloids without RBCs cause severe hemodilution, dilutional coagulopathy, hypothermia, and worsening hypoxia.',
            ar: 'خطير. البلورانيات الإضافية وحدها تسبب تمديد الدم واعتلال التخثر وتفاقم نقص الأكسجة.',
          },
        },
        {
          id: 'c',
          label: { en: 'D5W', ar: 'D5W' },
          feedback: {
            en: 'Incorrect. D5W neither stays in vessels nor carries oxygen.',
            ar: 'غير صحيح. D5W لا يبقى بالأوعية ولا ينقل الأكسجين.',
          },
        },
        {
          id: 'd',
          label: { en: 'Cryoprecipitate alone', ar: 'الرسابة القرية وحدها' },
          feedback: {
            en: 'Incorrect. Cryoprecipitate supplies fibrinogen, not oxygen-carrying erythrocytes.',
            ar: 'غير صحيح. توفر الرسابة القرية الفيبرينوجين وليس الكريات الحمراء.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'What key transfusion precautions must you follow when giving Packed RBCs?',
        ar: 'ما هي احتياطات نقل الدم الأساسية الواجب اتباعها عند إعطاء الكريات الحمراء المكدسة؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Type & crossmatch (or emergency O blood), warm blood, monitor vitals for transfusion reactions/TRALI/TACO, and balance with FFP/platelets if massive transfusion',
            ar: 'التصالب الدموي (أو زمرة O إسعافياً)، التدفئة، مراقبة تفاعلات النقل وTRALI/TACO، والموازنة بالبلازما والصفيحات عند النقل الكتلي',
          },
          feedback: {
            en: 'Correct. Proper compatibility verification, warming to prevent hypothermia, close monitoring during the first 15 minutes, and balanced 1:1:1 ratios in massive hemorrhage save lives.',
            ar: 'صحيح. التحقق من التوافق، التدفئة لمنع انخفاض الحرارة، المراقبة في أول 15 دقيقة، والنسب المتوازنة في النزف الكتلي أمور حاسمة.',
          },
        },
        {
          id: 'b',
          label: { en: "Infuse Packed RBCs through the same line as Ringer's Lactate", ar: 'تسريب الكريات الحمراء عبر نفس الخط مع رينغر لاكتات' },
          feedback: {
            en: "Unsafe. Calcium in Ringer's Lactate can bind citrate anticoagulant and cause micro-clots; use 0.9% NaCl if a flush solution is needed.",
            ar: 'غير آمن. الكالسيوم في رينغر لاكتات قد يسبب تخثر الدم؛ استخدم 0.9% NaCl فقط لشطف خط النقل.',
          },
        },
        {
          id: 'c',
          label: { en: 'Skip baseline vitals to save time', ar: 'تجاوز أخذ العلامات الحيوية القاعدية لتوفير الوقت' },
          feedback: {
            en: 'Unsafe. Baseline and early post-start vitals are mandatory to detect hemolytic or febrile reactions.',
            ar: 'غير آمن. العلامات الحيوية القاعدية إلزامية لكشف تفاعلات النقل.',
          },
        },
        {
          id: 'd',
          label: { en: 'Never check calcium during massive transfusion', ar: 'عدم فحص الكالسيوم أثناء النقل الكتلي' },
          feedback: {
            en: 'Incorrect. Citrate in banked blood chelates calcium, causing life-threatening hypocalcemia during massive transfusion.',
            ar: 'غير صحيح. السيترات في وحدات الدم تسبب نقص كالسيوم خطير أثناء النقل الكتلي.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Control hemorrhage source and infuse emergency crossmatched (or uncrossmatched O) Packed RBCs.',
          'Activate Massive Transfusion Protocol (balanced pRBC : FFP : Platelets) if bleeding continues.',
        ],
        ar: [
          'السيطرة على مصدر النزف ونقل كريات دم حمراء متصالبة (أو زمرة O إسعافياً).',
          'تفعيل بروتوكول النقل الكتلي المتوازن إذا استمر النزف.',
        ],
      },
      whyThisFluid: {
        en: [
          'Packed RBCs restore hemoglobin and oxygen delivery to hypoxic tissues and remain 100% intravascular.',
        ],
        ar: [
          'تستعيد الكريات الحمراء الهيموغلوبين وإيصال الأكسجين للأنسجة وتبقى 100% داخل الأوعية.',
        ],
      },
      whyNotOthers: {
        en: [
          'Crystalloids and non-RBC colloids do not carry oxygen and worsen dilutional anemia/coagulopathy.',
        ],
        ar: [
          'البلورانيات والغروانيات لا تنقل الأكسجين وتفاقم فقر الدم التمديدي.',
        ],
      },
      pitfalls: {
        en: [
          'Never co-infuse with Ringer’s Lactate or D5W in the same lumen (calcium causes clotting; D5W causes hemolysis).',
          'Monitor ionized calcium during massive transfusion and watch for hypothermia/acidosis.',
        ],
        ar: [
          'لا تخلط الكريات الحمراء مع رينغر لاكتات (تخثر) أو D5W (انحلال).',
          'راقب الكالسيوم الشاردي والحرارة أثناء النقل الكتلي.',
        ],
      },
    },
  },

  // CASE 13 - FFP
  {
    id: 'case-13',
    number: 13,
    fluidCategory: 'blood',
    fluidTag: { en: 'FFP', ar: 'بلازما طازجة مجمدة' },
    setting: 'ER',
    difficulty: 'Medium',
    title: {
      en: 'Warfarin Toxicity with Active Bleeding & High INR',
      ar: 'سمية الوارفارين مع نزف فعال وتطاول INR',
    },
    subtitle: {
      en: 'Replacing soluble coagulation factors with Fresh Frozen Plasma',
      ar: 'تعويض عوامل التخثر الذائبة بالبلازما الطازجة المجمدة',
    },
    scene: {
      presentation: {
        en: 'A 69-year-old man on warfarin for atrial fibrillation presents to the ER with active upper GI bleeding (hematemesis) and hemodynamic instability.',
        ar: 'رجل بعمر 69 عاماً يتناول الوارفارين للرجفان الأذيني، يراجع الطوارئ بنزف هضمي علوي فعال (إقياء دموي) وعدم استقرار هيموديناميكي.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '92/58', unit: 'mmHg', status: 'warning' },
        { label: { en: 'HR', ar: 'النبض' }, value: '112', unit: 'bpm', status: 'warning' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '96', unit: '%', status: 'normal' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '36.8', unit: '°C', status: 'normal' },
      ],
      labs: [
        { name: { en: 'INR', ar: 'INR' }, value: '4.8', unit: '', reference: '0.9–1.1', flag: 'critical' },
        { name: { en: 'Hemoglobin', ar: 'الهيموغلوبين' }, value: '8.9', unit: 'g/dL', reference: '13.5–17.5', flag: 'low' },
        { name: { en: 'Platelets', ar: 'الصفيحات' }, value: '210', unit: '×10³/µL', reference: '150–400', flag: 'normal' },
        { name: { en: 'Fibrinogen', ar: 'الفيبرينوجين' }, value: '260', unit: 'mg/dL', reference: '200–400', flag: 'normal' },
      ],
    },
    question1: {
      prompt: {
        en: 'Along with IV Vitamin K (and PCC if available), which blood component replaces the deficient coagulation factors?',
        ar: 'إلى جانب فيتامين K الوريدي (أو PCC إن توفر)، أي مشتق دموي يعوض عوامل التخثر الناقصة؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'Fresh Frozen Plasma (FFP)', ar: 'البلازما الطازجة المجمدة (FFP)' },
          feedback: {
            en: 'Correct. FFP contains all soluble coagulation factors (including II, VII, IX, X depleted by warfarin), rapidly correcting coagulopathy when paired with IV Vitamin K (though 4-factor PCC is faster if available).',
            ar: 'صحيح. تحتوي البلازما الطازجة المجمدة على جميع عوامل التخثر الذائبة لتصحيح اعتلال التخثر بسرعة مع فيتامين K.',
          },
        },
        {
          id: 'b',
          label: { en: 'Platelets', ar: 'الصفيحات الدموية' },
          feedback: {
            en: 'Incorrect. His platelet count is normal (210,000); his defect is coagulation factor deficiency (INR 4.8).',
            ar: 'غير صحيح. تعداد الصفيحات طبيعي (210,000)؛ الخلل في عوامل التخثر (INR 4.8).',
          },
        },
        {
          id: 'c',
          label: { en: 'Albumin 5%', ar: 'ألبومين 5%' },
          feedback: {
            en: 'Incorrect. Albumin contains zero clotting factors.',
            ar: 'غير صحيح. الألبومين خالٍ من عوامل التخثر.',
          },
        },
        {
          id: 'd',
          label: { en: 'Normal Saline 0.9%', ar: 'محلول ملحي 0.9%' },
          feedback: {
            en: 'Incorrect. Saline dilutes remaining clotting factors and does not reverse warfarin.',
            ar: 'غير صحيح. المحلول الملحي يمدد عوامل التخثر ولا يعاكس الوارفارين.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'What key precautions and misuse pitfalls apply to FFP transfusion?',
        ar: 'ما هي الاحتياطات والأخطاء الشائعة في نقل البلازما الطازجة المجمدة (FFP)؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Requires ABO compatibility; risks TACO (volume overload) & TRALI; do not use merely for mild INR elevation without bleeding',
            ar: 'تتطلب توافق ABO؛ تحمل خطر TACO (فرط الحجم) وTRALI؛ لا تُستخدم لمجرد ارتفاع طفيف في INR دون نزف',
          },
          feedback: {
            en: 'Correct. FFP requires larger volumes (10–15 mL/kg) posing TACO risk, carries highest TRALI risk among products (mitigated by male-predominant donors), and should not be wasted on asymptomatic mild INR elevation.',
            ar: 'صحيح. الجرعة (10–15 مل/كغ) قد تسبب فرط حمل حجمي TACO أو أذية رئوية TRALI، ولا تستطب دون نزف أو إجراء عالي الخطورة.',
          },
        },
        {
          id: 'b',
          label: { en: 'FFP requires no ABO typing and causes zero volume expansion', ar: 'لا تحتاج البلازما لتحديد زمرة ABO ولا تزيد الحجم' },
          feedback: {
            en: 'Incorrect. FFP contains anti-A/anti-B antibodies and must be ABO-compatible, and delivers significant plasma volume.',
            ar: 'غير صحيح. البلازما تتطلب توافق ABO وتضيف حجماً بلازمياً معتبراً.',
          },
        },
        {
          id: 'c',
          label: { en: 'FFP permanently cures warfarin effect without needing Vitamin K', ar: 'تعكس البلازما الوارفارين بشكل دائم دون الحاجة لفيتامين K' },
          feedback: {
            en: 'Incorrect. Factor VII has a short half-life (~6h), so IV Vitamin K is essential for sustained endogenous factor synthesis.',
            ar: 'غير صحيح. عمر العامل السابع قصير (~6 ساعات)، لذا فيتامين K الوريدي أساسي للاستدامة.',
          },
        },
        {
          id: 'd',
          label: { en: 'FFP is the best source of concentrated fibrinogen in tiny volumes', ar: 'البلازما هي أفضل مصدر للفيبرينوجين المركز بحجم ضئيل' },
          feedback: {
            en: 'Incorrect. Cryoprecipitate delivers concentrated fibrinogen in small volume.',
            ar: 'غير صحيح. الرسابة القرية هي المصدر المركز للفيبرينوجين بحجم صغير.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Hold warfarin, administer Vitamin K 10 mg slow IV, and give 4-factor PCC (if available) or FFP (10–15 mL/kg).',
          'Crossmatch Packed RBCs and arrange urgent GI endoscopy.',
        ],
        ar: [
          'أوقف الوارفارين وأعطِ فيتامين K 10 ملغ وريدياً ببطء مع PCC (إن توفر) أو FFP (10–15 مل/كغ).',
          'تصالب كريات حمراء مكدسة وتحضير التنظير الهضمي الإسعافي.',
        ],
      },
      whyThisFluid: {
        en: [
          'FFP replenishes all soluble coagulation factors needed to restore hemostasis during active anticoagulant-associated hemorrhage.',
        ],
        ar: [
          'تعوض FFP جميع عوامل التخثر الذائبة لإيقاف النزف المرتبط بمضادات التخثر.',
        ],
      },
      whyNotOthers: {
        en: [
          'Platelets and albumin do not correct factor II/VII/IX/X depletion.',
          'Cryoprecipitate lacks factors II, VII, IX, and X.',
        ],
        ar: [
          'الصفيحات والألبومين لا تعوض عوامل التخثر المعتمدة على فيتامين K.',
          'الرسابة القرية تفتقر للعوامل II وVII وIX وX.',
        ],
      },
      pitfalls: {
        en: [
          'Monitor for TACO (dyspnea, pulmonary edema) when infusing 10–15 mL/kg FFP in elderly patients.',
          'Never skip IV Vitamin K—otherwise INR rebounds as transfused factors clear.',
        ],
        ar: [
          'راقب علامات فرط الحمل الحجمي (TACO) خاصة لدى كبار السن.',
          'لا تنسَ فيتامين K الوريدي وإلا سيرتد INR بعد استهلاك العوامل المنقولة.',
        ],
      },
    },
  },

  // CASE 14 - Platelets
  {
    id: 'case-14',
    number: 14,
    fluidCategory: 'blood',
    fluidTag: { en: 'Platelets', ar: 'صفيحات دموية' },
    setting: 'ICU',
    difficulty: 'Easy',
    title: {
      en: 'Severe Thrombocytopenia & Active Bleeding in ICU',
      ar: 'نقص صفيحات شديد مع نزف فعال في العناية المركزة',
    },
    subtitle: {
      en: 'Targeted platelet transfusion and post-infusion verification',
      ar: 'نقل الصفيحات الموجه والتحقق من الاستجابة بعد النقل',
    },
    scene: {
      presentation: {
        en: 'A 48-year-old ICU patient undergoing chemotherapy for acute leukemia develops widespread petechiae, persistent epistaxis, and oozing from venipuncture sites.',
        ar: 'مريض بعمر 48 عاماً في العناية المركزة يتلقى علاجاً كيماوياً لابيضاض دم حاد، يطور فرفريات منتشرة ورعافاً مستمراً ونزّاً دموياً من مواضع الحقن.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '108/66', unit: 'mmHg', status: 'normal' },
        { label: { en: 'HR', ar: 'النبض' }, value: '102', unit: 'bpm', status: 'warning' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '37.3', unit: '°C', status: 'normal' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '97', unit: '%', status: 'normal' },
      ],
      labs: [
        { name: { en: 'Platelets', ar: 'الصفيحات' }, value: '14', unit: '×10³/µL', reference: '150–400', flag: 'critical' },
        { name: { en: 'Hemoglobin', ar: 'الهيموغلوبين' }, value: '9.4', unit: 'g/dL', reference: '13.5–17.5', flag: 'low' },
        { name: { en: 'INR', ar: 'INR' }, value: '1.0', unit: '', reference: '0.9–1.1', flag: 'normal' },
        { name: { en: 'Fibrinogen', ar: 'الفيبرينوجين' }, value: '290', unit: 'mg/dL', reference: '200–400', flag: 'normal' },
      ],
    },
    question1: {
      prompt: {
        en: 'Which blood product is directly indicated for active bleeding with a platelet count of 14,000/µL?',
        ar: 'ما المشتق الدموي المستطب مباشرة عند وجود نزف فعال وتعداد صفيحات 14,000/ميكرولتر؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'Platelets transfusion', ar: 'نقل الصفيحات الدموية' },
          feedback: {
            en: 'Correct. Active bleeding with platelets <50,000/µL (here critically low at 14,000/µL) requires immediate platelet transfusion.',
            ar: 'صحيح. النزف الفعال مع صفيحات أقل من 50,000 (وهنا 14,000) يستطب له نقل الصفيحات فوراً.',
          },
        },
        {
          id: 'b',
          label: { en: 'Fresh Frozen Plasma (FFP)', ar: 'البلازما الطازجة المجمدة' },
          feedback: {
            en: 'Incorrect. INR and fibrinogen are normal; FFP does not contain platelets.',
            ar: 'غير صحيح. INR والفيبرينوجين طبيعيان، والبلازما لا تحوي صفيحات.',
          },
        },
        {
          id: 'c',
          label: { en: 'Cryoprecipitate', ar: 'الرسابة القرية' },
          feedback: {
            en: 'Incorrect. Fibrinogen is normal (290 mg/dL); Cryoprecipitate supplies fibrinogen, not platelets.',
            ar: 'غير صحيح. الفيبرينوجين طبيعي والرسابة لا توفر صفيحات.',
          },
        },
        {
          id: 'd',
          label: { en: 'Dextran 70', ar: 'ديكستران 70' },
          feedback: {
            en: 'Contraindicated. Dextran impairs platelet function and worsens bleeding.',
            ar: 'مضاد استطباب. الديكستران يضعف وظيفة الصفيحات ويفاقم النزف.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'Which precaution and monitoring step is essential for platelet transfusions?',
        ar: 'ما هو الاحتياط والمراقبة الأساسيان في نقل الصفيحات الدموية؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Watch for fever/rigors (highest bacterial sepsis risk due to room-temp storage), check 1-hour post-transfusion count, and avoid in TTP/HIT unless life-threatening bleed',
            ar: 'مراقبة الحرارة/العرواء (أعلى خطر للتلوث الجرثومي بسبب الحفظ بحرارة الغرفة)، فحص الصفيحات بعد ساعة، وتجنبها في TTP/HIT إلا بنزف مهدد للحياة',
          },
          feedback: {
            en: 'Correct. Platelets are stored at 20–24°C so sepsis risk is higher than with refrigerated RBCs; a 1-hour check confirms platelet increment.',
            ar: 'صحيح. تُحفظ الصفيحات بحرارة الغرفة لذا خطر التلوث الجرثومي أعلى، وفحص بعد ساعة يؤكد الاستجابة.',
          },
        },
        {
          id: 'b',
          label: { en: 'Refrigerate platelet bags at 2°C before infusion', ar: 'تبريد أكياس الصفيحات بدرجة 2°م قبل التسريب' },
          feedback: {
            en: 'Incorrect. Cold storage destroys platelet viability and function.',
            ar: 'غير صحيح. التبريد الشديد يتلف الصفيحات ويفقدها وظيفتها.',
          },
        },
        {
          id: 'c',
          label: { en: 'Expect hemoglobin to rise by 3 g/dL per unit', ar: 'توقع ارتفاع الهيموغلوبين بمقدار 3 غ/دل لكل وحدة' },
          feedback: {
            en: 'Incorrect. One apheresis unit raises platelets by ~30,000–50,000/µL, not hemoglobin.',
            ar: 'غير صحيح. ترفع الوحدة تعداد الصفيحات ~30–50 ألفاً وليس الهيموغلوبين.',
          },
        },
        {
          id: 'd',
          label: { en: 'Transfuse through a standard rapid blood warmer at 42°C', ar: 'تسخين الصفيحات بجهاز تدفئة الدم على 42°م' },
          feedback: {
            en: 'Incorrect. Platelets should not be put through high-heat blood warmers.',
            ar: 'غير صحيح. لا تُمرر الصفيحات عبر مسخنات الدم عالية الحرارة.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Transfuse 1 adult apheresis platelet dose immediately via a standard blood filter set.',
          'Check a repeat CBC 1 hour after completion to verify platelet increment.',
        ],
        ar: [
          'نقل وحدة صفيحات بالغة فوراً عبر مرشح نقل الدم القياسي.',
          'إعادة تعداد الدم بعد ساعة للتأكد من ارتفاع الصفيحات.',
        ],
      },
      whyThisFluid: {
        en: [
          'Platelets directly restore primary hemostasis (platelet plug formation) in severe thrombocytopenia with active bleeding.',
        ],
        ar: [
          'تستعيد الصفيحات الإرقاء الأولي فوراً في نقص الصفيحات الشديد المترافق بنزف فعال.',
        ],
      },
      whyNotOthers: {
        en: [
          'FFP and Cryoprecipitate address coagulation factors/fibrinogen, which are already normal here.',
        ],
        ar: [
          'البلازما والرسابة القرية تعوضان عوامل التخثر والفيبرينوجين وهي طبيعية هنا.',
        ],
      },
      pitfalls: {
        en: [
          'Do not refrigerate platelets; watch closely for fever/rigors (bacterial contamination risk).',
          'Avoid platelet transfusion in TTP or HIT (can fuel microvascular thrombosis) unless life-threatening bleeding occurs.',
        ],
        ar: [
          'عدم تبريد الصفيحات؛ ومراقبة أي ارتفاع حرارة أو عرواء لنفي التلوث الجرثومي.',
          'تجنب نقل الصفيحات في TTP أو HIT إلا في النزف المهدد للحياة.',
        ],
      },
    },
  },

  // CASE 15 - Cryoprecipitate
  {
    id: 'case-15',
    number: 15,
    fluidCategory: 'blood',
    fluidTag: { en: 'Cryoprecipitate', ar: 'الرسابة القرية' },
    setting: 'ER',
    difficulty: 'Hard',
    title: {
      en: 'Postpartum Obstetric Hemorrhage & Hypofibrinogenemia',
      ar: 'نزف توليدي بعد الولادة ونقص فيبرينوجين الدم',
    },
    subtitle: {
      en: 'Targeted fibrinogen replacement with Cryoprecipitate',
      ar: 'تعويض الفيبرينوجين الموجه باستخدام الرسابة القرية',
    },
    scene: {
      presentation: {
        en: 'A 31-year-old woman arrives in the ER/resuscitation bay with severe postpartum obstetric hemorrhage and placental abruption. She has received 2 units of pRBCs and 2 units of FFP, yet oozing persists and fibrinogen has plummeted.',
        ar: 'سيدة بعمر 31 عاماً تصل غرفة الإنعاش بنزف توليدي شديد بعد الولادة وانفكاك مشيمة. تلقت وحدتي كريات حمراء ووحدتي بلازما، ومع ذلك يستمر النزف وانخفض الفيبرينوجين بشدة.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '88/54', unit: 'mmHg', status: 'critical' },
        { label: { en: 'HR', ar: 'النبض' }, value: '124', unit: 'bpm', status: 'critical' },
        { label: { en: 'SpO₂', ar: 'الأكسجة' }, value: '95', unit: '%', status: 'normal' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '36.2', unit: '°C', status: 'warning' },
      ],
      labs: [
        { name: { en: 'Fibrinogen', ar: 'الفيبرينوجين' }, value: '78', unit: 'mg/dL', reference: 'Obstetric >200', flag: 'critical' },
        { name: { en: 'Hemoglobin', ar: 'الهيموغلوبين' }, value: '8.4', unit: 'g/dL', reference: '12.0–15.5', flag: 'low' },
        { name: { en: 'Platelets', ar: 'الصفيحات' }, value: '105', unit: '×10³/µL', reference: '150–400', flag: 'low' },
        { name: { en: 'INR', ar: 'INR' }, value: '1.5', unit: '', reference: '0.9–1.1', flag: 'high' },
      ],
      alertNote: {
        en: 'OBSTETRIC HEMORRHAGE ALERT: Critical hypofibrinogenemia (78 mg/dL); target >200 mg/dL in pregnancy.',
        ar: 'تنبيه نزف توليدي: نقص فيبرينوجين حرج (78 ملغ/دل)؛ الهدف في الحمل >200 ملغ/دل.',
      },
    },
    question1: {
      prompt: {
        en: 'Which blood product should be given immediately to rapidly restore her critically low fibrinogen?',
        ar: 'ما المشتق الدموي الواجب إعطاؤه فوراً لرفع مستوى الفيبرينوجين المنخفض بشدة؟',
      },
      options: [
        {
          id: 'a',
          label: { en: 'Cryoprecipitate (pooled 10 units)', ar: 'الرسابة القرية (Cryoprecipitate)' },
          feedback: {
            en: 'Correct. Cryoprecipitate delivers concentrated fibrinogen (~150–250 mg per unit; ~1.5–2.5 g per 10-unit pool) along with Factor VIII, Factor XIII, and vWF in a small volume (~150 mL).',
            ar: 'صحيح. توفر الرسابة القرية فيبرينوجين مركزاً (~1.5–2.5 غ لكل حزمة 10 وحدات) مع العامل الثامن والثالث عشر وفون ويلبراند بحجم سائل قليل.',
          },
        },
        {
          id: 'b',
          label: { en: 'Normal Saline 2 L', ar: 'محلول ملحي 0.9% بمقدار 2 لتر' },
          feedback: {
            en: 'Harmful. Large saline volumes worsen dilutional coagulopathy and drop fibrinogen further.',
            ar: 'ضار. المحلول الملحي يمدد الدم ويفاقم نقص الفيبرينوجين.',
          },
        },
        {
          id: 'c',
          label: { en: 'Albumin 25%', ar: 'ألبومين 25%' },
          feedback: {
            en: 'Incorrect. Albumin contains zero fibrinogen or coagulation proteins.',
            ar: 'غير صحيح. الألبومين لا يحتوي على فيبرينوجين أو عوامل تخثر.',
          },
        },
        {
          id: 'd',
          label: { en: 'D5W', ar: 'D5W' },
          feedback: {
            en: 'Incorrect. D5W has no role in hemostasis or hemorrhage resuscitation.',
            ar: 'غير صحيح. لا دور لـ D5W في إيقاف النزف.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'Why is Cryoprecipitate preferred over giving large extra volumes of FFP to correct severe hypofibrinogenemia?',
        ar: 'لماذا تُفضل الرسابة القرية على إعطاء كميات إضافية كبيرة من البلازما (FFP) لتصحيح نقص الفيبرينوجين الشديد؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Delivers high concentrated fibrinogen in ~150 mL, avoiding fluid overload (TACO) while rapidly reaching fibrinogen >200 mg/dL',
            ar: 'توفر فيبرينوجين عالي التركيز بحجم ~150 مل فقط، مما يتجنب فرط الحمل الحجمي ويحقق سريعاً فيبرينوجين >200 ملغ/دل',
          },
          feedback: {
            en: 'Correct. FFP contains ~2 g fibrinogen per liter—raising fibrinogen by 100 mg/dL with FFP alone would require 2+ liters, risking severe pulmonary edema.',
            ar: 'صحيح. البلازما تحوي فيبرينوجين أقل بكثير للتر الواحد، ورفع الفيبرينوجين بها وحدها يتطلب لترات قد تسبب وذمة رئة.',
          },
        },
        {
          id: 'b',
          label: { en: 'Cryoprecipitate contains concentrated red blood cells', ar: 'الرسابة القرية غنية بالكريات الحمراء المركزة' },
          feedback: {
            en: 'Incorrect. Cryoprecipitate is acellular plasma precipitate.',
            ar: 'غير صحيح. هي خالية من الكريات الحمراء.',
          },
        },
        {
          id: 'c',
          label: { en: 'Cryoprecipitate lowers serum potassium immediately', ar: 'تخفض البوتاسيوم فوراً' },
          feedback: {
            en: 'Incorrect. It replaces fibrinogen, Factor VIII, XIII, and vWF.',
            ar: 'غير صحيح. دورها تعويض الفيبرينوجين وعوامل التخثر.',
          },
        },
        {
          id: 'd',
          label: { en: 'Fibrinogen does not matter in obstetric hemorrhage', ar: 'مستوى الفيبرينوجين غير مهم في النزف التوليدي' },
          feedback: {
            en: 'False. Fibrinogen <200 mg/dL is the strongest predictor of progression to severe postpartum hemorrhage.',
            ar: 'خاطئ. انخفاض الفيبرينوجين دون 200 ملغ/دل مؤشر حاسم لتفاقم النزف التوليدي.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Transfuse 1–2 pools (10 units each) of Cryoprecipitate immediately (or fibrinogen concentrate where used).',
          'Administer Tranexamic Acid (TXA 1 g IV), keep patient warm (>36°C), and manage uterine/obstetric bleeding.',
          'Recheck fibrinogen targeting >200 mg/dL in obstetric hemorrhage (>150 mg/dL in trauma).',
        ],
        ar: [
          'نقل 1–2 حزمة من الرسابة القرية (10 وحدات) فوراً.',
          'إعطاء حمض الترانيكساميك (TXA 1 غ وريدياً)، تدفئة المريضة، وعلاج السبب التوليدي.',
          'إعادة فحص الفيبرينوجين لاستهداف >200 ملغ/دل في النزف التوليدي.',
        ],
      },
      whyThisFluid: {
        en: [
          'Cryoprecipitate provides high-concentration fibrinogen, Factor VIII, Factor XIII, and vWF in low volume.',
        ],
        ar: [
          'توفر الرسابة القرية فيبرينوجين عالي التركيز مع العامل الثامن والثالث عشر وفون ويلبراند بحجم صغير.',
        ],
      },
      whyNotOthers: {
        en: [
          'FFP alone is too dilute in fibrinogen to rapidly correct severe hypofibrinogenemia without massive volume overload.',
        ],
        ar: [
          'البلازما وحدها ممددة الفيبرينوجين وتحتاج كميات كبيرة قد تسبب فرط حمل حجمي.',
        ],
      },
      pitfalls: {
        en: [
          'Waiting too long to check fibrinogen in placental abruption or postpartum hemorrhage.',
          'Allowing hypothermia and acidosis to persist, which paralyze clot formation.',
        ],
        ar: [
          'التأخر في فحص الفيبرينوجين في انفكاك المشيمة والنزف التوليدي.',
          'إهمال تدفئة المريضة وتصحيح الحماض اللذين يعطلان التخثر.',
        ],
      },
    },
  },

  // CASE 16 - Maintenance Fluids
  {
    id: 'case-16',
    number: 16,
    fluidCategory: 'maintenance',
    fluidTag: { en: 'Maintenance', ar: 'محاليل صائنة' },
    setting: 'ICU',
    difficulty: 'Medium',
    title: {
      en: 'Febrile NPO Adult Maintenance Fluid Calculation',
      ar: 'حساب السوائل الصائنة لبالغ صائم مع حمى',
    },
    subtitle: {
      en: 'Weight-based daily needs, insensible losses, and fever adjustment',
      ar: 'الحاجة اليومية حسب الوزن، الضياع غير المحسوس، وتعديل الحرارة',
    },
    calculatorPreset: {
      weightKg: 70,
      tempC: 39.2,
    },
    scene: {
      presentation: {
        en: 'A 70 kg adult in the ICU is NPO (nothing by mouth) following bowel rest orders and has a persistent fever of 39.2°C. He is euvolemic with normal renal function and no ongoing drains.',
        ar: 'مريض بالغ وزنه 70 كغ في العناية المركزة صائم عن الفم (NPO) ويعاني من حمى مستمرة 39.2°م. حالته الحجمية متوازنة ووظيفة الكلية طبيعية دون مفجرات.',
      },
      vitals: [
        { label: { en: 'Weight', ar: 'الوزن' }, value: '70', unit: 'kg', status: 'normal' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '39.2', unit: '°C', status: 'critical' },
        { label: { en: 'BP', ar: 'الضغط' }, value: '120/76', unit: 'mmHg', status: 'normal' },
        { label: { en: 'HR', ar: 'النبض' }, value: '98', unit: 'bpm', status: 'warning' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '140', unit: 'mEq/L', reference: '135–145', flag: 'normal' },
        { name: { en: 'Serum K⁺', ar: 'بوتاسيوم المصل' }, value: '4.1', unit: 'mEq/L', reference: '3.5–5.0', flag: 'normal' },
        { name: { en: 'Creatinine', ar: 'الكرياتينين' }, value: '0.9', unit: 'mg/dL', reference: '0.7–1.2', flag: 'normal' },
        { name: { en: 'Urine Output', ar: 'الصادر البولي' }, value: '55', unit: 'mL/hr', reference: '>35', flag: 'normal' },
      ],
    },
    question1: {
      prompt: {
        en: 'Using 30 mL/kg/day baseline and +10% per 1°C above 37.2°C, what is his baseline daily requirement, insensible loss range, and fever-adjusted total?',
        ar: 'باستخدام قاعدة 30 مل/كغ/يوم مع زيادة +10% لكل 1°م فوق 37.2°م، ما هي الحاجة القاعدية والضياع غير المحسوس والمجموع المعدل للحمى؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Baseline 2100 mL/day; insensible loss 560–840 mL/day (8–12 mL/kg); fever adjustment +20% → ~2520 mL/day',
            ar: 'القاعدي 2100 مل/يوم؛ الضياع غير المحسوس 560–840 مل/يوم (8–12 مل/كغ)؛ تعديل الحمى +20% ← ~2520 مل/يوم',
          },
          feedback: {
            en: 'Correct. 70 kg × 30 mL/kg = 2100 mL/day. Insensible losses = 70 × (8–12) = 560–840 mL/day. Fever is 39.2 − 37.2 = 2.0°C above baseline (+20%), giving 2100 × 1.20 = 2520 mL/day (~105 mL/hr).',
            ar: 'صحيح. 70 × 30 = 2100 مل/يوم. الضياع غير المحسوس = 560–840 مل/يوم. الحرارة أعلى بمقدار 2.0°م (+20%) = 2520 مل/يوم (~105 مل/ساعة).',
          },
        },
        {
          id: 'b',
          label: { en: 'Baseline 1000 mL/day; fever reduces fluid needs by 20% → 800 mL/day', ar: 'القاعدي 1000 مل/يوم؛ الحمى تنقص الحاجة 20% ← 800 مل/يوم' },
          feedback: {
            en: 'Incorrect. Fever increases respiratory and cutaneous evaporation, raising daily fluid requirements rather than reducing them.',
            ar: 'غير صحيح. الحمى تزيد التبخر الجلدي والتنفسي فترفع الحاجة اليومية للسوائل.',
          },
        },
        {
          id: 'c',
          label: { en: 'Baseline 3500 mL/day; no adjustment for fever', ar: 'القاعدي 3500 مل/يوم دون تعديل للحرارة' },
          feedback: {
            en: 'Incorrect. 30 mL/kg/day for 70 kg is 2100 mL/day, and fever of 39.2°C adds +20%.',
            ar: 'غير صحيح. القاعدي لوزن 70 كغ هو 2100 مل/يوم، والحمى تضيف 20%.',
          },
        },
        {
          id: 'd',
          label: { en: 'Baseline 2100 mL/day; insensible loss is 0 mL in ICU', ar: 'القاعدي 2100 مل/يوم والضياع غير المحسوس صفر في العناية' },
          feedback: {
            en: 'Incorrect. Normal insensible losses from skin and lungs are 8–12 mL/kg/day (560–840 mL/day for 70 kg), rising further with fever.',
            ar: 'غير صحيح. الضياع غير المحسوس الطبيعي عبر الجلد والرئتين هو 8–12 مل/كغ/يوم.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'What must you monitor daily while an adult ICU patient is on continuous maintenance IV fluids?',
        ar: 'ما الذي تجب مراقبته يومياً عندما يتلقى المريض البالغ سوائل صائنة مستمرة في العناية؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Daily fluid balance (I&O), electrolytes (Na⁺, K⁺), glucose, renal function, and stop/reduce IV fluids once oral/enteral intake resumes',
            ar: 'توازن السوائل اليومي (الوارد والصادر)، الشوارد (Na⁺, K⁺)، الغلوكوز، وظائف الكلية، وتقليل التسريب فور بدء التغذية الفموية/المعوية',
          },
          feedback: {
            en: 'Correct. Maintenance orders are dynamic—account for all IV medications/flushes ("hidden fluids") and de-escalate as soon as enteral nutrition meets needs.',
            ar: 'صحيح. السوائل الصائنة تتطلب مراجعة يومية مع احتساب سوائل الأدوية وتقليلها عند استئناف التغذية.',
          },
        },
        {
          id: 'b',
          label: { en: 'Continue full 2520 mL/day IV even after he starts eating and drinking 2 L/day', ar: 'الاستمرار بـ 2520 مل وريدياً حتى بعد عودته للأكل والشرب بشكل طبيعي' },
          feedback: {
            en: 'Unsafe. Failure to stop maintenance fluids causes positive fluid balance and edema.',
            ar: 'غير آمن. استمرار السوائل الوريدية مع الوارد الفموي يسبب فرط حمل سوائل ووذمة.',
          },
        },
        {
          id: 'c',
          label: { en: 'Never include potassium in maintenance fluids regardless of normal K⁺/urine output', ar: 'عدم إضافة البوتاسيوم أبداً للسوائل الصائنة رغم سلامة الكلية' },
          feedback: {
            en: 'Incorrect. Adults require ~1 mEq/kg/day of K⁺ maintenance once renal function and urine output are normal.',
            ar: 'غير صحيح. يحتاج البالغ ~1 مك/كغ/يوم من البوتاسيوم عند سلامة الكلية.',
          },
        },
        {
          id: 'd',
          label: { en: 'Use 3% NaCl as standard maintenance fluid', ar: 'استخدام 3% NaCl كسائل صائن قياسي' },
          feedback: {
            en: 'Unsafe. 3% NaCl is strictly for acute neuro/hyponatremia emergencies.',
            ar: 'غير آمن. 3% NaCl مخصص للحالات العصبية ونقص الصوديوم الشديد فقط.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Calculate baseline 30 mL/kg/day (2100 mL) + fever adjustment (+10% per °C >37.2°C = +20% → 2520 mL/day ≈ 105 mL/hr).',
          'Subtract IV drug diluent volumes and replace any NG/drain losses separately.',
        ],
        ar: [
          'احسب القاعدي 30 مل/كغ/يوم (2100 مل) + تعديل الحمى (+10% لكل درجة فوق 37.2°م = +20% ← 2520 مل/يوم).',
          'اطرح حجم المحاليل الدوائية المضافة وعوّض أي خسائر مفجرات بشكل منفصل.',
        ],
      },
      whyThisFluid: {
        en: [
          'Maintenance calculations prevent both progressive dehydration in febrile NPO patients and iatrogenic ICU fluid overload.',
        ],
        ar: [
          'تمنع الحسابات الدقيقة كلاً من التجفاف التدريجي وفرط حمل السوائل العلاجي في العناية.',
        ],
      },
      whyNotOthers: {
        en: [
          'Fixed "one-size-fits-all" rates ignore body weight and febrile insensible losses (8–12 mL/kg/day baseline).',
        ],
        ar: [
          'المعدلات الثابتة للجميع تتجاهل الوزن والضياع غير المحسوس المرتفع بالحمى.',
        ],
      },
      pitfalls: {
        en: [
          'Forgetting "fluid creep" from continuous sedation, antibiotics, and arterial/central line flushes.',
          'Continuing maintenance IV fluids after enteral/oral intake recovers.',
        ],
        ar: [
          'نسيان السوائل الخفية من المضادات الحيوية والمسكنات.',
          'الاستمرار بالسوائل الوريدية بعد عودة المريض للتغذية الفموية.',
        ],
      },
    },
  },

  // CASE 17 - Volume Contraction in the Elderly
  {
    id: 'case-17',
    number: 17,
    fluidCategory: 'maintenance',
    fluidTag: { en: 'Geriatric Volume', ar: 'نقص الحجم عند المسنين' },
    setting: 'ER',
    difficulty: 'Hard',
    title: {
      en: 'Elderly Nursing Home Resident with Volume Contraction',
      ar: 'مقيم مسن في دار رعاية يعاني من تقلص الحجم',
    },
    subtitle: {
      en: 'Systematic assessment of volume, perfusion, and cautious repletion in the frail elderly',
      ar: 'التقييم الشامل للحجم والتروية والتعويض الحذر لدى المسنين',
    },
    scene: {
      presentation: {
        en: 'An 82-year-old nursing home resident is brought to the ER with 4 days of poor oral intake, worsening confusion, fever, low blood pressure, and scant dark urine.',
        ar: 'مسن بعمر 82 عاماً قادم من دار رعاية للطوارئ بعد 4 أيام من قلة الوارد الفموي، مع تخليط ذهني متفاقم، حمى، هبوط ضغط، وشح بول داكن.',
      },
      vitals: [
        { label: { en: 'BP', ar: 'الضغط' }, value: '88/54', unit: 'mmHg', status: 'critical' },
        { label: { en: 'HR', ar: 'النبض' }, value: '104', unit: 'bpm', status: 'warning' },
        { label: { en: 'Temp', ar: 'الحرارة' }, value: '38.4', unit: '°C', status: 'warning' },
        { label: { en: 'Urine Output', ar: 'الصادر البولي' }, value: '12', unit: 'mL/hr', status: 'critical' },
      ],
      labs: [
        { name: { en: 'Serum Na⁺', ar: 'صوديوم المصل' }, value: '151', unit: 'mEq/L', reference: '135–145', flag: 'high' },
        { name: { en: 'BUN / Cr', ar: 'البولة / الكرياتينين' }, value: '48 / 2.1', unit: 'mg/dL', reference: 'Cr 0.7–1.2', flag: 'critical' },
        { name: { en: 'Lactate', ar: 'اللاكتات' }, value: '2.9', unit: 'mmol/L', reference: '<2.0', flag: 'high' },
        { name: { en: 'WBC', ar: 'الكريات البيض' }, value: '14.8', unit: '×10³/µL', reference: '4.0–11.0', flag: 'high' },
      ],
    },
    question1: {
      prompt: {
        en: 'What is the immediate clinical priority for this elderly patient with poor intake, hypotension, fever, and oliguria?',
        ar: 'ما هي الأولوية السريرية الفورية لهذا المريض المسن المصاب بقلة الوارد وهبوط الضغط والحمى وشح البول؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Assess volume status & perfusion (BP, HR, mental status, urine output, electrolytes, renal function), restore circulating volume with cautious isotonic crystalloids, and monitor response',
            ar: 'تقييم حالة الحجم والتروية (الضغط، النبض، الوعي، الصادر البولي، الشوارد، الكلية)، استعادة الحجم الدوراني ببلورانيات متساوية التوتر بحذر، ومراقبة الاستجابة',
          },
          feedback: {
            en: 'Correct. Because he is hypotensive (88/54) and oliguric, first restore circulating perfusion with monitored isotonic boluses (e.g. 250–500 mL) while checking electrolytes, renal function, and septic source before addressing residual free water deficit.',
            ar: 'صحيح. بسبب هبوط الضغط (88/54) وشح البول، يجب أولاً استعادة التروية ببلعات بلورانية متساوية التوتر مراقبة (250–500 مل) مع فحص الشوارد والكلية ومصدر الإنتان قبل تعويض الماء الحر.',
          },
        },
        {
          id: 'b',
          label: { en: 'Give 2 L D5W rapidly to lower Na⁺ 151 immediately', ar: 'إعطاء 2 لتر D5W بسرعة لخفض الصوديوم 151 فوراً' },
          feedback: {
            en: 'Dangerous. D5W fails to rescue his BP 88/54 shock and rapid lowering risks cerebral edema.',
            ar: 'خطير. D5W لا يعالج هبوط الضغط (88/54) والخفض السريع يهدد بوذمة دماغية.',
          },
        },
        {
          id: 'c',
          label: { en: 'Withhold all IV fluids until morning labs return', ar: 'الامتناع عن إعطاء أي سوائل وريدية حتى صباح الغد' },
          feedback: {
            en: 'Unsafe. Ongoing hypoperfusion and sepsis will worsen AKI and organ failure.',
            ar: 'غير آمن. استمرار نقص التروية سيفاقم القصور الكلوي وفشل الأعضاء.',
          },
        },
        {
          id: 'd',
          label: { en: 'Administer HES 6% 1000 mL', ar: 'إعطاء HES 6% بمقدار 1000 مل' },
          feedback: {
            en: 'Contraindicated. HES worsens his AKI (Cr 2.1) and suspected sepsis.',
            ar: 'مضاد استطباب. سيفاقم HES الأذية الكلوية الحادة والإنتان.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    question2: {
      prompt: {
        en: 'Why do elderly patients require particularly careful monitoring during fluid resuscitation?',
        ar: 'لماذا يتطلب المرضى المسنون مراقبة حذرة للغاية أثناء الإنعاش بالسوائل؟',
      },
      options: [
        {
          id: 'a',
          label: {
            en: 'Reduced cardiac/renal reserve narrows the window between hypoperfusion and pulmonary edema—reassess lung sounds, SpO₂, BP, urine output, and serial Na⁺ frequently',
            ar: 'انخفاض الاحتياطي القلبي والكلوي يضيّق الهامش بين نقص التروية والوذمة الرئوية—أعد تقييم الرئتين والأكسجة والضغط والبول والصوديوم بتكرار',
          },
          feedback: {
            en: 'Correct. Older adults have blunted thirst, reduced GFR, and stiff ventricles (diastolic dysfunction), making frequent post-bolus reassessment mandatory.',
            ar: 'صحيح. لدى المسنين ضعف في آلية العطش وتراجع في التصفية الكلوية وصلابة بطينية، ما يجعل إعادة التقييم بعد كل بلعة ضرورة قصوى.',
          },
        },
        {
          id: 'b',
          label: { en: 'Elderly patients require double the adult maintenance rate (60 mL/kg/day)', ar: 'يحتاج المسنون ضعف المعدل الصائن للبالغين (60 مل/كغ/يوم)' },
          feedback: {
            en: 'Incorrect. Elderly patients often need lower or carefully monitored rates due to reduced lean body mass and renal reserve.',
            ar: 'غير صحيح. المسنون أكثر عرضة لفرط الحجم ويحتاجون معدلات مضبوطة بحذر.',
          },
        },
        {
          id: 'c',
          label: { en: 'Mental status changes in the elderly are never related to volume or electrolytes', ar: 'تغيرات الوعي عند المسنين لا ترتبط بالسوائل أو الشوارد' },
          feedback: {
            en: 'False. Delirium/confusion is often the earliest sign of dehydration, hypernatremia, or sepsis in older adults.',
            ar: 'خاطئ. التخليط الذهني غالباً أول علامة للتجفاف أو اضطراب الصوديوم أو الإنتان عند المسن.',
          },
        },
        {
          id: 'd',
          label: { en: 'Urine output is unreliable so a bladder scan or output tracking is pointless', ar: 'الصادر البولي لا يفيد ولا داعي لمتابعته' },
          feedback: {
            en: 'Incorrect. Tracking urine output (and ruling out urinary retention) is key to assessing renal perfusion response.',
            ar: 'غير صحيح. متابعة الصادر البولي ونفي الأسر البولي أساسيان لتقييم الاستجابة.',
          },
        },
      ],
      correctOptionId: 'a',
    },
    summary: {
      firstActions: {
        en: [
          'Assess full volume & perfusion status: BP, HR, mental status, urine output, electrolytes, renal function, and infection screen (fever + WBC 14.8).',
          'Restore intravascular volume first with small, reassessed isotonic crystalloid boluses (250–500 mL) while checking lungs and SpO₂.',
          'Once BP/perfusion stabilize, transition to controlled free-water correction for residual hypernatremia (Na⁺ 151).',
        ],
        ar: [
          'تقييم شامل للحجم والتروية: الضغط، النبض، الوعي، الصادر البولي، الشوارد، الكلية، وتحري الإنتان.',
          'استعادة الحجم الوعائي أولاً ببلعات بلورانية متساوية التوتر صغيرة مع فحص الرئتين والأكسجة.',
          'بعد استقرار الضغط، الانتقال لتصحيح بطيء ومراقب لفرط الصوديوم المتبقي.',
        ],
      },
      whyThisFluid: {
        en: [
          'Isotonic crystalloids stabilize blood pressure and renal perfusion first; hypotonic/D5W correction comes only after shock resolves.',
        ],
        ar: [
          'البلورانيات متساوية التوتر تثبت الضغط والتروية الكلوية أولاً، ويأتي تعويض الماء الحر لاحقاً بعد زوال الصدمة.',
        ],
      },
      whyNotOthers: {
        en: [
          'Starting directly with D5W fails to rescue hypotension.',
          'HES worsens septic/ischemic AKI.',
        ],
        ar: [
          'البدء بـ D5W مباشرة لا يصحح هبوط الضغط.',
          'HES يفاقم الأذية الكلوية الحادة.',
        ],
      },
      pitfalls: {
        en: [
          'Missing underlying sepsis (UTI/pneumonia) masked as "simple dehydration" in nursing home residents.',
          'Rapid fluid flooding precipitating acute heart failure in an 82-year-old.',
        ],
        ar: [
          'إغفال الإنتان الكامن (خمج بولي/ذات رئة) خلف مظهر التجفاف البسيط.',
          'الإغراق السريع بالسوائل مما يسبب وذمة رئة حادة لدى المسن.',
        ],
      },
    },
  },
];

export const FINAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    prompt: {
      en: 'Which of the following IV fluids is classified as a crystalloid?',
      ar: 'أيّ من السوائل الوريدية التالية يُصنّف ضمن المحاليل البلورانية (Crystalloids)؟',
    },
    options: [
      { id: 'a', label: { en: 'D5W (5% Dextrose in Water)', ar: 'D5W (دكستروز 5% في الماء)' } },
      { id: 'b', label: { en: 'Albumin 5%', ar: 'ألبومين 5%' } },
      { id: 'c', label: { en: 'Dextran 70', ar: 'ديكستران 70' } },
      { id: 'd', label: { en: 'Packed RBCs', ar: 'كريات الدم الحمراء المكدسة' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'D5W is a crystalloid (alongside 0.9% NaCl, 0.45% NaCl, 3% NaCl, and Ringer’s Lactate). Albumin and Dextran are colloids, while Packed RBCs are a blood product.',
      ar: 'يُعد D5W من البلورانيات (مع 0.9% NaCl و3% NaCl ورينغر لاكتات). الألبومين والديكستران غروانيات، والكريات الحمراء من مشتقات الدم.',
    },
  },
  {
    id: 'q2',
    number: 2,
    prompt: {
      en: 'Which IV fluid contains 154 mEq/L of Sodium (Na⁺) and 154 mEq/L of Chloride (Cl⁻)?',
      ar: 'أي محلول وريدي يحتوي على 154 مك/ل من الصوديوم (Na⁺) و154 مك/ل من الكلور (Cl⁻)؟',
    },
    options: [
      { id: 'a', label: { en: "Ringer's Lactate", ar: 'رينغر لاكتات' } },
      { id: 'b', label: { en: 'Normal Saline 0.9%', ar: 'المحلول الملحي النظامي 0.9%' } },
      { id: 'c', label: { en: '0.45% NaCl', ar: 'نصف المحلول الملحي 0.45% NaCl' } },
      { id: 'd', label: { en: '3% NaCl', ar: 'المحلول الملحي مفرط التوتر 3% NaCl' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Normal Saline (0.9% NaCl) contains 154 mEq/L Na⁺ and 154 mEq/L Cl⁻ (osmolarity ~308 mOsm/L). RL has 130 Na⁺ / 109 Cl⁻; 0.45% has 77; 3% has 513.',
      ar: 'المحلول الملحي 0.9% يحتوي على 154 مك/ل صوديوم و154 مك/ل كلور (أسمولية ~308).',
    },
  },
  {
    id: 'q3',
    number: 3,
    prompt: {
      en: 'Which solution is a balanced crystalloid with physiological chloride (109 mEq/L) and lactate buffer?',
      ar: 'أي محلول يمثل بلورانياً متوازناً بكلور مقارب للفيزيولوجي (109 مك/ل) ودارئ لاكتات؟',
    },
    options: [
      { id: 'a', label: { en: 'Normal Saline 0.9%', ar: 'المحلول الملحي 0.9%' } },
      { id: 'b', label: { en: "Ringer's Lactate", ar: 'رينغر لاكتات' } },
      { id: 'c', label: { en: 'D5W', ar: 'D5W' } },
      { id: 'd', label: { en: 'HES 6%', ar: 'HES 6%' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: "Ringer's Lactate is a balanced crystalloid (Na⁺ 130, Cl⁻ 109, K⁺ 4, Ca²⁺ 3, Lactate 28 mEq/L, osmolarity 272 mOsm/L).",
      ar: 'رينغر لاكتات هو البلوراني المتوازن (صوديوم 130، كلور 109، بوتاسيوم 4، كالسيوم 3، لاكتات 28).',
    },
  },
  {
    id: 'q4',
    number: 4,
    prompt: {
      en: 'What is the main physiological function of Albumin?',
      ar: 'ما هي الوظيفة الفيزيولوجية الرئيسية للألبومين؟',
    },
    options: [
      { id: 'a', label: { en: 'Deliver oxygen to tissues', ar: 'إيصال الأكسجين للأنسجة' } },
      { id: 'b', label: { en: 'Maintain colloid oncotic pressure and retain intravascular fluid', ar: 'الحفاظ على الضغط الغرواني (الأونكوتي) وحفظ السوائل داخل الأوعية' } },
      { id: 'c', label: { en: 'Provide 170 kcal/L as free glucose', ar: 'توفير 170 سعرة حرارية/لتر كغلوكوز حر' } },
      { id: 'd', label: { en: 'Reverse warfarin-induced INR elevation', ar: 'عكس ارتفاع INR الناتج عن الوارفارين' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Albumin molecules do not readily cross capillary membranes, generating colloid oncotic pressure that holds water inside the vascular space.',
      ar: 'لا تعبر جزيئات الألبومين الشعيرات بسهولة، فتولّد ضغطاً غروانياً يحبس الماء داخل الأوعية الدموية.',
    },
  },
  {
    id: 'q5',
    number: 5,
    prompt: {
      en: 'Which of the following IV solutions is hypertonic (~1026 mOsm/L)?',
      ar: 'أيّ من المحاليل الوريدية التالية مفرط التوتر (~1026 ملي أسمول/ل)؟',
    },
    options: [
      { id: 'a', label: { en: '0.45% NaCl', ar: '0.45% NaCl' } },
      { id: 'b', label: { en: "Ringer's Lactate", ar: 'رينغر لاكتات' } },
      { id: 'c', label: { en: '3% NaCl', ar: '3% NaCl' } },
      { id: 'd', label: { en: 'Normal Saline 0.9%', ar: '0.9% NaCl' } },
    ],
    correctOptionId: 'c',
    explanation: {
      en: '3% NaCl has Na⁺ 513 mEq/L and Cl⁻ 513 mEq/L, yielding an osmolarity of ~1026 mOsm/L (strongly hypertonic).',
      ar: 'يحتوي 3% NaCl على 513 صوديوم و513 كلور، بأسمولية تقارب 1026 ملي أسمول/ل.',
    },
  },
  {
    id: 'q6',
    number: 6,
    prompt: {
      en: 'Which major adverse effect led to strict restrictions on HES (Hydroxyethyl Starch) in critically ill and septic patients?',
      ar: 'ما التأثير الجانبي الرئيسي الذي أدى لتقييد استخدام HES في مرضى العناية والإنتان؟',
    },
    options: [
      { id: 'a', label: { en: 'Nephrotoxicity (AKI) and coagulopathy', ar: 'السمية الكلوية (AKI) واعتلال التخثر' } },
      { id: 'b', label: { en: 'Severe hypoglycemia', ar: 'نقص سكر دم شديد' } },
      { id: 'c', label: { en: 'Hyperkalemia from potassium content', ar: 'فرط بوتاسيوم الدم' } },
      { id: 'd', label: { en: 'Methemoglobinemia', ar: 'ميتهيموغلوبين الدم' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'HES causes nephrotoxicity (increased AKI and dialysis), impaired platelet function/coagulation abnormalities, bleeding risk, and hyperamylasemia.',
      ar: 'يسبب HES سمية كلوية حادة واضطراباً في الصفيحات والتخثر مع خطر النزف وارتفاع الأميلاز.',
    },
  },
  {
    id: 'q7',
    number: 7,
    prompt: {
      en: 'Which IV fluid is primarily used for pure free water replacement in hypernatremia (once shock is excluded)?',
      ar: 'أي سائل وريدي يُستخدم أساساً لتعويض الماء الحر في فرط صوديوم الدم (بعد نفي الصدمة)؟',
    },
    options: [
      { id: 'a', label: { en: 'D5W', ar: 'D5W' } },
      { id: 'b', label: { en: '3% NaCl', ar: '3% NaCl' } },
      { id: 'c', label: { en: 'Normal Saline 0.9%', ar: '0.9% NaCl' } },
      { id: 'd', label: { en: 'Albumin 25%', ar: 'ألبومين 25%' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'D5W provides 0 mEq/L Na⁺ and distributes across Total Body Water (~664 mL/L ICF), making it ideal for free water replacement.',
      ar: 'يوفر D5W صوديوم 0 ويتوزع في إجمالي ماء الجسم (~664 مل/ل داخل خلوي)، ما يجعله مثالياً لتعويض الماء الحر.',
    },
  },
  {
    id: 'q8',
    number: 8,
    prompt: {
      en: 'Using the standard 30 mL/kg/day adult baseline, what is the baseline daily maintenance fluid requirement for a 70 kg patient?',
      ar: 'وفق القاعدة القياسية 30 مل/كغ/يوم للبالغين، ما الحاجة اليومية القاعدية لمريض وزنه 70 كغ؟',
    },
    options: [
      { id: 'a', label: { en: '1400 mL/day', ar: '1400 مل/يوم' } },
      { id: 'b', label: { en: '2100 mL/day', ar: '2100 مل/يوم' } },
      { id: 'c', label: { en: '2800 mL/day', ar: '2800 مل/يوم' } },
      { id: 'd', label: { en: '3500 mL/day', ar: '3500 مل/يوم' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: '70 kg × 30 mL/kg/day = 2100 mL/day (87.5 mL/hr), before adding adjustments for fever (+10% per °C above 37.2°C) or extra losses.',
      ar: '70 كغ × 30 مل/كغ/يوم = 2100 مل/يوم (قبل إضافة تعديل الحمى أو الخسائر الإضافية).',
    },
  },
  {
    id: 'q9',
    number: 9,
    prompt: {
      en: 'A patient presents with seizures and serum Na⁺ 112 mEq/L (severe symptomatic hyponatremia). What fluid is required immediately?',
      ar: 'مريض يراجع باختلاجات وصوديوم مصل 112 مك/ل (نقص صوديوم عرضي شديد). ما السائل المطلوب فوراً؟',
    },
    options: [
      { id: 'a', label: { en: 'D5W', ar: 'D5W' } },
      { id: 'b', label: { en: '0.45% NaCl', ar: '0.45% NaCl' } },
      { id: 'c', label: { en: '3% NaCl under monitored protocol', ar: '3% NaCl ضمن بروتوكول مراقب' } },
      { id: 'd', label: { en: 'Albumin 5%', ar: 'ألبومين 5%' } },
    ],
    correctOptionId: 'c',
    explanation: {
      en: '3% NaCl rapidly reverses acute cerebral edema and stops hyponatremic seizures, with strict serial Na⁺ monitoring to prevent overly rapid correction.',
      ar: 'يعكس 3% NaCl الوذمة الدماغية الحادة ويوقف الاختلاجات، مع مراقبة متسلسلة للصوديوم لمنع التصحيح المفرط.',
    },
  },
  {
    id: 'q10',
    number: 10,
    prompt: {
      en: 'An 82-year-old nursing home resident arrives with poor intake, low BP, confusion, and low urine output. What must you assess immediately?',
      ar: 'مسن بعمر 82 عاماً يصل بقلة وارد فموي وهبوط ضغط وتخليط ذهني وشح بول. ما الذي يجب تقييمه فوراً؟',
    },
    options: [
      { id: 'a', label: { en: 'Volume status and tissue perfusion (plus electrolytes & renal function)', ar: 'حالة الحجم والتروية النسيجية (مع الشوارد ووظائف الكلية)' } },
      { id: 'b', label: { en: 'Serum amylase only', ar: 'أميلاز المصل فقط' } },
      { id: 'c', label: { en: 'Immediate administration of 2 L D5W without vitals', ar: 'إعطاء 2 لتر D5W فوراً دون فحص العلامات الحيوية' } },
      { id: 'd', label: { en: 'Routine Albumin 25% for nutritional support', ar: 'ألبومين 25% روتينياً للدعم الغذائي' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'Always assess volume status and organ perfusion (BP, HR, mental status, urine output, electrolytes, BUN/Cr) and restore circulating volume cautiously while monitoring response.',
      ar: 'يجب تقييم الحجم والتروية (الضغط، النبض، الوعي، الصادر البولي، الشوارد، الكلية) واستعادة الحجم الدوراني بحذر مع مراقبة الاستجابة.',
    },
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'crystalloid-master',
    title: { en: 'Crystalloid Master', ar: 'خبير البلورانيات' },
    description: {
      en: 'Completed all 7 Crystalloid cases (D5W, 0.9% NaCl, 0.45% NaCl, 3% NaCl, RL)',
      ar: 'إتمام جميع حالات البلورانيات السبع',
    },
    criterionType: 'category',
    criterionValue: 'crystalloids',
  },
  {
    id: 'colloid-expert',
    title: { en: 'Colloid Expert', ar: 'خبير الغروانيات' },
    description: {
      en: 'Completed all 4 Colloid cases (Albumin 25%, Albumin 5%, HES, Dextran)',
      ar: 'إتمام جميع حالات الغروانيات الأربع',
    },
    criterionType: 'category',
    criterionValue: 'colloids',
  },
  {
    id: 'blood-specialist',
    title: { en: 'Transfusion Ready', ar: 'جاهز لنقل الدم' },
    description: {
      en: 'Completed all 4 Blood Product cases (pRBC, FFP, Platelets, Cryo)',
      ar: 'إتمام جميع حالات مشتقات الدم الأربع',
    },
    criterionType: 'category',
    criterionValue: 'blood',
  },
  {
    id: 'er-ready',
    title: { en: 'ER Ready', ar: 'جاهز للطوارئ' },
    description: {
      en: 'Completed every Emergency Room (ER) case scenario',
      ar: 'إتمام جميع حالات قسم الطوارئ',
    },
    criterionType: 'setting',
    criterionValue: 'ER',
  },
  {
    id: 'icu-ready',
    title: { en: 'ICU Ready', ar: 'جاهز للعناية المركزة' },
    description: {
      en: 'Completed every Intensive Care Unit (ICU) case scenario',
      ar: 'إتمام جميع حالات العناية المركزة',
    },
    criterionType: 'setting',
    criterionValue: 'ICU',
  },
  {
    id: 'quiz-honors',
    title: { en: 'Critical Care Honors', ar: 'امتياز العناية الحرجة' },
    description: {
      en: 'Scored 80% or higher on the 10-question Final Quiz',
      ar: 'تحقيق 80% فأعلى في الاختبار النهائي',
    },
    criterionType: 'quiz',
    criterionValue: '8',
  },
];
