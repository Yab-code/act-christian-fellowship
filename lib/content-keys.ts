// The slim CMS: every piece of page text an admin may edit, with its default.
// A row in public.site_content with the same key overrides the default.
// To add an editable field, add an entry here and read it with getContent().

export type ContentField = {
  label: string;
  /** "text" = one line, "long" = paragraph(s), "markdown" = rendered as Markdown */
  kind: "text" | "long" | "markdown";
  /** Same value in both languages (email, phone, URLs). Only value_en is used. */
  shared?: boolean;
  en: string;
  am: string;
};

export const CONTENT_FIELDS = {
  "site.name": {
    label: "Site name",
    kind: "text",
    en: "ACT Christian Fellowship",
    am: "የኤሲቲ ክርስቲያን ህብረት",
  },
  "site.tagline": {
    label: "Tagline (footer and search results)",
    kind: "long",
    en: "The Christian students' fellowship of ACT, meeting every Monday at 5 Kilo Mekane Eyesus Church.",
    am: "በየሰኞው በ5 ኪሎ መካነ ኢየሱስ ቤተ ክርስቲያን የሚሰበሰብ የኤሲቲ ክርስቲያን ተማሪዎች ህብረት።",
  },
  "home.title": {
    label: "Home page heading",
    kind: "text",
    en: "One fellowship. Christ at the centre.",
    am: "አንድ ህብረት። ክርስቶስ መሃል ላይ።",
  },
  "home.intro": {
    label: "Home page introduction",
    kind: "long",
    en: "We are the Christian students' fellowship of ACT. Every Monday we gather at 5 Kilo Mekane Eyesus Church for the Word, discussion, prayer and worship.",
    am: "እኛ የኤሲቲ ክርስቲያን ተማሪዎች ህብረት ነን። በየሰኞው ለእግዚአብሔር ቃል፣ ለውይይት፣ ለጸሎትና ለአምልኮ በ5 ኪሎ መካነ ኢየሱስ ቤተ ክርስቲያን እንሰበሰባለን።",
  },
  "home.verse_text": {
    label: "Featured verse",
    kind: "long",
    en: "“Therefore, as you received Christ Jesus the Lord, so walk in him, rooted and built up in him and established in the faith.”",
    am: "“እንግዲህ ጌታን ክርስቶስ ኢየሱስን እንደ ተቀበላችሁት በእርሱ ተመላለሱ፤ ሥር ሰዳችሁ በእርሱ ታነጹ፤ እንደ ተማራችሁትም በእምነት ጽኑ።”",
  },
  "home.verse_ref": {
    label: "Featured verse reference",
    kind: "text",
    en: "Colossians 2:6–7",
    am: "ቆላስይስ 2፥6–7",
  },
  "meeting.time": {
    label: "Monday meeting time",
    kind: "text",
    en: "About 4:30 – 6:00 PM (10:30 – 12:00 Ethiopian time)",
    am: "ከቀኑ 10:30 – 12:00 ሰዓት አካባቢ",
  },
  "about.title": {
    label: "About page heading",
    kind: "text",
    en: "About us",
    am: "ስለ እኛ",
  },
  "about.body": {
    label: "About page text",
    kind: "markdown",
    en: "ACT Christian Fellowship is the fellowship of Christian students at ACT (American College of Technology).\n\nWe meet every Monday at 5 Kilo Mekane Eyesus Church, under the coordination of EvaSUE, the Evangelical Students' Union of Ethiopia.\n\n## How we serve\n\nFour teams serve the fellowship: Worship, Word of God, Music and Prayer.\n\nOur media team records our gatherings. Afterwards it posts the discussion themes and sermon notes on Telegram, Instagram and TikTok, so no one has to miss what was shared.",
    am: "የኤሲቲ ክርስቲያን ህብረት በኤሲቲ (American College of Technology) የሚማሩ ክርስቲያን ተማሪዎች ህብረት ነው።\n\nበየሰኞው በ5 ኪሎ መካነ ኢየሱስ ቤተ ክርስቲያን እንሰበሰባለን። ህብረታችን በኢቫሱ (EvaSUE) ማስተባበር ስር ነው።\n\n## እንዴት እናገለግላለን\n\nአራት ቡድኖች ህብረቱን ያገለግላሉ፦ የአምልኮ፣ የእግዚአብሔር ቃል፣ የሙዚቃና የጸሎት ቡድኖች።\n\nየሚዲያ ቡድናችን ስብሰባዎቻችንን ይቀርጻል። ከዚያም የውይይት ርዕሶችንና የስብከት ማስታወሻዎችን በቴሌግራም፣ በኢንስታግራምና በቲክቶክ ያጋራል።",
  },
  "prayer.intro": {
    label: "Prayer page introduction",
    kind: "long",
    en: "Whatever you are carrying, you do not have to carry it alone. Share it with our prayer team, with your name or anonymously.",
    am: "የተሸከሙት ምንም ይሁን ብቻዎን መሸከም የለብዎትም። በስምዎ ወይም ስምዎ ሳይገለጽ ለጸሎት ቡድናችን ያካፍሉ።",
  },
  "contact.intro": {
    label: "Contact page introduction",
    kind: "long",
    en: "Questions about gatherings or want to get involved? Reach us here.",
    am: "ስለ ስብሰባዎች ጥያቄ አለዎት ወይም መሳተፍ ይፈልጋሉ? እዚህ ያግኙን።",
  },
  "contact.email": { label: "Contact email", kind: "text", shared: true, en: "", am: "" },
  "contact.phone": { label: "Contact phone", kind: "text", shared: true, en: "", am: "" },
  "contact.location": {
    label: "Where we meet",
    kind: "long",
    en: "5 Kilo Mekane Eyesus Church",
    am: "5 ኪሎ መካነ ኢየሱስ ቤተ ክርስቲያን",
  },
  "contact.telegram_url": {
    label: "Telegram link",
    kind: "text",
    shared: true,
    en: "https://t.me/ACT_FELLOW",
    am: "",
  },
  "contact.instagram_url": {
    label: "Instagram link",
    kind: "text",
    shared: true,
    en: "https://www.instagram.com/act_cfs/",
    am: "",
  },
  "contact.tiktok_url": {
    label: "TikTok link",
    kind: "text",
    shared: true,
    en: "https://www.tiktok.com/@act_cfs",
    am: "",
  },
} as const satisfies Record<string, ContentField>;

export type ContentKey = keyof typeof CONTENT_FIELDS;

export const CONTENT_KEYS = Object.keys(CONTENT_FIELDS) as ContentKey[];

export function isContentKey(value: string): value is ContentKey {
  return Object.prototype.hasOwnProperty.call(CONTENT_FIELDS, value);
}
