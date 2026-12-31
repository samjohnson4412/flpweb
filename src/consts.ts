/** Organization facts, verified against filings, the business plan, and Sam. */
export const ORG = {
  name: 'Florida Lantern Project',
  legalName: 'Florida Lantern Project, Inc.',
  formerName: 'Sylvan Ramble Lights, Inc.',
  tagline: 'No family should face disaster alone.',
  ein: '86-3574323',
  founded: 2015,
  incorporated: 2021,
  email: 'info@floridalanternproject.org',
  phone: '(813) 733-8806',
  phoneHref: '+18137338806',
  address: {
    street: '6706 Camden Bay Dr, Ste 205',
    city: 'Tampa',
    region: 'FL',
    postalCode: '33635',
    country: 'US',
  },
  social: {
    facebook: 'https://www.facebook.com/floridalanternproject/',
    instagram: 'https://www.instagram.com/floridalanternproject/',
  },
  /** Givebutter campaigns. Monthly and one-time are separate forms. */
  giveMonthly: 'https://givebutter.com/lantern-keeper-85kbxv',
  giveOnce: 'https://givebutter.com/flp-2026-general-icpnek',
  /**
   * Florida Ch. 496 solicitation disclosure.
   * TODO(sam): registration number still needed — it's on the annual renewal.
   * The previous site omitted both this and the toll-free number.
   */
  flRegistrationNumber: 'CH#####',
} as const;

/** Verified impact figures. Every one traceable — see docs/STORIES.md. */
export const STATS = [
  { value: '50+', label: 'individuals and families assisted', note: 'Helene and Milton, 2024' },
  { value: '20+', label: 'placed in emergency lodging', note: 'in the days before Milton made landfall' },
  { value: '$0', label: 'operating budget that year', note: 'delivered entirely through partnerships' },
  { value: '20,000+', label: 'neighbors who came to the light show', note: 'raising ~$50,000 for local charities' },
] as const;

/**
 * Active storm banner on the homepage. Off between storms.
 *
 * To use it: give the storm a page under /response/, fill in name, slug, asOf
 * and status, and set `active: true`. Set it back to `false` the moment it
 * stops being true — a stale storm notice is worse than none.
 */
export const STORM = {
  active: false,
  name: '',
  slug: '/response',
  asOf: '',
  status: '',
} as const;

/** As filed with the State of Florida in the 2026 annual report. */
export const BOARD = [
  { name: 'Samuel Johnson', role: 'President', slug: 'samuel-johnson' },
  { name: 'Dominic Schaefer', role: 'Vice President', slug: 'dominic-schaefer' },
  { name: 'Miqueias Torres de Almeida', role: 'Secretary', slug: 'miqueias-torres-de-almeida' },
  { name: 'Sandra Jimenez', role: 'Director', slug: 'sandra-jimenez' },
] as const;

export const NAV = [
  { href: '/help', label: 'Get Help' },
  { href: '/response', label: 'Our Response' },
  { href: '/events', label: 'Events' },
  { href: '/about', label: 'About' },
  { href: '/give', label: 'Give' },
  { href: '/contact', label: 'Contact' },
] as const;

/**
 * Header call-to-action. Was "Help In Jamaica" — that campaign has concluded.
 * Recurring giving is the standing priority: it's the only revenue that
 * doesn't have to be re-earned every year.
 */
export const NAV_CTA = { href: '/give/lantern-keeper', label: 'Become a Lantern Keeper' } as const;

export const FOOTER_NAV = [
  {
    heading: 'Get Help',
    links: [
      { href: '/help/prepare', label: 'Before a storm' },
      { href: '/help/during', label: 'During a storm' },
      { href: '/help/recover', label: 'After a storm' },
      { href: '/help/request', label: 'Request assistance' },
    ],
  },
  {
    heading: 'Give',
    links: [
      { href: '/give/lantern-keeper', label: 'Become a Lantern Keeper' },
      { href: '/give/donate', label: 'Make a donation' },
      { href: '/give/volunteer', label: 'Volunteer' },
      { href: '/give/sponsor', label: 'Sponsor us' },
      { href: '/partner', label: 'Partner with us' },
      { href: '/give/supplies', label: 'Donate supplies' },
    ],
  },
  {
    heading: 'Events',
    links: [
      { href: '/events/lanterns-of-hope', label: 'Lanterns of Hope' },
      { href: '/events/beacons-of-hope', label: 'Beacons of Hope gala' },
      { href: '/sponsors', label: 'Our sponsors' },
    ],
  },
  {
    heading: 'About',
    links: [
      { href: '/about', label: 'Our story' },
      { href: '/about/transparency', label: 'Transparency' },
      { href: '/about/press', label: 'Press' },
      { href: '/news', label: 'News' },
    ],
  },
] as const;

/** Page address as visitors see it. Builds report `/about.html` and `/index.html`. */
export const cleanPath = (p: string) => p.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/';

/**
 * Google Ads tag, needed to count results for the Ad Grant. Off while `id` is
 * empty. Paste the id (AW-…) and each conversion's label from Google Ads, under
 * Goals > Conversions > Summary. See docs/AD-GRANTS.md.
 */
export const GOOGLE_TAG = {
  id: 'AW-307842313',
  labels: {
    /** Someone clicked through to a Givebutter donation page. */
    donate: 'UZD-CJbdhNkdEIma5ZIB',
    /** Someone tapped the phone number or opened the help request form. */
    help: 'W_HbCNPJhtkdEIma5ZIB',
    /** Volunteer, partner or mailing-list form sent. Never the help form. */
    signup: 'ZhYuCLn5gdkdEIma5ZIB',
  },
} as { id: string; labels: Record<'donate' | 'help' | 'signup', string> };
