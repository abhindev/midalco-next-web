// Set NEXT_PUBLIC_WA_NUMBER in .env.local, e.g. 91XXXXXXXXXX (no + or spaces).
export const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || '';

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
