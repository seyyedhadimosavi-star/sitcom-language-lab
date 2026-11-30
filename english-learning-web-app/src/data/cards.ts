/* ─────────────────────────────────────────────────────────────
   📦 DATASOURCE — کارت‌های یادگیری «دو و نیم مرد»

   ➕ برای افزودن کارت شمارهٔ ۲، ۳ و بعدی:
   فقط یک شیء جدید به انتهای آرایهٔ `studyCards` اضافه کن.
   همهٔ UI (لیست کناری، فلش‌کارد، آکوردئون‌ها، پیشرفت) به شکل
   خودکار بر اساس همین آرایه ساخته می‌شود. نیازی به تغییر کد
   کامپوننت‌ها نیست.
   ───────────────────────────────────────────────────────────── */

export interface CardExample {
  en: string;
  fa: string;
  /** بخشی از جمله که باید هایلایت شود (برای نمایش بصری) */
  highlight?: string;
}

export interface GrammarNote {
  /** جملهٔ نمونه با تجزیهٔ گرامری */
  pattern: string;
  patternParts: { text: string; role: "aux" | "verb" | "idiom" | "rest" }[];
  noteFa: string;
  possessiveTable: { subject: string; possessive: string; example: string }[];
  tableHeaders?: { subject: string; possessive: string; example: string };
  legend?: { role: "aux" | "verb" | "idiom" | "rest"; label: string }[];
  extraFa: string;
}

export interface RelatedIdiom {
  idiom: string;
  ipa?: string;
  meaningFa: string;
}

export interface VocabCard {
  /** شناسهٔ یکتا — ترتیبی */
  id: number;
  /** عنوان فارسی کارت */
  persianTitle: string;
  /** عنوان انگلیسی کوچک (اختیاری) */
  englishTitle: string;
  /** اصطلاح کلیدی انگلیسی */
  idiom: string;
  /** تلفظ اصطلاح /IPA/ */
  idiomIpa: string;
  /** جملهٔ هدف که در سریال می‌شنوی */
  targetSentence: string;
  /** بخشی از جملهٔ هدف که هایلایت می‌شود */
  sentenceHighlight: string;
  /** «مرور تا...» — برچسب دسته‌بندی */
  category: string;
  /** سطح دشواری */
  level: "A2" | "B1" | "B2" | "C1";
  /** مدت تقریبی مطالعه (دقیقه) */
  minutes: number;
  /** معنی تحت‌اللفظی */
  literalMeaning: string;
  /** معنی واقعی و کاربرد */
  actualMeaning: string;
  /** لحن و حس‌وحال جمله */
  tone?: string;
  /** ریشه یا زمینهٔ کاربرد اصطلاح */
  origin: string;
  originTimeline: { era: string; text: string; current?: boolean }[];
  /** ساختار گرامری */
  grammar: GrammarNote;
  /** یادداشت تلفظ /θruː/ */
  pronunciation: {
    word: string;
    ipa: string;
    noteFa: string;
    homophones: { word: string; ipa: string; fa: string }[];
    tipFa: string;
    /** جملهٔ دشوارخوانی نمایشی با هر دو کلمه */
    tongueTwister: string;
    tongueTwisterFa: string;
    tongueTwisterHighlight?: string;
  };
  /** معادل‌های فارسی — روزمره/استاندارد و محاوره‌ای/کوچه‌بازاری */
  equivalents: {
    standard: string[];
    colloquial: string[];
  };
  /** اصطلاحات هم‌خانواده */
  relatedIdioms?: RelatedIdiom[];
  /** مثال‌های کاربردی */
  examples: CardExample[];
  /** تگ‌های آزاد برای جستجوی آینده */
  tags: string[];
}

/* ════════════════════════════════════════════
   کارت شماره ۱ — «دروغ شاخ‌دار گفتن»
   ════════════════════════════════════════════ */

export const studyCards: VocabCard[] = [
  {
    id: 1,
    persianTitle: "دروغ شاخ‌دار گفتن",
    englishTitle: "The Big, Shameless Lie",
    idiom: "To lie through one's teeth",
    idiomIpa: "/laɪ θruː wʌnz tiːθ/",
    targetSentence: "He's lying through his teeth.",
    sentenceHighlight: "lying through his teeth",
    category: "اصطلاح (Idiom)",
    level: "B2",
    minutes: 6,
    literalMeaning: "از میان دندان‌های خود دروغ گفتن",
    actualMeaning:
      "گفتن یک دروغِ کاملاً آشکار، بزرگ و وقیحانه؛ طوری که گوینده خودش هم می‌داند دروغ می‌گوید اما بدون خجالت آن را بیان می‌کند.",
    origin:
      "برگرفته از قرن چهاردهم میلادی در انگلستان؛ ابتدا صورت «to lie in one's throat» به معنی «دروغی از عمق گلو» به کار می‌رفت، که بعداً به تصویرِ کسی تغییر یافت که با دندان‌های کلید شده و پوزخند، بدون شرم دروغ را پرتاب می‌کند.",
    originTimeline: [
      { era: "قرن ۱۴ میلادی", text: "«to lie in one's throat» — دروغی از عمق گلو" },
      { era: "قرن ۱۶–۱۷", text: "تصویرِ دهنِ نیمه‌باز و دندان‌های کلید‌شده رایج شد" },
      { era: "امروز", text: "«to lie through one's teeth» — دروغِ بی‌شرمانه و آشکار", current: true },
    ],
    grammar: {
      pattern: "He's lying through his teeth.",
      patternParts: [
        { text: "He", role: "rest" },
        { text: "'s lying", role: "aux" },
        { text: " through ", role: "rest" },
        { text: "his", role: "verb" },
        { text: " teeth.", role: "idiom" },
      ],
      noteFa:
        "زمان حال استمراری (Present Continuous): فاعل + am/is/are + فعل(-ing). دقت کن که ضمیر ملکی بعد از «through» باید با فاعل جمله هماهنگ باشد.",
      possessiveTable: [
        { subject: "I", possessive: "my", example: "I'm lying through my teeth." },
        { subject: "You", possessive: "your", example: "You're lying through your teeth." },
        { subject: "He", possessive: "his", example: "He's lying through his teeth." },
        { subject: "She", possessive: "her", example: "She's lying through her teeth." },
        { subject: "They", possessive: "their", example: "They're lying through their teeth." },
      ],
      extraFa:
        "گذشته هم رایج است: «He lied through his teeth» (عین آب خوردن دروغ گفت). در حالت استمراری، تاکید روی این است که «همین حالا» دارد دروغ شاخ‌دار می‌گوید.",
    },
    pronunciation: {
      word: "through",
      ipa: "/θruː/",
      noteFa: "«through» و «threw» دقیقاً هم‌تلفظ‌اند؛ فقط املا و معنی فرق می‌کند. به این پدیده «Homophone» (هم‌تلفظ) می‌گویند.",
      homophones: [
        { word: "through", ipa: "/θruː/", fa: "از میان، از درون (حرف اضافه)" },
        { word: "threw", ipa: "/θruː/", fa: "گذشتهٔ throw = پرتاب کرد" },
      ],
      tipFa:
        "صدای /θ/ را بساز: نوک زبان را کمی بین دندان‌های جلو بگذار و هوا را آرام بیرون بده — مثل فارسی‌زبان‌ها «ث» نگو؛ «س» هم نیست!",
      tongueTwister: "I threw the ball through the window.",
      tongueTwisterFa: "توپ را از میان پنجره پرتاب کردم. (هر دو کلمه در یک جمله!)",
      tongueTwisterHighlight: "threw the ball through",
    },
    equivalents: {
      standard: [
        "داره دروغ شاخ‌دار می‌گه",
        "تو روز روشن داره دروغ می‌گه",
        "عین آب خوردن داره دروغ می‌گه",
        "تو چشمام نگاه می‌کنه و دروغ می‌گه",
      ],
      colloquial: [
        "عین سگ داره دروغ می‌گه!",
        "از سر تا پاش داره دروغ می‌باره!",
        "داره خالی می‌بنده",
        "یه کلمه راست تو حرفاش نیست!",
      ],
    },
    examples: [
      {
        en: "Don't believe a word he says — he's lying through his teeth.",
        fa: "یک کلمه از حرفاش رو هم باور نکن؛ داره دروغ شاخ‌دار می‌گه.",
        highlight: "lying through his teeth",
      },
      {
        en: "She looked me right in the eye and lied through her teeth.",
        fa: "مستقیم تو چشمام نگاه کرد و عین آب خوردن دروغ گفت.",
        highlight: "lied through her teeth",
      },
    ],
    tags: ["idiom", "deception", "lying", "b2", "character-dialogue"],
  },
  {
    id: 2,
    persianTitle: "منظورت رو گرفتم / حرفت رو قبول دارم",
    englishTitle: "Point Taken",
    idiom: "Point taken",
    idiomIpa: "/pɔɪnt ˈteɪ.kən/",
    targetSentence: "But point taken.",
    sentenceHighlight: "point taken",
    category: "اصطلاح (Idiom)",
    level: "B1",
    minutes: 5,
    literalMeaning: "نکته گرفته شد",
    actualMeaning:
      "وقتی در یک بحث یا مکالمه، طرف مقابل حرفی می‌زند یا استدلالی می‌آورد که منطقی است، از این عبارت استفاده می‌کنید تا نشان دهید: «حرفت رو فهمیدم، منطقی بود و قبولش دارم» (حتی اگر از شنیدنش خیلی خوشتان نیامده باشد یا هنوز سر مواضع دیگر خود باشید).",
    tone:
      "این اصطلاح یک عقب‌نشینی محترمانه یا تسلیم شدن در برابر منطقِ طرف مقابل است. وقتی با کلمهٔ But ترکیب می‌شود، یعنی گوینده اول کمی از خودش دفاع کرده اما در نهایت می‌گوید: «...ولی خب، حرفت درسته».",
    origin:
      "«Point taken» شکل کوتاه و محاوره‌ایِ پذیرفتن نکتهٔ طرف مقابل است: صورت کاملِ مجهول می‌تواند «Your point has been taken» باشد و در گفتار، بخش‌هایی که از بافت روشن‌اند حذف می‌شوند.",
    originTimeline: [
      { era: "شکل کامل", text: "Your point has been taken — نکتهٔ تو پذیرفته شده است" },
      { era: "گفتار روزمره", text: "Point taken — حذف Your و has been از جمله", current: true },
    ],
    grammar: {
      pattern: "Your point has been taken.",
      patternParts: [
        { text: "Your ", role: "rest" },
        { text: "point ", role: "idiom" },
        { text: "has been ", role: "aux" },
        { text: "taken.", role: "verb" },
      ],
      noteFa:
        "حذف در مکالمه (Ellipsis): شکل کامل در حالت مجهول «Your point has been taken» است. در گفتار روزمره بخش‌های قابل‌فهم از بافت، یعنی «Your» و «has been»، حذف می‌شوند و «Point taken» باقی می‌ماند. شکل کاملِ ساده‌ترِ «Your point is taken» نیز برای توضیح این عبارت به کار می‌رود.",
      possessiveTable: [
        {
          subject: "Your point has been taken.",
          possessive: "Point taken.",
          example: "Your و has been در مکالمه حذف شده‌اند.",
        },
      ],
      tableHeaders: {
        subject: "صورت کامل",
        possessive: "صورت محاوره‌ای",
        example: "نکتهٔ حذف",
      },
      legend: [
        { role: "idiom", label: "هستهٔ جمله (point)" },
        { role: "aux", label: "فعل کمکی در ساختار مجهول" },
        { role: "verb", label: "قسمت سوم فعل (taken)" },
      ],
      extraFa:
        "در جملهٔ هدف، «But» نشان می‌دهد گوینده پیش‌تر کمی از موضع خودش دفاع کرده است؛ با این حال، نکتهٔ منطقی طرف مقابل را می‌پذیرد.",
    },
    pronunciation: {
      word: "Point taken",
      ipa: "/pɔɪnt ˈteɪ.kən/",
      noteFa: "تلفظ عبارت کلیدی «Point taken»: /pɔɪnt ˈteɪ.kən/.",
      homophones: [],
      tipFa: "تکیهٔ اصلی روی هجای /ˈteɪ/ در واژهٔ taken است.",
      tongueTwister: "But point taken—your point has been taken.",
      tongueTwisterFa: "ولی خب، حرفت رو قبول دارم—نکته‌ات پذیرفته شده.",
      tongueTwisterHighlight: "point taken",
    },
    equivalents: {
      standard: ["منظورت رو گرفتم", "حرفت رو قبول دارم", "نکته‌ی درستی گفتی"],
      colloquial: ["حق با توئه", "قبوله، حرفی توش نیست", "باشه، این یه تیکه رو راست می‌گی", "گرفتم چی می‌گی"],
    },
    relatedIdioms: [
      { idiom: "Fair enough", meaningFa: "منطقیه / قبول دارم" },
      { idiom: "Touché", ipa: "/tuːˈʃeɪ/", meaningFa: "زدی به هدف! / امتیاز برای تو!" },
    ],
    examples: [
      {
        en: "I still think it’s expensive, but point taken—it will save us a lot of time.",
        fa: "هنوز فکر می‌کنم گرونه، ولی حرفت رو قبول دارم—خیلی تو وقتمون صرفه‌جویی می‌کنه.",
        highlight: "point taken",
      },
      {
        en: "A: 'You shouldn't drive when you're this tired.' — B: 'Point taken. I'll call a cab.'",
        fa: "الف: «وقتی انقدر خسته‌ای نباید رانندگی کنی.» — ب: «حق با توئه / منظورت رو گرفتم. یه تاکسی می‌گیرم.»",
        highlight: "Point taken",
      },
    ],
    tags: ["idiom", "agreement", "ellipsis", "conversation", "b1"],
  },
];

/* ── کارت‌هایی که هنوز «به‌زودی» هستند (فقط نمایشی) ──
   وقتی کارت واقعی را به studyCards اضافه کنی، این جایگاه‌ها
   خودکار تکمیل می‌شوند. */
export const COMING_SOON_COUNT = 5;

export const episodeMeta = {
  season: 1,
  number: 1,
  kind: "Pilot",
  titleFa: "خانهٔ ساحلی مالیبو",
  titleEn: "Malibu Beach House",
  cast: ["Jon Cryer", "Charlie Sheen", "Angus T. Jones"],
  genre: "کمدی موقعیت (Sitcom) · طنز خانوادگی",
};

/* وضعیت‌های ممکن برای هر کارت (با localStorage همگام می‌شود) */
export type CardStatus = "new" | "learned" | "review";
