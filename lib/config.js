// Set NEXT_PUBLIC_WA_NUMBER in .env.local, e.g. 91XXXXXXXXXX (no + or spaces).
export const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || '';

// Set NEXT_PUBLIC_SITE_URL in production (e.g. https://midalco.in) for canonicals, OG URLs, and sitemap.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

// Photography slots (keys match data-k in the sections). Put files in /public/images.
export const IMAGES = {
  a: '/images/residential-windows.jpg',
  b: '/images/entrance-door.jpg',
  c: '/images/daylight-detail.jpg',
  d: '/images/windows.jpg',
  e: '/images/doors.jpg',
  f: '/images/installation.jpg',
  g: '/images/architecture.jpg',
};

// Product configuration showcase images (keys match profile IDs).
export const SYSTEM_IMAGES = {
  'T-62': '/images/system-t62.jpg',
  'P-60': '/images/system-p60.jpg',
  'T-60': '/images/system-t60.jpg',
  'P-55': '/images/system-p55.jpg',
  'P-39': '/images/system-p39.jpg',
};

// PlastOne profile systems shared between the configuration showcase and profile table.
export const PROFILE_SYSTEMS = [
  {
    id: 'T-62',
    t: 'Multi-track sliding',
    c: ['sliding'],
    cat: 'Sliding system',
    d: 'Sliding panels run along parallel tracks, making this useful where a swinging sash would take up room.',
    cf: '2, 2.5 and 3-track options, monorail, multi-panel doors and selected mesh configurations.',
  },
  {
    id: 'P-60',
    t: 'Sliding system',
    c: ['sliding', 'doors'],
    cat: 'Sliding system',
    d: '2-track, 2.5-track with mesh, 3-track and four-panel door configurations.',
    cf: '2-track, 2.5-track with mesh, 3-track and four-panel door configurations.',
  },
  {
    id: 'T-60',
    t: 'Casement system',
    c: ['casement', 'doors'],
    cat: 'Casement system',
    d: 'Double-sash windows, inward and outward doors, slide-and-fold and louver configurations.',
    cf: 'Double-sash windows, inward and outward doors, slide-and-fold and louver configurations.',
  },
  {
    id: 'P-55',
    t: 'Sliding and casement',
    c: ['sliding', 'casement'],
    cat: 'Sliding and casement',
    d: 'Mesh-compatible slider and double-sash casement configurations.',
    cf: 'Mesh-compatible slider and double-sash casement configurations.',
  },
  {
    id: 'P-39',
    t: 'Compact casement',
    c: ['casement', 'compact'],
    cat: 'Compact casement',
    d: 'Top-hung window and fixed-louver configurations.',
    cf: 'Top-hung window and fixed-louver configurations.',
  },
];

// FAQ entries shared between server-rendered accordion and FAQPage JSON-LD.
export const FAQ_ITEMS = [
  [
    'Which profile series should I choose?',
    'It depends on the opening size, layout and required operation. Final selection follows site measurement and catalogue confirmation.',
  ],
  [
    'Can I get an estimate before a site visit?',
    'Share a few photos, your location and a short description of the project. MIDALCO can help identify what to discuss during a site visit.',
  ],
  [
    'Are mosquito mesh options available?',
    'The catalogue lists mesh in the 2.5-track P-60, mesh-compatible P-55 and selected T-62 configurations. Availability is confirmed per project.',
  ],
  [
    'Can you install windows across Kerala?',
    'Service is based in Wayanad and confirmed service areas. Share your project location to check.',
  ],
  [
    'Can you repair an existing uPVC window?',
    'Send details through the enquiry form and MIDALCO will confirm what can be done.',
  ],
  [
    'What affects the quotation?',
    'The selected profile series, opening sizes and number of openings, layout and required operation.',
  ],
];
