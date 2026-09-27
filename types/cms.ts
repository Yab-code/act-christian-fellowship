export type CMSSectionId =
  | "site_navbar"
  | "home_hero"
  | "home_about"
  | "home_gatherings"
  | "home_verse"
  | "home_cta"
  | "about_hero"
  | "about_story"
  | "about_pillars"
  | "about_leadership"
  | "events_content"
  | "bible_prayer_content"
  | "join_apply_content"
  | "contact_content"
  | "site_global";

export type CMSPageGroup =
  | "home"
  | "about"
  | "events"
  | "bible_prayer"
  | "join_apply"
  | "contact"
  | "global";

export interface CMSSectionMeta {
  id: CMSSectionId;
  pageGroup: CMSPageGroup;
  titleEn: string;
  titleAm: string;
  descriptionEn: string;
  descriptionAm: string;
  iconName: string;
}

// 1. Home Hero
export interface HomeHeroData {
  badgeEn: string;
  badgeAm: string;
  headlineEn: string;
  headlineAm: string;
  subtitleEn: string;
  subtitleAm: string;
  primaryCtaTextEn: string;
  primaryCtaTextAm: string;
  primaryCtaLink: string;
  secondaryCtaTextEn: string;
  secondaryCtaTextAm: string;
  secondaryCtaLink: string;
  stat1Num: string;
  stat1LabelEn: string;
  stat1LabelAm: string;
  stat2Num: string;
  stat2LabelEn: string;
  stat2LabelAm: string;
  stat3Num: string;
  stat3LabelEn: string;
  stat3LabelAm: string;
  heroImage: string;
}

// 2. Home About ("Who We Are")
export interface HomeAboutData {
  tagEn: string;
  tagAm: string;
  titleEn: string;
  titleAm: string;
  paragraph1En: string;
  paragraph1Am: string;
  paragraph2En: string;
  paragraph2Am: string;
  quoteEn: string;
  quoteAm: string;
  quoteAuthorEn: string;
  quoteAuthorAm: string;
  image: string;
}

// 3. Home Gatherings
export interface GatheringItem {
  id: string;
  titleEn: string;
  titleAm: string;
  dayTimeEn: string;
  dayTimeAm: string;
  locationEn: string;
  locationAm: string;
  descEn: string;
  descAm: string;
  image?: string;
}

export interface HomeGatheringsData {
  tagEn: string;
  tagAm: string;
  titleEn: string;
  titleAm: string;
  subtitleEn: string;
  subtitleAm: string;
  gatherings: GatheringItem[];
}

// 4. Home Verse of the Month
export interface HomeVerseData {
  tagEn: string;
  tagAm: string;
  referenceEn: string;
  referenceAm: string;
  verseEn: string;
  verseAm: string;
  themeEn: string;
  themeAm: string;
  reflectionTitleEn: string;
  reflectionTitleAm: string;
  reflectionEn: string;
  reflectionAm: string;
}

// 5. Home CTA Banner
export interface HomeCtaData {
  headlineEn: string;
  headlineAm: string;
  descriptionEn: string;
  descriptionAm: string;
  applyButtonTextEn: string;
  applyButtonTextAm: string;
  telegramButtonTextEn: string;
  telegramButtonTextAm: string;
  telegramUrl: string;
}

// 6. About Hero
export interface AboutHeroData {
  tagEn: string;
  tagAm: string;
  headlineEn: string;
  headlineAm: string;
  subtitleEn: string;
  subtitleAm: string;
  stat1Num: string;
  stat1LabelEn: string;
  stat1LabelAm: string;
  stat2Num: string;
  stat2LabelEn: string;
  stat2LabelAm: string;
  stat3Num: string;
  stat3LabelEn: string;
  stat3LabelAm: string;
  stat4Num: string;
  stat4LabelEn: string;
  stat4LabelAm: string;
}

// 7. About Story
export interface AboutStoryData {
  tagEn: string;
  tagAm: string;
  titleEn: string;
  titleAm: string;
  paragraph1En: string;
  paragraph1Am: string;
  paragraph2En: string;
  paragraph2Am: string;
  calloutTitleEn: string;
  calloutTitleAm: string;
  calloutTextEn: string;
  calloutTextAm: string;
}

// 8. About Pillars
export interface PillarItem {
  id: string;
  num: string;
  titleEn: string;
  titleAm: string;
  descEn: string;
  descAm: string;
}

export interface AboutPillarsData {
  tagEn: string;
  tagAm: string;
  titleEn: string;
  titleAm: string;
  pillars: PillarItem[];
}

// 9. About Leadership
export interface LeaderItem {
  id: string;
  name: string;
  roleEn: string;
  roleAm: string;
  bioEn: string;
  bioAm: string;
  avatar: string;
}

export interface AboutLeadershipData {
  tagEn: string;
  tagAm: string;
  titleEn: string;
  titleAm: string;
  subtitleEn: string;
  subtitleAm: string;
  leaders: LeaderItem[];
}

// 10. Events Content
export interface EventsContentData {
  tagEn: string;
  tagAm: string;
  titleEn: string;
  titleAm: string;
  subtitleEn: string;
  subtitleAm: string;
  featuredRetreatNameEn: string;
  featuredRetreatNameAm: string;
  featuredDatesEn: string;
  featuredDatesAm: string;
  featuredLocationEn: string;
  featuredLocationAm: string;
  featuredSpeakerEn: string;
  featuredSpeakerAm: string;
  featuredPrice: string;
  featuredDescEn: string;
  featuredDescAm: string;
}

// 11. Bible & Prayer Content
export interface BiblePrayerContentData {
  tagEn: string;
  tagAm: string;
  titleEn: string;
  titleAm: string;
  subtitleEn: string;
  subtitleAm: string;
  dailyVerseEn: string;
  dailyVerseAm: string;
  dailyReferenceEn: string;
  dailyReferenceAm: string;
  prayerFocusEn: string;
  prayerFocusAm: string;
  prayerTimesEn: string;
  prayerTimesAm: string;
}

// 12. Join / Apply Content
export interface JoinApplyContentData {
  badgeEn: string;
  badgeAm: string;
  titleEn: string;
  titleAm: string;
  subtitleEn: string;
  subtitleAm: string;
  trustPill1En: string;
  trustPill1Am: string;
  trustPill2En: string;
  trustPill2Am: string;
  trustPill3En: string;
  trustPill3Am: string;
  successTitleEn: string;
  successTitleAm: string;
  successMessageEn: string;
  successMessageAm: string;
}

// 13. Contact Content
export interface CampusChapterItem {
  id: string;
  nameEn: string;
  nameAm: string;
  locationEn: string;
  locationAm: string;
  meetsEn: string;
  meetsAm: string;
  email: string;
}

export interface ContactContentData {
  tagEn: string;
  tagAm: string;
  titleEn: string;
  titleAm: string;
  subtitleEn: string;
  subtitleAm: string;
  email: string;
  phone: string;
  locationEn: string;
  locationAm: string;
  telegramTag: string;
  telegramUrl: string;
  telegramBannerTitleEn: string;
  telegramBannerTitleAm: string;
  telegramBannerDescEn: string;
  telegramBannerDescAm: string;
  chapters: CampusChapterItem[];
}

// 0. Site Navigation Bar & Header
export interface NavLinkItem {
  id: string;
  labelEn: string;
  labelAm: string;
  href: string;
}

export interface SiteNavbarData {
  brandNameEn: string;
  brandNameAm: string;
  brandTaglineEn: string;
  brandTaglineAm: string;
  ctaTextEn: string;
  ctaTextAm: string;
  ctaLink: string;
  links: NavLinkItem[];
}

// 14. Site Global (Footer / Common metadata)
export interface SiteGlobalData {
  siteNameEn: string;
  siteNameAm: string;
  taglineEn: string;
  taglineAm: string;
  email: string;
  phone: string;
  locationEn: string;
  locationAm: string;
  telegramUrl: string;
  telegramChannelTag: string;
  copyrightEn: string;
  copyrightAm: string;
}

export type CMSSectionDataMap = {
  site_navbar: SiteNavbarData;
  home_hero: HomeHeroData;
  home_about: HomeAboutData;
  home_gatherings: HomeGatheringsData;
  home_verse: HomeVerseData;
  home_cta: HomeCtaData;
  about_hero: AboutHeroData;
  about_story: AboutStoryData;
  about_pillars: AboutPillarsData;
  about_leadership: AboutLeadershipData;
  events_content: EventsContentData;
  bible_prayer_content: BiblePrayerContentData;
  join_apply_content: JoinApplyContentData;
  contact_content: ContactContentData;
  site_global: SiteGlobalData;
};

export interface CMSSectionRecord<T = unknown> {
  id: CMSSectionId;
  pageGroup: CMSPageGroup;
  titleEn: string;
  titleAm: string;
  data: T;
  updatedAt: string;
  updatedBy: {
    uid: string;
    name: string;
    email: string;
  };
}
