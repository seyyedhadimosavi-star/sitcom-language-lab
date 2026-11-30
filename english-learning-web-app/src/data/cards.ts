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
  extraFa: string;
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
  /** ریشهٔ اصطلاح */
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
  };
  /** معادل‌های فارسی — روزمره/استاندارد و محاوره‌ای/کوچه‌بازاری */
  equivalents: {
    standard: string[];
    colloquial: string[];
  };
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
