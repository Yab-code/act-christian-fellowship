// UI strings. The site is English only for now: getLanguage() always returns
// "en". The older Amharic strings are kept (unused) in case the language
// switch comes back; new strings may be English only, and translate() falls
// back to English. Page content that admins edit lives in lib/content.ts.

export const LANGUAGES = ["en", "am"] as const;
export type Language = (typeof LANGUAGES)[number];

export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "am";
}

type Entry = { en: string; am?: string };

export const dictionary = {
  // Navigation
  nav_home: { en: "Home", am: "መነሻ" },
  nav_about: { en: "About", am: "ስለ እኛ" },
  nav_articles: { en: "Articles", am: "ጽሑፎች" },
  nav_pray: { en: "Prayer Request", am: "የጸሎት ጥያቄ" },
  nav_contact: { en: "Contact", am: "ያግኙን" },
  nav_write: { en: "Write", am: "ይጻፉ" },
  nav_account: { en: "My account", am: "የእኔ መለያ" },
  nav_login: { en: "Log in", am: "ይግቡ" },
  nav_signup: { en: "Sign up", am: "ይመዝገቡ" },
  nav_logout: { en: "Log out", am: "ይውጡ" },
  nav_admin: { en: "Admin", am: "አስተዳደር" },
  nav_prayer_team: { en: "Prayer team", am: "የጸሎት ቡድን" },
  switch_language: { en: "አማርኛ", am: "English" },

  // Common
  save: { en: "Save", am: "አስቀምጥ" },
  cancel: { en: "Cancel", am: "ሰርዝ" },
  delete: { en: "Delete", am: "አጥፋ" },
  edit: { en: "Edit", am: "አስተካክል" },
  submit: { en: "Submit", am: "ላክ" },
  saved: { en: "Saved.", am: "ተቀምጧል።" },
  optional: { en: "optional", am: "አማራጭ" },
  english: { en: "English", am: "እንግሊዝኛ" },
  amharic: { en: "Amharic", am: "አማርኛ" },
  all: { en: "All", am: "ሁሉም" },
  previous: { en: "Previous", am: "ቀዳሚ" },
  next: { en: "Next", am: "ቀጣይ" },
  error_generic: { en: "Something went wrong. Please try again.", am: "ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።" },
  confirm_delete: { en: "Delete this permanently?", am: "ይህን በቋሚነት ማጥፋት ይፈልጋሉ?" },

  // Home, about, contact and footer
  home_cta_pray: { en: "Send a prayer request", am: "የጸሎት ጥያቄ ይላኩ" },
  home_cta_telegram: { en: "Join us on Telegram", am: "በቴሌግራም ይቀላቀሉን" },
  every_monday: { en: "Every Monday", am: "በየሰኞው" },
  when: { en: "When", am: "መቼ" },
  where: { en: "Where", am: "የት" },
  coordination: { en: "Coordination", am: "ማስተባበር" },
  under_evasue: {
    en: "Under the coordination of EvaSUE, the Evangelical Students' Union of Ethiopia.",
    am: "በኢቫሱ (EvaSUE) ማስተባበር ስር።",
  },
  open_in_maps: { en: "Open in Google Maps", am: "በጉግል ካርታ ይክፈቱ" },
  rhythm_title: { en: "One month, four Mondays", am: "አንድ ወር፣ አራት ሰኞዎች" },
  rhythm_intro: {
    en: "Every month follows the same order, so you always know what the next Monday holds.",
    am: "እያንዳንዱ ወር አንድ ዓይነት ቅደም ተከተል ይከተላል፤ ስለዚህ የሚቀጥለው ሰኞ ምን እንደሚኖረው ሁልጊዜ ያውቃሉ።",
  },
  week: { en: "Week", am: "ሳምንት" },
  rhythm_sermon: { en: "Sermon", am: "ስብከት" },
  rhythm_sermon_body: { en: "A message from the Word of God.", am: "ከእግዚአብሔር ቃል የሚቀርብ መልእክት።" },
  rhythm_discussion: { en: "Discussion & reflection", am: "ውይይትና ማሰላሰል" },
  rhythm_discussion_body: {
    en: "We talk through a theme together and reflect on it.",
    am: "በአንድ ርዕስ ላይ አብረን እንወያያለን፤ እናሰላስላለን።",
  },
  rhythm_prayer: { en: "Prayer & worship night", am: "የጸሎትና የአምልኮ ምሽት" },
  rhythm_prayer_body: { en: "A Monday given to prayer and worship.", am: "ለጸሎትና ለአምልኮ የተሰጠ ሰኞ።" },
  teams_title: { en: "Four teams serve the fellowship", am: "አራት ቡድኖች ህብረቱን ያገለግላሉ" },
  team_worship: { en: "Worship", am: "አምልኮ" },
  team_word: { en: "Word of God", am: "የእግዚአብሔር ቃል" },
  team_music: { en: "Music", am: "ሙዚቃ" },
  team_prayer: { en: "Prayer", am: "ጸሎት" },
  media_title: { en: "Missed a Monday?", am: "ሰኞን አመለጥዎት?" },
  media_body: {
    en: "Our media team records our gatherings. Afterwards it posts the discussion themes and sermon notes on our channels.",
    am: "የሚዲያ ቡድናችን ስብሰባዎቻችንን ይቀርጻል። ከዚያም የውይይት ርዕሶችንና የስብከት ማስታወሻዎችን በገጾቻችን ላይ ያጋራል።",
  },
  soon_title: { en: "Coming soon", am: "በቅርቡ" },
  soon_bible_title: { en: "Online Bible study", am: "የኦንላይን መጽሐፍ ቅዱስ ጥናት" },
  soon_bible_body: { en: "A Bible study in our Telegram group.", am: "በቴሌግራም ግሩፓችን ውስጥ የሚካሄድ የመጽሐፍ ቅዱስ ጥናት።" },
  soon_prayer_title: { en: "Weekday prayer", am: "የሳምንቱ አጋማሽ ጸሎት" },
  soon_prayer_body: {
    en: "A prayer session on one weekday afternoon, besides Monday.",
    am: "ከሰኞ ሌላ በአንድ የሳምንቱ ቀን ከሰዓት በኋላ የሚደረግ የጸሎት ጊዜ።",
  },
  view_all: { en: "View all", am: "ሁሉንም ይመልከቱ" },
  learn_more: { en: "More about us", am: "ስለ እኛ ተጨማሪ" },
  follow_us: { en: "Follow us", am: "ይከተሉን" },
  visit_us: { en: "Visit us", am: "ይጎብኙን" },
  explore: { en: "Explore", am: "ያስሱ" },

  // Monday poster
  next_gathering: { en: "Next gathering", am: "ቀጣዩ ስብሰባ" },
  monday_1: { en: "1st Monday", am: "1ኛ ሰኞ" },
  monday_2: { en: "2nd Monday", am: "2ኛ ሰኞ" },
  monday_3: { en: "3rd Monday", am: "3ኛ ሰኞ" },
  monday_4: { en: "4th Monday", am: "4ኛ ሰኞ" },
  monday_5: { en: "5th Monday", am: "5ኛ ሰኞ" },
  rhythm_open: { en: "Open Monday", am: "ክፍት ሰኞ" },
  rhythm_open_body: {
    en: "A fifth Monday has no fixed programme. Check our Telegram for what's on.",
    am: "አምስተኛው ሰኞ ቋሚ መርሐ ግብር የለውም። ምን እንዳለ በቴሌግራማችን ይመልከቱ።",
  },
  live_now: { en: "Happening now", am: "አሁን እየተካሄደ ነው" },
  add_to_calendar: { en: "Add to calendar", am: "ቀን መቁጠሪያ ላይ ያክሉ" },
  directions: { en: "Directions", am: "አቅጣጫ" },
  month_intro: {
    en: "Every Monday of the month has its own kind of gathering.",
    am: "የወሩ እያንዳንዱ ሰኞ የራሱ የሆነ የስብሰባ ዓይነት አለው።",
  },
  done: { en: "Done", am: "አልፏል" },
  up_next: { en: "Up next", am: "ቀጣይ" },
  photos_title: { en: "From our Mondays", am: "ከሰኞዎቻችን" },
  prayer_cta_title: { en: "Something on your heart?", am: "በልብዎ ያለ ነገር አለ?" },
  prayer_cta_body: {
    en: "Send it to our prayer team, with your name or anonymously.",
    am: "በስምዎ ወይም ስምዎ ሳይገለጽ ለጸሎት ቡድናችን ይላኩ።",
  },
  menu: { en: "Menu", am: "ምናሌ" },
  close: { en: "Close", am: "ዝጋ" },
  read_article: { en: "Read", am: "ያንብቡ" },

  // Auth
  email: { en: "Email", am: "ኢሜይል" },
  phone: { en: "Phone", am: "ስልክ" },
  where_we_meet: { en: "Where we meet", am: "የምንገናኝበት ቦታ" },
  password: { en: "Password", am: "የይለፍ ቃል" },
  display_name: { en: "Your name", am: "ስምዎ" },
  login_title: { en: "Log in", am: "ይግቡ" },
  signup_title: { en: "Create an account", am: "መለያ ይፍጠሩ" },
  forgot_password: { en: "Forgot your password?", am: "የይለፍ ቃልዎን ረሱት?" },
  reset_title: { en: "Reset your password", am: "የይለፍ ቃልዎን ይቀይሩ" },
  send_reset_link: { en: "Send reset link", am: "የመቀየሪያ ሊንክ ላክ" },
  new_password: { en: "New password", am: "አዲስ የይለፍ ቃል" },
  set_password: { en: "Set new password", am: "አዲስ የይለፍ ቃል አስቀምጥ" },
  password_updated: { en: "Your password has been updated.", am: "የይለፍ ቃልዎ ተቀይሯል።" },
  have_account: { en: "Already have an account?", am: "መለያ አለዎት?" },
  no_account: { en: "New here?", am: "አዲስ ነዎት?" },
  invalid_credentials: { en: "Wrong email or password.", am: "ኢሜይል ወይም የይለፍ ቃል ተሳስቷል።" },
  password_too_short: { en: "Password must be at least 8 characters.", am: "የይለፍ ቃል ቢያንስ 8 ፊደላት መሆን አለበት።" },
  name_required: { en: "Please enter your name.", am: "እባክዎ ስምዎን ያስገቡ።" },
  email_invalid: { en: "Please enter a valid email.", am: "እባክዎ ትክክለኛ ኢሜይል ያስገቡ።" },
  check_email_signup: {
    en: "Check your email and click the link to confirm your account.",
    am: "መለያዎን ለማረጋገጥ ኢሜይልዎን ከፍተው ሊንኩን ይጫኑ።",
  },
  check_email_reset: {
    en: "If that email has an account, a reset link is on its way.",
    am: "ኢሜይሉ መለያ ካለው የመቀየሪያ ሊንክ ተልኳል።",
  },
  link_invalid: {
    en: "This link is invalid or has expired. Please try again.",
    am: "ይህ ሊንክ ትክክል አይደለም ወይም ጊዜው አልፏል። እባክዎ እንደገና ይሞክሩ።",
  },

  // Articles
  articles_title: { en: "Articles", am: "ጽሑፎች" },
  latest_articles: { en: "Latest articles", am: "አዳዲስ ጽሑፎች" },
  no_articles: { en: "No articles yet.", am: "እስካሁን ጽሑፍ የለም።" },
  by_author: { en: "By", am: "ጸሐፊ፦" },
  write_article: { en: "Write an article", am: "ጽሑፍ ይጻፉ" },
  edit_article: { en: "Edit article", am: "ጽሑፍ ያስተካክሉ" },
  field_title: { en: "Title", am: "ርዕስ" },
  field_excerpt: { en: "Short summary", am: "አጭር ማጠቃለያ" },
  field_body: { en: "Article", am: "ጽሑፍ" },
  body_help: {
    en: "Markdown works: **bold**, *italic*, ## heading, - list, > quote, [link](https://...).",
    am: "Markdown ይሰራል፦ **ደማቅ**፣ *ዘመም*፣ ## ርዕስ፣ - ዝርዝር፣ > ጥቅስ፣ [ሊንክ](https://...)።",
  },
  field_language: { en: "Written in", am: "የተጻፈበት ቋንቋ" },
  field_cover: { en: "Cover image", am: "የሽፋን ምስል" },
  cover_help: { en: "JPG, PNG or WebP. Large images are shrunk automatically.", am: "JPG፣ PNG ወይም WebP። ትላልቅ ምስሎች በራሳቸው ይቀነሳሉ።" },
  remove_cover: { en: "Remove image", am: "ምስሉን አስወግድ" },
  uploading: { en: "Uploading…", am: "በመጫን ላይ…" },
  upload_failed: { en: "Image upload failed.", am: "ምስሉን መጫን አልተሳካም።" },
  save_draft: { en: "Save draft", am: "ረቂቅ አስቀምጥ" },
  submit_for_review: { en: "Submit for review", am: "ለግምገማ ላክ" },
  status_draft: { en: "Draft", am: "ረቂቅ" },
  status_pending: { en: "Waiting for review", am: "ግምገማ በመጠባበቅ ላይ" },
  status_published: { en: "Published", am: "ታትሟል" },
  status_rejected: { en: "Needs changes", am: "ማስተካከያ ያስፈልገዋል" },
  review_note: { en: "Note from the reviewer", am: "ከገምጋሚው የተሰጠ አስተያየት" },
  not_published_notice: {
    en: "Preview: this article is not published yet. Only you and admins can see it.",
    am: "ቅድመ እይታ፦ ይህ ጽሑፍ ገና አልታተመም። ማየት የሚችሉት እርስዎ እና አስተዳዳሪዎች ብቻ ናቸው።",
  },
  edit_published_warning: {
    en: "This article is published. Saving changes takes it offline until an admin approves it again.",
    am: "ይህ ጽሑፍ ታትሟል። ለውጥ ካስቀመጡ አስተዳዳሪ እንደገና እስኪያጸድቀው ድረስ ከድረ-ገጹ ይወርዳል።",
  },
  my_articles: { en: "My articles", am: "የእኔ ጽሑፎች" },
  title_required: { en: "Please add a title.", am: "እባክዎ ርዕስ ያስገቡ።" },
  body_required: { en: "Please write the article.", am: "እባክዎ ጽሑፉን ይጻፉ።" },


  // Prayer
  pray_title: { en: "Send a prayer request", am: "የጸሎት ጥያቄ ይላኩ" },
  pray_request: { en: "What can we pray with you about?", am: "ስለ ምን አብረንዎ እንጸልይ?" },
  pray_name: { en: "Your name", am: "ስምዎ" },
  pray_anonymous: { en: "Send anonymously", am: "ስሜ ሳይገለጽ ላክ" },
  pray_anonymous_help: {
    en: "Your name is not stored. Only the prayer team reads requests.",
    am: "ስምዎ አይቀመጥም። ጥያቄዎችን የሚያነቡት የጸሎት ቡድን አባላት ብቻ ናቸው።",
  },
  pray_privacy: {
    en: "Requests are read only by the fellowship's prayer team and are never published.",
    am: "ጥያቄዎች የሚነበቡት በህብረቱ የጸሎት ቡድን ብቻ ነው፤ በፍጹም አይታተሙም።",
  },
  pray_send: { en: "Send request", am: "ጥያቄውን ላክ" },
  pray_thanks_title: { en: "Thank you. We will pray with you.", am: "እናመሰግናለን። አብረንዎ እንጸልያለን።" },
  pray_thanks_body: {
    en: "Your request has reached the prayer team.",
    am: "ጥያቄዎ ለጸሎት ቡድኑ ደርሷል።",
  },
  pray_another: { en: "Send another request", am: "ሌላ ጥያቄ ይላኩ" },
  pray_too_short: { en: "Please write a little more (at least 5 characters).", am: "እባክዎ ትንሽ ተጨማሪ ይጻፉ (ቢያንስ 5 ፊደላት)።" },
  pray_rate_limited: {
    en: "Too many requests from your network. Please try again in an hour.",
    am: "ከእርስዎ ኔትወርክ ብዙ ጥያቄዎች ደርሰዋል። እባክዎ ከአንድ ሰዓት በኋላ ይሞክሩ።",
  },

  // Prayer team
  prayer_team_title: { en: "Prayer requests", am: "የጸሎት ጥያቄዎች" },
  anonymous: { en: "Anonymous", am: "ስም ያልተገለጸ" },
  mark_prayed: { en: "Mark prayed", am: "ተጸልዮበታል" },
  archive: { en: "Archive", am: "ወደ ማህደር" },
  reopen: { en: "Reopen", am: "እንደገና ክፈት" },
  prayer_open: { en: "Open", am: "ክፍት" },
  prayer_prayed: { en: "Prayed", am: "የተጸለየበት" },
  prayer_archived: { en: "Archived", am: "በማህደር" },
  no_requests: { en: "No requests here.", am: "እዚህ ምንም ጥያቄ የለም።" },

  // Account
  account_title: { en: "My account", am: "የእኔ መለያ" },
  your_role: { en: "Role", am: "ሚና" },

  // Roles
  role_member: { en: "Member", am: "አባል" },
  role_prayer_team: { en: "Prayer team", am: "የጸሎት ቡድን" },
  role_admin: { en: "Admin", am: "አስተዳዳሪ" },

  // Admin
  admin_title: { en: "Admin", am: "አስተዳደር" },
  admin_review: { en: "Review articles", am: "ጽሑፎችን ገምግም" },
  admin_members: { en: "Members", am: "አባላት" },
  admin_content: { en: "Site content", am: "የድረ-ገጽ ይዘት" },
  waiting_review: { en: "Waiting for review", am: "ግምገማ የሚጠብቁ" },
  recently_published: { en: "Recently published", am: "በቅርብ የታተሙ" },
  approve_publish: { en: "Approve & publish", am: "አጽድቅና አትም" },
  request_changes: { en: "Request changes", am: "ማስተካከያ ጠይቅ" },
  unpublish: { en: "Unpublish", am: "ከህትመት አውርድ" },
  note_for_author: { en: "Note for the author", am: "ለጸሐፊው አስተያየት" },
  nothing_waiting: { en: "Nothing waiting for review.", am: "ግምገማ የሚጠብቅ ነገር የለም።" },
  change_role: { en: "Change role", am: "ሚና ቀይር" },
  joined: { en: "Joined", am: "የተቀላቀሉበት" },
  published: { en: "Published", am: "ታትሟል" },
  hidden: { en: "Hidden", am: "የተደበቀ" },
  content_help: {
    en: "Leave a field empty to use the built-in default text.",
    am: "ነባሪውን ጽሑፍ ለመጠቀም መስኩን ባዶ ይተዉት።",
  },
  default_text: { en: "Default", am: "ነባሪ" },

  // ---- English only from here on (2026-12-20) ----
  nav_join: { en: "Join us" },

  team_worship_note: { en: "Leads the room in worship" },
  team_word_note: { en: "Sermons, discussion and the Bible" },
  team_music_note: { en: "The songs, and the people who play them" },
  team_prayer_note: { en: "Carries the fellowship in prayer" },
  team_media: { en: "Media" },
  team_media_note: { en: "Records Mondays and posts the notes" },
  team_unsure: { en: "Not sure yet" },
  team_unsure_note: { en: "Come first, choose later" },

  home_join_kicker: { en: "New at ACT?" },
  home_join_title: { en: "First year? Third year? Come anyway." },
  home_join_body: {
    en: "Whether you arrived at ACT this term or have been walking past 5 Kilo for years, there is a seat for you on Monday. Registering takes a minute, and it means we get to welcome you properly.",
  },
  home_join_cta: { en: "Register to join" },
  home_join_final: { en: "Final year" },
  home_join_welcome: { en: "welcome." },
  home_join_still: { en: "still welcome." },

  join_kicker: { en: "Join the fellowship" },
  join_title: { en: "Pull up a chair." },
  join_intro: {
    en: "Freshers, second years, third years, final years: if you study at ACT, you are welcome here. Tell us a little about yourself so we can welcome you properly.",
  },
  join_name: { en: "Full name" },
  join_year: { en: "Your year at ACT" },
  join_year_1: { en: "1st" },
  join_year_2: { en: "2nd" },
  join_year_3: { en: "3rd" },
  join_year_4: { en: "4th" },
  join_year_5: { en: "5th+" },
  join_year_word: { en: "year" },
  join_hello_none: { en: "Every year is welcome. Pick yours." },
  join_hello_1: { en: "New to ACT? Monday is a good place to start." },
  join_hello_2: { en: "Second year is a fine time to find your people." },
  join_hello_3: { en: "Third year? You are not late. You are right on time." },
  join_hello_4: { en: "The final stretch. Come and finish it with family." },
  join_department: { en: "What you study" },
  join_teams: { en: "Teams you might like" },
  join_teams_help: { en: "Pick any, or none. You can change your mind later." },
  join_phone: { en: "Phone number" },
  join_telegram: { en: "Telegram username" },
  join_email: { en: "Email address" },
  join_privacy: { en: "We only use this to welcome you and keep you posted. It is never shared." },
  join_submit: { en: "Save my seat" },
  join_rate_limited: { en: "Too many registrations from this network just now. Please try again later." },
  join_err_name: { en: "Please write your full name." },
  join_err_year: { en: "Please pick your year." },
  join_err_phone: { en: "Please check your phone number." },
  join_err_telegram: { en: "A Telegram username has 5 to 32 letters, numbers or underscores." },
  join_err_email: { en: "Please check your email address." },
  articles_soon_title: { en: "Coming soon." },
  articles_soon_body: {
    en: "Sermon notes, discussion themes and writing from the fellowship will be published here. Until then, everything goes up on Telegram first.",
  },
  articles_soon_1: { en: "Sermon notes" },
  articles_soon_2: { en: "Discussion themes" },
  articles_soon_3: { en: "Writing from the fellowship" },
  articles_soon_telegram: { en: "Read them on Telegram" },
  tg_close: { en: "Close" },
  tg_open_in_telegram: { en: "This page works inside Telegram. Open it from the fellowship's prayer bot." },
  tg_use_website: { en: "Or use the website's prayer form" },
  pray_err_unsaved: {
    en: "We couldn't send your request just now. Please try again in a few minutes.",
  },
  join_err_unsaved: {
    en: "We couldn't save your registration just now. Please try again in a few minutes, or message us on Telegram and we'll add you.",
  },
  join_card: { en: "Fellowship card" },
  join_card_name: { en: "Your name" },
  join_card_year: { en: "Year" },
  join_card_studies: { en: "Studies" },
  join_card_teams: { en: "Teams" },
  join_card_blank: { en: "—" },
  join_done_title: { en: "You're in." },
  join_done_body: { en: "Your seat is saved. Two small things, and you're set:" },
  join_done_telegram: { en: "Join the Telegram group" },
  join_done_telegram_body: { en: "Discussion themes, sermon notes and updates land there first." },
  join_done_monday: { en: "Come on Monday" },
  join_or_just_come: { en: "Rather just turn up? That works too." },
} as const satisfies Record<string, Entry>;

export type DictionaryKey = keyof typeof dictionary;

export function translate(language: Language, key: DictionaryKey): string {
  const entry: Entry = dictionary[key];
  return entry[language] ?? entry.en;
}
