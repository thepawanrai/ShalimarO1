import type {
  ClubOneData,
  LifestyleFeature,
  ProjectRecord,
  TownshipHighlight,
} from './types.ts';

export const BRAND_INFO = {
  marketingPartner: 'GreenNest Realtors — Authorised Channel Partner of Shalimar Corp',
  tagline: '212-Acre Integrated Master Community',
  positioning:
    'GreenNest Realtors — Authorised Channel Partner of Shalimar Corp. Dedicated buyer advisory, brochure access, and site-visit coordination for residential apartments, villas, commercial towers, and Club One within Shalimar OneWorld, Gomti Nagar Extension, Lucknow.',
  roleDisclosure:
    'GreenNest Realtors is an Authorised Channel Partner of Shalimar Corp. This portal serves as a dedicated information and enquiry gateway for Shalimar OneWorld, developed by Shalimar Group (Shalimar Lakecity Pvt. Ltd.). Official RERA registrations and disclosures should be verified on www.up-rera.in.',
  phoneDisplay: '+91 92356 21921',
  phoneHref: 'tel:+919235621921',
  whatsappDisplay: '+91 92356 21921',
  whatsappHref:
    'https://wa.me/919235621921?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Shalimar%20OneWorld%2C%20Gomti%20Nagar%20Extension%2C%20Lucknow.',
  email: '',
  location: 'Gomti Nagar Extension, Lucknow, Uttar Pradesh',
  logos: {
    light: '/assets/logos/shalimar-oneworld-logo.png',
    dark: '/assets/logos/shalimar-oneworld-logo.png',
  },
};

export const TOWNSHIP_INFO = {
  name: 'Shalimar OneWorld',
  developer: 'Shalimar Group (Shalimar Lakecity Pvt. Ltd.)',
  location: 'Gomti Nagar Extension, Lucknow, Uttar Pradesh',
  officialWebsite: 'https://shalimar-oneworld.com/',
  logoImage: '/assets/logos/shalimar-oneworld-logo.png',
  heroHeadline: 'A CITY WITHIN A CITY. A WORLD OF POSSIBILITIES.',
  heroSubheadline:
    'Discover an exceptional township experience at Shalimar OneWorld, Gomti Nagar Extension, Lucknow. Explore thoughtfully planned residences, premium villas, commercial destinations and lifestyle experiences.',
  introHeadline: 'MORE THAN A HOME. AN ENTIRE WORLD.',
  introLead:
    'Set along the banks of the Gomti River in Gomti Nagar Extension, Shalimar OneWorld is master-planned as a self-contained urban township bringing together high-rise residences, private villas, a commercial business district, lakeside hospitality, and landscaped greens.',
  introBody:
    'In its architecture and masterplan literature, the township is described as a 212-acre integrated development (elsewhere broadly described on the official site as a 200-acre city of dreams) designed with international consultancies including Atkins, Belt Collins (Singapore), Sikka Associates Architects, JT+Partners, and 42MM. Every precinct—from the Lake District and Downtown to Green Fields—is structured around walkability, open green vistas, and community living.',
  heroImage: '/assets/township/oneworld-hero.jpg',
  lakeBannerImage: '/assets/township/oneworld-lake-banner.jpg',
  galleryImages: [
    '/assets/township/oneworld-gal-1.webp',
    '/assets/township/oneworld-gal-2.webp',
    '/assets/township/oneworld-gal-3.webp',
    '/assets/township/oneworld-gal-4.webp',
    '/assets/township/oneworld-gal-5.webp',
    '/assets/township/oneworld-gal-6.webp',
  ],
  designPartners: [
    {
      name: 'Atkins',
      role: 'Township Masterplanning',
      note: 'Masterplan conceptualization balancing dense urban hubs with serene residential enclaves.',
      logoImage: '/assets/logos/partner-atkins.png',
      logoTheme: 'dark' as const,
    },
    {
      name: 'Belt Collins',
      role: 'Landscape Architecture',
      note: 'Singapore-based landscape architecture shaping open green fields, water courts, and pedestrian avenues.',
      logoImage: '/assets/logos/partner-belt-collins.png',
      logoTheme: 'dark' as const,
    },
    {
      name: 'Sikka Associates Architects',
      role: 'Architecture & Urban Design',
      note: 'Contemporary architectural planning for residential precincts and community hubs.',
      logoImage: '/assets/logos/partner-saa.png',
      logoTheme: 'light' as const,
    },
    {
      name: 'JT+Partners',
      role: 'Masterplan & Hub Integration',
      note: 'Responsive urban community hubs tailored to Lucknow’s climate and social fabric.',
      logoImage: '/assets/logos/partner-jt-partners.png',
      logoTheme: 'dark' as const,
    },
    {
      name: '42MM Architecture',
      role: 'Design & Interior Innovation',
      note: 'Architecture, interiors, and urban design contributions across the 212-acre development.',
      logoImage: '/assets/logos/partner-42mm.png',
      logoTheme: 'light' as const,
    },
  ],
};

export const TOWNSHIP_HIGHLIGHTS: TownshipHighlight[] = [
  {
    label: 'Planned Scale (Architecture Overview)',
    value: '212 Acres',
    note: 'Described as a 212-acre development in the architecture section (referenced as 200 acres in broader overview pages).',
  },
  {
    label: 'Central Lake',
    value: '~1.5 Acres',
    note: 'Heart of the Lake District surrounded by cafés, promenade walkways, and residences.',
  },
  {
    label: 'Residential Portfolio',
    value: '14 Projects',
    note: 'Spanning villas, luxury high-rise apartments, skyvillas, and duplex penthouses.',
  },
  {
    label: 'Commercial Hub',
    value: 'Business District',
    note: 'Shalimar Business District commercial precinct with contemporary glass-façade towers.',
  },
  {
    label: 'Lifestyle Destination',
    value: 'Club One',
    note: 'Central clubhouse conceived for wellness, indoor/outdoor sports, dining, and events.',
  },
  {
    label: 'Planned Healthcare',
    value: '300-Bed Hospital',
    note: 'Proposed private hospital facility described in township planning (verify operational status).',
  },
  {
    label: 'Planned Education',
    value: '2 Schools',
    note: 'Two school campuses envisaged within township boundaries (verify operational status).',
  },
  {
    label: 'Open Greens',
    value: 'Landscaped Parks',
    note: 'Expansive open fields, jogging avenues, and pocket gardens designed with Belt Collins.',
  },
];

export const LIFESTYLE_FEATURES: LifestyleFeature[] = [
  {
    id: 'lakeside-cafe',
    title: 'Lakeside Café',
    category: 'Culinary & Social',
    summary:
      'Set around the ~1.5-acre central lake at the heart of the township, the Lakeside promenade is designed for French-style baristas, bistros, and open-air dining.',
    details: [
      'Positioned along the ~1.5-acre central lake',
      'Planned cafés, bistros, and multi-cuisine dining spots',
      'Walkable promenade connecting Lake District residences',
    ],
    image: '/assets/lifestyle/lakeside-cafe.jpg',
    imageNote: 'Official Visual / Artist Impression — Shalimar OneWorld',
  },
  {
    id: 'club-one',
    title: 'Club One',
    category: 'Lifestyle Destination',
    summary:
      'A dedicated lifestyle destination—not a residential project—where wellness, fitness, indoor and outdoor sports, private entertainment, and celebration venues come together.',
    details: [
      'Spa, steam & sauna, gym, and yoga & meditation spaces',
      'Cricket nets, tennis, squash, badminton, basketball, snooker & pool',
      'Mini theatres, video games, indoor games, conference room & multipurpose ballroom',
    ],
    image: '/assets/lifestyle/club-one-cover.webp',
    imageNote: 'Official Visual / Artist Impression — Club One',
  },
  {
    id: 'sports-recreation',
    title: 'Sports & Recreation',
    category: 'Active Living',
    summary:
      'Multi-sport courts, jogging walkways, and recreation arenas distributed across Club One and individual residential precincts.',
    details: [
      'Tennis, squash, badminton, basketball & cricket nets',
      'Landscaped jogging tracks and outdoor fitness zones',
      'Dedicated children’s play areas and indoor gaming rooms',
    ],
    image: '/assets/lifestyle/sports-recreation.webp',
    imageNote: 'Official Visual / Artist Impression — Recreation Facilities',
  },
  {
    id: 'education',
    title: 'Education',
    category: 'Township Planning',
    summary:
      'Township planning provides for two schools within the integrated campus so families can access schooling close to home.',
    details: [
      'Two school sites planned within the OneWorld township',
      'Accessible via internal pedestrian and township roads',
      'Contact us to verify current academic session & operational status',
    ],
    image: '/assets/lifestyle/education.jpg',
    imageNote: 'Official Visual / Artist Impression — Education Precinct',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    category: 'Medical Infrastructure',
    summary:
      'Township literature describes an international 300-bed private hospital planned as a specialist medical hub within OneWorld.',
    details: [
      'Described as a 300-bed hospital facility in township literature',
      'Envisioned for cardiology, oncology, neurology, and diagnostics',
      'Contact us to verify current development & operational status',
    ],
    image: '/assets/lifestyle/healthcare.webp',
    imageNote: 'Official Visual / Artist Impression — Healthcare Facility',
  },
  {
    id: 'landscaped-open-spaces',
    title: 'Landscaped Open Spaces',
    category: 'Nature & Design',
    summary:
      'Expansive open parks, tree-lined boulevards, and sensory gardens shaped in collaboration with international landscape architects Belt Collins.',
    details: [
      'Designed by Belt Collins, Singapore',
      'Tree courts, flower gardens, and lakeside green promenades',
      'Balanced urban density with generous open green zones',
    ],
    image: '/assets/lifestyle/landscape.jpg',
    imageNote: 'Official Visual / Artist Impression — Township Greens',
  },
  {
    id: 'safety-security',
    title: 'Safety & Security',
    category: 'Gated Infrastructure',
    summary:
      'Planned gated township infrastructure integrating access-controlled entry and exits, perimeter monitoring, and civic utilities.',
    details: [
      'Gated community with access-controlled entry & exit points',
      'CCTV surveillance across key corridors and common zones',
      'Township fire-safety, waste management & sewage treatment systems',
    ],
    image: '/assets/lifestyle/safety-security.jpg',
    imageNote: 'Official Visual / Artist Impression — Security Framework',
  },
  {
    id: 'command-centre',
    title: 'Command Centre',
    category: 'Central Operations',
    summary:
      'A central operations hub planned to coordinate township safety, emergency response, utilities, and day-to-day civic management.',
    details: [
      'Centralised coordination for emergency & security response',
      'Integrated monitoring for civic services & facility operations',
      'Supports township-wide safety and community well-being',
    ],
    image: '/assets/lifestyle/command-centre.png',
    imageNote: 'Official Visual / Artist Impression — Command Centre',
  },
];

export const CLUB_ONE_DATA: ClubOneData = {
  name: 'Club One',
  classification: 'Lifestyle Destination (Not a Residential Project)',
  promoterRera: 'UPRERAPRM10813',
  headline: 'Where Wellness, Sport, Dining & Celebrations Converge.',
  overview:
    'Club One is envisioned as an exceptional lifestyle destination at the heart of Shalimar OneWorld—bringing together fitness, sports, spa wellness, private cinema, indoor leisure, business conferencing, and grand social celebrations under one architectural roof.',
  facilities: [
    'Spa',
    'Steam and Sauna',
    'Gym',
    'Yoga and Meditation',
    'Cricket Nets',
    'Tennis',
    'Squash',
    'Badminton',
    'Basketball',
    'Snooker',
    'Pool',
    'Mini Theatres',
    'Video Games',
    'Indoor Games',
    'Conference Room',
    'Multipurpose Ballroom',
  ],
  logoImage: '/assets/logos/club-one-logo.png',
  coverImage: '/assets/lifestyle/club-one-cover.webp',
  bannerImage: '/assets/lifestyle/club-one-banner.webp',
  officialUrl: 'https://shalimar-oneworld.com/club-one/',
  lastVerifiedDate: '2026-12-09',
};

export const ADVISORY_PILLARS = [
  {
    index: '01',
    title: 'Curated Property Discovery',
    description:
      'We help you evaluate only verified, RERA-registered residential and commercial options within Shalimar OneWorld rather than overwhelming you with unvetted listings.',
  },
  {
    index: '02',
    title: 'Personalised Recommendations',
    description:
      'Whether you are shortlisting a 4 BHK villa in Valencia County East, a high-floor residence in Pinnacle, or office space in Shalimar Business District, guidance is tailored to your family or business needs.',
  },
  {
    index: '03',
    title: 'Project Information Assistance',
    description:
      'Clear walkthroughs of official brochures, floor plans, phase distinctions, and UP-RERA registration records so you compare developments on verified facts.',
  },
  {
    index: '04',
    title: 'Guided Site Visits',
    description:
      'Scheduled on-site tours of Shalimar OneWorld in Gomti Nagar Extension, including precinct orientation, sample units where available, and surrounding infrastructure context.',
  },
  {
    index: '05',
    title: 'Enquiry Coordination',
    description:
      'Single-point coordination for availability checks, developer documentation requests, and scheduled consultations without aggressive sales pressure.',
  },
  {
    index: '06',
    title: 'Professional Property Guidance',
    description:
      'Transparent advisory rooted in realistic timelines, independent verification, and clear distinction between developer records and buyer due diligence.',
  },
];

export const PROJECTS: ProjectRecord[] = [
  // =========================================================
  // ONGOING PROJECTS (9)
  // =========================================================
  {
    id: 'valencia-county-east-phase-2',
    slug: 'valencia-county-east-phase-2',
    name: 'Shalimar Valencia County East Phase II',
    category: 'Villas',
    subCategories: ['Villas', 'Premium Residences'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Exclusive low-density enclave of 37 bespoke 4 BHK villas paired with 20+ curated lifestyle features in Gomti Nagar Extension.',
    overview:
      'Shalimar Valencia County East Phase II extends the gated villa neighbourhood within Shalimar OneWorld, offering spacious 4 BHK residences crafted for private outdoor living alongside community clubhouse and landscaped court amenities.',
    phaseNote: 'Phase II comprises 37 published villa units.',
    reraNumber: 'UPRERAPRJ225264/12/2025',
    configuration: '4 BHK Premium Villas',
    projectHighlights: [
      '37 Published Villa Units',
      '20+ Lifestyle Features',
      '4 BHK Premium Villas',
      'Located at Gomti Nagar Extension, Shalimar OneWorld',
    ],
    towers: null,
    units: '37 Units',
    floors: null,
    amenities: [
      'Multipurpose Hall',
      'Badminton Court',
      'Fountains',
      'Gymnasium',
      'Kids Play Area',
      'Jogging Track Walkway',
      'Double Height Cafe',
      'Pet Park',
      'Changing Room',
      'Carrom Room',
      'Card Room',
      'Meeting & Conference Rooms',
      'Massage Room & Steam Room',
    ],
    specifications: [
      {
        area: 'Structure & Foundation',
        details:
          'Structure designed for the highest seismic considerations for the zone as stipulated by the BIS code with reinforced concrete footings and columns.',
      },
      {
        area: 'Doors & Glazing',
        details:
          'Engineered wood door frames wrapped with Olefin matching shutter colour; imported infill door shutters with quality steel/brass hardware.',
      },
      {
        area: 'Driveway & Porch',
        details: 'Planned central porch and individual villa driveway layout.',
      },
    ],
    logoImage: '/assets/logos/valencia-county-east-p2-logo.png',
    cardImage: '/assets/residential/valencia-county-east-phase-2-card.jpg',
    heroImage: '/assets/residential/valencia-county-east-phase-2-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/valencia-county-east-phase-2-plan-1.png',
      '/assets/floor-plans/valencia-county-east-phase-2-plan-2.png',
    ],
    galleryImages: [
      '/assets/residential/valencia-county-east-phase-2-gal-1.jpg',
      '/assets/residential/valencia-county-east-phase-2-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/pdf/Valencia-County-East-II-E-brochure.pdf',
    constructionUpdateUrl:
      'https://www.shalimar-oneworld.com/pdf/construction-updates/Valencia-County-East-Phase-2-Oct-26.pdf',
    officialProjectUrl:
      'https://shalimar-oneworld.com/valencia-county-east-phase-2/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'valencia-towers-phase-2',
    slug: 'valencia-towers-phase-2',
    name: 'Shalimar Valencia Towers Phase II',
    category: 'Premium Residences',
    subCategories: ['Apartments', 'Premium Residences'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Phase II release of Valencia Towers offering spacious 4 BHK homes with servant’s room, landscaped tree courts, and 26+ lifestyle features.',
    overview:
      'Amidst the vibrant vistas of Lucknow, the overall Shalimar Valencia Towers complex is described in project literature as comprising six elegant towers blending landscaped gardens with contemporary high-rise design. Within this master setting, Phase II specifically encompasses 2 towers with 132 units in each tower and 26+ lifestyle features.',
    phaseNote:
      'Overall project overview describes 6 elegant towers; Phase II highlights specifically list 2 towers with 132 units in each tower.',
    reraNumber: 'UPRERAPRJ944626/09/2024',
    configuration: "Premium 4 BHK Homes + Servant's Room",
    projectHighlights: [
      '26+ Lifestyle Features (Landscape with West Jardin)',
      'Phase II: 2 Towers, 132 Units in Each Tower',
      'Overall Complex Description: 6 Towers',
      "Premium 4 BHK Homes + Servant's Room",
    ],
    towers: '2 Towers (Phase II) within 6-Tower overall complex',
    units: '132 Units in Each Tower (Phase II)',
    floors: null,
    amenities: [
      'Tree Courts & Tree Boulevard (West Jardin)',
      'Badminton Court',
      'Billiards Room',
      'Indoor Kids Play Area',
      'Gymnasium',
      'Changing Rooms',
      'Outdoor Kids Play Areas',
      'Walkway / Jogging Track (West Jardin)',
      'Double Height Cafe',
      'Massage Room & Steam Room',
      'Meeting & Conference Rooms',
      'Fountains',
    ],
    specifications: [
      {
        area: 'Structure & Foundation',
        details:
          'Seismic-resistant RCC framed structure designed as per BIS code standards.',
      },
      {
        area: 'Flooring & Skirting',
        details:
          'Specification schedules cover all bedrooms, living/dining areas, and typical floor lift lobbies.',
      },
      {
        area: 'Windows & Fittings',
        details:
          'External glazing with quality frames and branded CP fittings & sanitary accessories.',
      },
    ],
    logoImage: '/assets/logos/valencia-towers-p2-logo.png',
    cardImage: '/assets/residential/valencia-towers-phase-2-card.jpg',
    heroImage: '/assets/residential/valencia-towers-phase-2-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/valencia-towers-phase-2-plan-1.jpg',
      '/assets/floor-plans/valencia-towers-phase-2-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/valencia-towers-phase-2-gal-1.jpg',
      '/assets/residential/valencia-towers-phase-2-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/valencia-towers-phase-2/Valencia-Towers-Brochure-phase2.pdf',
    constructionUpdateUrl:
      'https://shalimar-oneworld.com/pdf/construction-updates/Valencia-Towers-2-Oct-26.pdf',
    officialProjectUrl:
      'https://shalimar-oneworld.com/valencia-towers-phase-2/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'shalimar-twenty-one',
    slug: 'shalimar-twenty-one',
    name: 'Shalimar Twenty One',
    category: 'Apartments',
    subCategories: ['Apartments', 'Premium Residences'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Four G+28 storey towers of 3 BHK + Servant residences anchored around 16+ ground-level lifestyle amenities and twin banquet spaces.',
    overview:
      'Shalimar Twenty One is planned around meticulously crafted ground-level amenities and expansive community greens. Offering 16+ lifestyle features—from twin banquet halls and swimming decks to indoor gaming lounges—it balances high-rise skyline views with everyday family comfort.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ858081/05/2024',
    configuration: 'Premium 3 BHK + Servant Residences',
    projectHighlights: [
      'G+28 Storey, 4 Towers',
      '16+ Lifestyle Features',
      'Premium 3 BHK + Servant Residences',
      'Twin Banquet Hall with Open Space & Kitchen',
    ],
    towers: '4 Towers',
    units: null,
    floors: 'G+28 Storeys',
    amenities: [
      'Event Lawn and Sitting',
      'Jogging Track',
      'Pergola with Cabanas',
      'Twin Banquet Hall with Open Space & Kitchen',
      'Indoor Kids Play Area',
      'Video Game Room',
      'Billiards Room',
      'Carrom / Card / TT Room',
      'MUGA Court',
      'Swimming Pool with Deck & Changing Room',
      'Kids Pool',
      'Gymnasium',
      'Kids Play Area (Outdoor) & Pet Park',
    ],
    specifications: [
      {
        area: 'Structure & Foundation',
        details:
          'Seismic-considered RCC structure engineered to BIS safety guidelines.',
      },
      {
        area: 'Interior Finishes',
        details:
          'Detailed finishes across bedrooms, living/dining rooms, kitchens, counters, toilets, and sanitary ware.',
      },
    ],
    logoImage: '/assets/logos/twenty-one-logo.png',
    cardImage: '/assets/residential/shalimar-twenty-one-card.webp',
    heroImage: '/assets/residential/shalimar-twenty-one-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/shalimar-twenty-one-plan-1.webp',
      '/assets/floor-plans/shalimar-twenty-one-plan-2.webp',
    ],
    galleryImages: [
      '/assets/residential/shalimar-twenty-one-gal-1.webp',
      '/assets/residential/shalimar-twenty-one-gal-2.webp',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/twenty-one/shalimar-oneworld-21-brochure.pdf',
    constructionUpdateUrl:
      'https://www.shalimar-oneworld.com/pdf/construction-updates/Shalimar-21-Oct-26.pdf',
    officialProjectUrl: 'https://shalimar-oneworld.com/twentyone/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'shalimar-marbella',
    slug: 'shalimar-marbella',
    name: 'Shalimar Marbella',
    category: 'Apartments',
    subCategories: ['Apartments'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Four 33-storey residential towers offering 2 BHK to 3 BHK + Servant configurations with 18+ lifestyle and wellness features.',
    overview:
      'Designed with modern urban professionals and growing families in mind, Shalimar Marbella spans four 33-storey towers within Shalimar OneWorld. Residents enjoy versatile apartment layouts paired with a dedicated pool block, coffee shop, library, jacuzzi, and landscaped fountain courts.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ460592/05/2024',
    configuration: '2 BHK, 2 BHK + Study, 3 BHK, 3 BHK + Servant Room',
    projectHighlights: [
      '33 Storeys, Exclusive 4 Towers',
      '18+ Lifestyle Features',
      '2 BHK, 2 BHK + Study, 3 BHK & 3 BHK + Servant Room',
      'Dedicated Swimming Pool & Wellness Block',
    ],
    towers: '4 Towers',
    units: null,
    floors: '33 Storeys',
    amenities: [
      'Coffee Shop',
      'Indoor Kids Play Area',
      'Kids Pool',
      'Swimming Pool with Change Room in Separate Block',
      'Yoga Space',
      'Jogging Track Walkway',
      'Green Area with Seating',
      'Fountain Court',
      'Jacuzzi',
      'Library',
      'Deck Area with Seating Near Pool',
      'Steam & Massage Room',
    ],
    specifications: [
      {
        area: 'Structure & Foundation',
        details: 'BIS-compliant seismic-considered RCC structure.',
      },
      {
        area: 'Living, Bedrooms & Utility',
        details:
          'Coordinated flooring/skirting, wall and ceiling finishes, sanitary ware, and utility room/toilet provisions.',
      },
    ],
    logoImage: '/assets/logos/marbella-logo.jpg',
    cardImage: '/assets/residential/shalimar-marbella-card.jpg',
    heroImage: '/assets/residential/shalimar-marbella-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/shalimar-marbella-plan-1.webp',
      '/assets/floor-plans/shalimar-marbella-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/shalimar-marbella-gal-1.jpg',
      '/assets/residential/shalimar-marbella-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/marbella/marbella_e_brochure.pdf',
    constructionUpdateUrl:
      'https://www.shalimar-oneworld.com/pdf/construction-updates/Marbella-Oct-26.pdf',
    officialProjectUrl: 'https://shalimar-oneworld.com/marbella/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'shalimar-pinnacle',
    slug: 'shalimar-pinnacle',
    name: 'Shalimar Pinnacle',
    category: 'Premium Residences',
    subCategories: ['Premium Residences', 'Apartments'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Two landmark towers rising 34 and 37 storeys with expansive 4 BHK + Study deck homes, duplexes, and penthouses.',
    overview:
      'Positioned along a prime lakeside frontage in Shalimar OneWorld, Shalimar Pinnacle houses the grandest-sized residences in the township. With two soaring towers of 34 and 37 storeys, it offers 4 BHK + Study deck homes, duplexes, and penthouses complemented by indoor and outdoor pools and hospitality lounges.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ705722/01/2024',
    configuration: '4 BHK + Study, Homes with Decks, Duplexes and Penthouses',
    projectHighlights: [
      '2 Towers of 34 & 37 Storeys',
      '12+ Lifestyle Features',
      '4 BHK + Study with Decks, Duplexes & Penthouses',
      'Indoor Pool with Deck & Adult Outdoor Pool',
    ],
    towers: '2 Towers',
    units: null,
    floors: '34 & 37 Storeys',
    amenities: [
      'Gymnasium',
      'Indoor Pool with Deck',
      'Adult Pool with Pool Deck',
      "Kid's Nursery with Play Area",
      'Indoor Gaming Zone',
      'Seating / Lounging Areas',
      'Steam & Sauna Changing Rooms',
      'Cricket Practice Court',
      'Water Wall',
      'Guest Waiting Lounge Area',
      'Banquet Hall / Party Hall with Kitchen',
      'Retail Store & Café',
      'Multi-use Games Area (MUGA Court)',
      'Pergola with Cabana',
    ],
    specifications: [
      {
        area: 'Living, Dining & Foyer',
        details:
          'Curated floor, wall, and ceiling specifications across foyer, family lounge, and living/dining spaces.',
      },
      {
        area: 'Bedrooms, Kitchen & Utility',
        details:
          'Master bedroom with dress room, sanitary ware/CP fittings, light sensor provisions, and utility toilet.',
      },
    ],
    logoImage: '/assets/logos/pinnacle-logo.png',
    cardImage: '/assets/residential/shalimar-pinnacle-card.jpg',
    heroImage: '/assets/residential/shalimar-pinnacle-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/shalimar-pinnacle-plan-1.jpg',
      '/assets/floor-plans/shalimar-pinnacle-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/shalimar-pinnacle-gal-1.jpg',
      '/assets/residential/shalimar-pinnacle-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/pinnacle/shalimar-pinnacle-e-brochure.pdf',
    constructionUpdateUrl:
      'https://shalimar-oneworld.com/pdf/construction-updates/Pinnacle-Oct-26.pdf',
    officialProjectUrl: 'https://shalimar-oneworld.com/shalimar-pinnacle/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'shalimar-valencia-towers',
    slug: 'shalimar-valencia-towers',
    name: 'Shalimar Valencia Towers',
    category: 'Premium Residences',
    subCategories: ['Premium Residences', 'Apartments'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Architected by Hafeez Contractor across 3 towers of 33 floors, offering 4 BHK + Study residences with servant room.',
    overview:
      'Shalimar Valencia Towers is a complex of luxury 4 BHK + Study residences with servant room, architected by renowned architect Hafeez Contractor. Spanning three 33-floor towers (Towers A, B, and C), residents enjoy private theatres, a library, poolside decks, and round-the-clock security.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ496663',
    configuration: 'Premium 4 BHK + Study with Servant Room',
    projectHighlights: [
      'Architected by Hafeez Contractor',
      '3 Towers (A, B, C) with 33 Floors',
      '18+ Lifestyle Features',
      'Private Theatres, Library & Poolside Decks',
    ],
    towers: '3 Towers (A, B, C)',
    units: null,
    floors: '33 Floors',
    amenities: [
      'Gymnasium',
      'Multipurpose Hall',
      'Private Theatres',
      'Swimming Pool for Adults and Kids',
      'Kids Play Area',
      'Badminton Court',
      'Jogging Track / Walkway',
      'Seating Plazas',
      'Jacuzzi',
      'Indoor Games',
      'Changing Rooms',
      'Fountains',
      'Lush Green Lawns',
      'Library',
    ],
    specifications: [
      {
        area: 'Structure & Foundation',
        details: 'BIS-compliant seismic-considered RCC structure and foundation.',
      },
      {
        area: 'Interiors & Fittings',
        details:
          'Specification schedule covering bedrooms, kitchen, CP fittings & accessories, and lift lobbies.',
      },
    ],
    logoImage: '/assets/logos/valencia-towers-logo.png',
    cardImage: '/assets/residential/shalimar-valencia-towers-card.jpg',
    heroImage: '/assets/residential/shalimar-valencia-towers-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/shalimar-valencia-towers-plan-1.jpg',
      '/assets/floor-plans/shalimar-valencia-towers-plan-2.webp',
    ],
    galleryImages: [
      '/assets/residential/shalimar-valencia-towers-gal-1.jpg',
      '/assets/residential/shalimar-valencia-towers-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/valencia-towers/valencia_tower_brochure.pdf',
    constructionUpdateUrl:
      'https://shalimar-oneworld.com/pdf/construction-updates/Valencia-Tower-Oct-26.pdf',
    officialProjectUrl:
      'https://shalimar-oneworld.com/shalimar-valencia-towers/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'valencia-county-east',
    slug: 'valencia-county-east',
    name: 'Shalimar Valencia County East',
    category: 'Villas',
    subCategories: ['Villas', 'Premium Residences'],
    publishedStatus: 'Ongoing',
    shortDescription:
      '51 private 4 BHK villas balancing independent garden living with gated township security and 12+ lifestyle amenities.',
    overview:
      'Shalimar Valencia County East brings together 51 spacious 4 BHK villas designed for families seeking low-rise privacy within the broader OneWorld township. Curated outdoor courts, botanical and herbal gardens, and an amphitheatre foster community living without compromising personal space.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ707640',
    configuration: '4 BHK Villas',
    projectHighlights: [
      '51 Villa Units',
      '12+ Lifestyle Features',
      '4 BHK Villas',
      'Herbal & Flower Gardens with Amphitheatre',
    ],
    towers: null,
    units: '51 Units',
    floors: null,
    amenities: [
      'Badminton Court',
      'Box Cricket',
      'Half Basketball Court',
      'Dog Park',
      'Jogging Track',
      'Kids Play Area',
      'Event Lawn & Sit-out Area',
      'Herbal and Medicinal Garden',
      'Flower Garden',
      'Amphitheatre',
    ],
    specifications: [
      {
        area: 'Structure & Foundation',
        details:
          'Structure designed for highest seismic considerations per BIS code with reinforced concrete footings and columns.',
      },
      {
        area: 'Windows & Villa Exterior',
        details:
          'Powder-coated aluminium or uPVC frame windows with clear glass; central porch and driveway layout.',
      },
    ],
    logoImage: '/assets/logos/valencia-county-east-logo.png',
    cardImage: '/assets/residential/valencia-county-east-card.jpg',
    heroImage: '/assets/residential/valencia-county-east-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/valencia-county-east-plan-1.jpg',
      '/assets/floor-plans/valencia-county-east-plan-2.jpg',
    ],
    galleryImages: ['/assets/residential/valencia-county-east-gal-1.webp'],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/valencia-county-east/valencia_county_east_brochure.pdf',
    constructionUpdateUrl:
      'https://www.shalimar-oneworld.com/pdf/construction-updates/Valencia-County-East-Oct-26.pdf',
    officialProjectUrl: 'https://shalimar-oneworld.com/valencia-county-east/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'whispering-woods',
    slug: 'whispering-woods',
    name: 'Shalimar Whispering Woods',
    category: 'Apartments',
    subCategories: ['Apartments'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Three 25-floor residential towers offering 3 BHK + Servant residences enveloped by lily ponds, senior parks, and 18+ lifestyle amenities.',
    overview:
      'Designed as a tranquil residential enclave within Shalimar OneWorld, Whispering Woods comprises 3 towers rising 25 floors with 3 BHK + Servant homes. Residents enjoy hand-picked podium and landscape amenities—from a lily pond pavilion and outdoor BBQ lawns to a podium-level gym and indoor library.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ380751',
    configuration: '3 BHK + Servant Room',
    projectHighlights: [
      '3 Towers with 25 Floors',
      '18+ Lifestyle Features',
      '3 BHK + Servant Room',
      'Lily Pond Pavilion & Podium-Level Gym',
    ],
    towers: '3 Towers',
    units: null,
    floors: '25 Floors',
    amenities: [
      'Swimming Pool for Adults & Kids',
      'Changing Rooms',
      'Multipurpose Lawn',
      'Outdoor BBQ',
      'Senior Citizen Park & Yoga Lawn',
      'Kids Play Area',
      'Interactive Seating Spaces',
      'Jogging Track Walkway',
      'Lily Pond with Pavilion',
      'Cricket Practice Net',
      'Gym at Podium Level',
      'Indoor Games & Library',
      'Party Hall',
    ],
    specifications: [
      {
        area: 'Structure & Flooring',
        details:
          'Seismic-considered RCC structure; wooden laminated flooring/tiles in master bedroom and vitrified tiles (minimum 600x600mm) in other bedrooms.',
      },
      {
        area: 'Living, Kitchen & Toilets',
        details:
          'Coordinated wall and ceiling finishes, kitchen counters, and sanitary ware specifications.',
      },
    ],
    logoImage: '/assets/logos/whispering-woods-logo.png',
    cardImage: '/assets/residential/whispering-woods-card.jpg',
    heroImage: '/assets/residential/whispering-woods-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/whispering-woods-plan-1.jpg',
      '/assets/floor-plans/whispering-woods-plan-2.jpg',
    ],
    galleryImages: ['/assets/residential/whispering-woods-gal-1.jpg'],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/whispering-woods/WhisperingWoods_Brochure.pdf',
    constructionUpdateUrl:
      'https://www.shalimar-oneworld.com/pdf/construction-updates/WhisperingWoods-Oct-26-GH-14.pdf',
    officialProjectUrl: 'https://shalimar-oneworld.com/whispering-woods/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'belvedere-suites',
    slug: 'belvedere-suites',
    name: 'Shalimar Belvedere Suites',
    category: 'Premium Residences',
    subCategories: ['Premium Residences', 'Apartments'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Boutique 28-storey residence of 90 exclusive units featuring 4 BHK + Servant suites and Duplex Penthouses.',
    overview:
      'Shalimar Belvedere Suites delivers low-density luxury living with just 90 residences across a 28-storey vertical tower. Featuring expansive 4 BHK + Servant suites and Duplex Penthouses, it includes a rooftop BBQ deck, wellness acupressure garden, amphitheater, and adult & kids pools.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ263280',
    configuration: '4 BHK + Servant Room, Duplex Penthouses',
    projectHighlights: [
      '28 Storeys, 90 Exclusive Units',
      '12+ Lifestyle Features',
      '4 BHK + Servant Room & Duplex Penthouses',
      'Rooftop BBQ Area & Wellness Acupressure Garden',
    ],
    towers: null,
    units: '90 Units',
    floors: '28 Storeys',
    amenities: [
      'Pool - Adult & Kids',
      'Gymnasium',
      'Party / Banquet Hall',
      'Rooftop BBQ Area',
      'Kids Play Area',
      "Elders' Garden",
      'Party Lawn & Colour Garden',
      'Yoga Area',
      'Amphitheater',
      'Wellness & Acupressure Garden',
    ],
    specifications: [
      {
        area: 'Structure & Flooring',
        details:
          'Seismic-designed RCC structure; wooden laminated flooring in master bedroom and vitrified tiles (minimum 600x600mm) in other bedrooms.',
      },
      {
        area: 'Finishes & Fixtures',
        details:
          'Specification schedule covers living/dining room, toilets, kitchen counters, and sanitary ware.',
      },
    ],
    logoImage: '/assets/logos/belvedere-suites-logo.png',
    cardImage: '/assets/residential/belvedere-suites-card.jpg',
    heroImage: '/assets/residential/belvedere-suites-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/belvedere-suites-plan-1.jpg',
      '/assets/floor-plans/belvedere-suites-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/belvedere-suites-gal-1.webp',
      '/assets/residential/belvedere-suites-gal-2.webp',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/belvederesuites/BELSUITES-BROCHURE.pdf',
    constructionUpdateUrl:
      'https://www.shalimar-oneworld.com/pdf/construction-updates/belvedere-suites-oct.pdf',
    officialProjectUrl: 'https://shalimar-oneworld.com/belvederesuites/',
    lastVerifiedDate: '2026-12-09',
  },

  // =========================================================
  // COMPLETED PROJECTS (5)
  // =========================================================
  {
    id: 'belvedere-court-3',
    slug: 'belvedere-court-3',
    name: 'Shalimar Belvedere Court 3',
    category: 'Apartments',
    subCategories: ['Apartments', 'Premium Residences'],
    publishedStatus: 'Completed',
    shortDescription:
      'Six residential towers with 319 units ranging from 2 BHK to Skyvillas, anchored by a dedicated clubhouse and lakeside access.',
    overview:
      'Part of the sought-after Belvedere Court precinct in Shalimar OneWorld, Belvedere Court 3 brings together 6 towers and 319 units across 2 BHK, 3 BHK + Servant, 4 BHK + Servant, and Skyvilla residences. Its exclusive clubhouse provides swimming pools, a fully equipped gym, indoor café, and banquet hall.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ260653',
    configuration: '2 BHK, 3 BHK + Servant, 4 BHK + Servant, Skyvilla',
    projectHighlights: [
      '6 Towers, 319 Units',
      '12+ Lifestyle Features',
      '2 BHK to 4 BHK + Servant & Skyvilla',
      'Exclusive Clubhouse with Indoor Café & Banquet',
    ],
    towers: '6 Towers',
    units: '319 Units',
    floors: null,
    amenities: [
      'Exclusive Clubhouse',
      'Swimming Pool',
      'Kids Pool',
      'Fully-Equipped Gym',
      'Lounge / Indoor Cafe',
      'Banquet Hall',
      'Kids Play Area',
    ],
    specifications: [
      {
        area: 'Structure & Foundation',
        details:
          'Structure designed with the highest seismic considerations for the zone per BIS code.',
      },
      {
        area: 'Interiors & Sanitary Ware',
        details:
          'Complete flooring/skirting, wall and ceiling finishes, kitchen counters, and sanitary ware.',
      },
    ],
    logoImage: '/assets/logos/belvedere-court-3-logo.png',
    cardImage: '/assets/residential/belvedere-court-3-card.jpg',
    heroImage: '/assets/residential/belvedere-court-3-banner.png',
    floorPlanImages: [
      '/assets/floor-plans/belvedere-court-3-plan-1.jpg',
      '/assets/floor-plans/belvedere-court-3-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/belvedere-court-3-gal-1.jpg',
      '/assets/residential/belvedere-court-3-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/belvedere-court-3/belvedere_court3_brochure.pdf',
    constructionUpdateUrl: null,
    officialProjectUrl: 'https://shalimar-oneworld.com/belvedere-court-3/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'valencia-county',
    slug: 'valencia-county',
    name: 'Shalimar Valencia County',
    category: 'Villas',
    subCategories: ['Villas', 'Premium Residences'],
    publishedStatus: 'Completed',
    shortDescription:
      'Completed 3-floor villa enclave comprising 83 private 4 BHK villas with outdoor sports courts, dog park, and community greens.',
    overview:
      'Shalimar Valencia County is an established 4 BHK villa precinct of 83 units spanning 3 floors within Shalimar OneWorld. Designed around landscaped parks, pet-friendly spaces, and active recreation courts, it exemplifies low-rise gated villa living in Gomti Nagar Extension.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ612919',
    configuration: '4 BHK Villas',
    projectHighlights: [
      '3 Floors, 83 Villa Units',
      '12+ Lifestyle Features',
      '4 BHK Villas',
      'Dedicated Dog Park, Cricket Pitch & Outdoor Gym',
    ],
    towers: null,
    units: '83 Units',
    floors: '3 Floors',
    amenities: [
      'Outdoor Gym',
      'Cricket Pitch',
      'Dog Park',
      'Kids Pool',
      'Half Basketball Court',
      'Covered Seating',
      'Kids Play Area',
      'Multi-purpose Court',
      'Gymnasium',
      'Indoor Games Room',
    ],
    specifications: [
      {
        area: 'Structure & Foundation',
        details:
          'BIS-compliant seismic-considered RCC footings and columns.',
      },
      {
        area: 'Doors, Glazing & Exterior',
        details:
          'Main entrance detailing, external door/window glazing, central porch, driveway, and weather-resistant exterior wall finishes.',
      },
    ],
    logoImage: '/assets/logos/valencia-county-logo.png',
    cardImage: '/assets/residential/valencia-county-card.jpg',
    heroImage: '/assets/residential/valencia-county-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/valencia-county-plan-1.jpg',
      '/assets/floor-plans/valencia-county-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/valencia-county-gal-1.jpg',
      '/assets/residential/valencia-county-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/valencia-county/valencia_county_e_brochure.pdf',
    constructionUpdateUrl: null,
    officialProjectUrl: 'https://shalimar-oneworld.com/valencia-county/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'belvedere-court-1',
    slug: 'belvedere-court-1',
    name: 'Shalimar Belvedere Court 1',
    category: 'Apartments',
    subCategories: ['Apartments', 'Premium Residences'],
    publishedStatus: 'Completed',
    shortDescription:
      'Lake District residences across 2 towers (112 units) offering 3 BHK + Servant and 4 BHK + Servant homes beside the central lake.',
    overview:
      'Situated in the Lake District—one of the premier neighbourhoods of Shalimar OneWorld—Belvedere Court 1 offers 112 expansive residences across 2 towers overlooking the central lake. Residents sit steps away from lakeside cafés, retail avenues, and Club One, complemented by terrace leisure decks.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ12850',
    configuration: '3 BHK + Servant & 4 BHK + Servant Room',
    projectHighlights: [
      '2 Towers, 112 Units',
      '18+ Lifestyle Features',
      '3 BHK + Servant & 4 BHK + Servant Room',
      'Lake District Location Adjacent to Central Lake',
    ],
    towers: '2 Towers',
    units: '112 Units',
    floors: null,
    amenities: [
      'Terrace Pool Deck (Deck for a Dip)',
      'Fully Equipped Terrace Gym (Workout with a View)',
      'Terrace Banquet Hall (Sunset Soirées)',
      'Adjacent to Central Lake One',
      'Proximity to Lakeside Cafés & Bistros',
      'Proximity to Retail Avenues',
    ],
    specifications: [
      {
        area: 'Structure & Interiors',
        details:
          'Flooring/skirting, wall finishes, ceiling specifications, kitchen counters, and sanitary ware schedules.',
      },
    ],
    logoImage: '/assets/logos/belvedere-court-1-logo.png',
    cardImage: '/assets/residential/belvedere-court-1-card.jpg',
    heroImage: '/assets/residential/belvedere-court-1-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/belvedere-court-1-plan-1.jpg',
      '/assets/floor-plans/belvedere-court-1-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/belvedere-court-1-gal-1.jpg',
      '/assets/residential/belvedere-court-1-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/belvedere-court-1/Belvedere_brochure_1.pdf',
    constructionUpdateUrl:
      'https://www.shalimar-oneworld.com/images/belvedere-court-1/belvedere_court_3_aug-23.pdf',
    officialProjectUrl: 'https://shalimar-oneworld.com/belvedere-court-1/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'shalimar-vista',
    slug: 'shalimar-vista',
    name: 'Shalimar Vista',
    category: 'Apartments',
    subCategories: ['Apartments'],
    publishedStatus: 'Completed',
    shortDescription:
      'Seven residential towers in the Lake District comprising 580 residences in 2 and 3 bedroom configurations around a landscaped central park.',
    overview:
      'A part of the Lake District residential precinct in Shalimar OneWorld, Shalimar Vista is a collection of seven stately towers offering 580 two- and three-bedroom residences (including 2 BHK + Study & 3 BHK layouts). Exclusive resident amenities include a swimming pool, community hall, jogging track, and double-height tower lobbies.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ4833',
    configuration: '2 BHK + Study & 3 BHK Residences (2 & 3 Bedroom)',
    projectHighlights: [
      '7 Residential Towers, 580 Units',
      '18+ Lifestyle Features',
      'Part of the Lake District Precinct',
      '2 & 3 Bedroom Residences with Central Park',
    ],
    towers: '7 Towers',
    units: '580 Units',
    floors: null,
    amenities: [
      'Swimming Pool & Kids Pool Area',
      'Gymnasium',
      'Multipurpose Community Hall',
      'Kids Play Area',
      'Landscaped Jogging Track',
      'Sit-out Areas & Gazebos',
      'Water Features',
      'Double Height Lobbies in Every Tower',
    ],
    specifications: [
      {
        area: 'Structure & Interiors',
        details:
          'BIS-compliant seismic RCC structure with flooring/skirting, wall/ceiling finishes, kitchen counters, and sanitary ware.',
      },
    ],
    logoImage: '/assets/logos/vista-logo.png',
    cardImage: '/assets/residential/shalimar-vista-card.jpg',
    heroImage: '/assets/residential/shalimar-vista-banner.webp',
    floorPlanImages: [
      '/assets/floor-plans/shalimar-vista-plan-1.jpg',
      '/assets/floor-plans/shalimar-vista-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/shalimar-vista-gal-1.jpg',
      '/assets/residential/shalimar-vista-gal-2.jpg',
    ],
    brochureUrl: null,
    constructionUpdateUrl: null,
    officialProjectUrl: 'https://shalimar-oneworld.com/vista/',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'belvedere-court-2',
    slug: 'belvedere-court-2',
    name: 'Shalimar Belvedere Court 2',
    category: 'Apartments',
    subCategories: ['Apartments', 'Premium Residences'],
    publishedStatus: 'Completed',
    shortDescription:
      'Phase 2 of the Lake District’s Belvedere Court precinct featuring 2 towers (112 units) of 3 BHK + Servant & 4 BHK + Servant residences.',
    overview:
      'Continuing the downtown lakeside character of Belvedere Court in the Lake District, Belvedere Court 2 offers 112 spacious 3 BHK + Servant and 4 BHK + Servant residences across 2 towers. Residents enjoy terrace pool and fitness decks along with immediate proximity to the central lake and Club One.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ17338',
    configuration: '3 BHK + Servant & 4 BHK + Servant Room',
    projectHighlights: [
      '2 Towers, 112 Units',
      '18+ Lifestyle Features',
      '3 BHK + Servant & 4 BHK + Servant Room',
      'Lake District Precinct with Terrace Amenities',
    ],
    towers: '2 Towers',
    units: '112 Units',
    floors: null,
    amenities: [
      'Terrace Pool Deck (Deck for a Dip)',
      'Fully Equipped Terrace Gym (Workout with a View)',
      'Terrace Banquet Hall (Sunset Soirées)',
      'Adjacent to Central Lake One',
      'Proximity to Lakeside Cafés & Bistros',
      'Proximity to Retail Avenues',
    ],
    specifications: [
      {
        area: 'Structure & Interiors',
        details:
          'Flooring/skirting, wall finishes, ceiling specifications, kitchen counters, and sanitary ware schedules.',
      },
    ],
    logoImage: '/assets/logos/belvedere-court-2-logo.png',
    cardImage: '/assets/residential/belvedere-court-2-card.jpg',
    heroImage: '/assets/residential/belvedere-court-2-banner.jpg',
    floorPlanImages: [
      '/assets/floor-plans/belvedere-court-2-plan-1.jpg',
      '/assets/floor-plans/belvedere-court-2-plan-2.jpg',
    ],
    galleryImages: [
      '/assets/residential/belvedere-court-2-gal-1.jpg',
      '/assets/residential/belvedere-court-2-gal-2.jpg',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/belvedere-court-1/Belvedere_brochure_2.pdf',
    constructionUpdateUrl: null,
    officialProjectUrl: 'https://shalimar-oneworld.com/belvedere-court-2/',
    lastVerifiedDate: '2026-12-09',
  },

  // =========================================================
  // COMMERCIAL PROJECT (1)
  // =========================================================
  {
    id: 'shalimar-business-district',
    slug: 'shalimar-business-district',
    name: 'Shalimar Business District',
    category: 'Commercial',
    subCategories: ['Commercial'],
    publishedStatus: 'Ongoing',
    shortDescription:
      'Flagship commercial precinct inside Shalimar OneWorld featuring contemporary high-performance glass façade architecture and corporate workspaces.',
    overview:
      'At the commercial heart of Shalimar OneWorld lies Shalimar Business District—conceived for modern enterprises, corporate offices, and business hubs. Its world-class architecture features tall towers with a structural/curtain-wall high-performance glass façade interwoven with LED accents, eco-friendly engineering, high-speed elevators, relaxing outdoor patios, and seamless connectivity to OneWorld’s residential and lifestyle precincts.',
    phaseNote: null,
    reraNumber: 'UPRERAPRJ143786/01/2024',
    configuration: 'Commercial Office & Business Spaces',
    projectHighlights: [
      'Structural / Curtain Wall High-Performance Glass Façade',
      'Integrated LED Architectural Lighting',
      'Eco-Friendly Commercial Design & Outdoor Patios',
      'Located at Gomti Nagar Extension, Shalimar OneWorld',
    ],
    towers: null,
    units: null,
    floors: null,
    amenities: [
      'High-Performance Glass Façade with Architectural LED Lighting',
      'High-Speed Elevators / Lifts',
      '100% Power Backup & Critical/Emergency Lighting',
      'Grand Entrance & Ground Floor Lift Lobby',
      'Luxurious Outdoor Patios for Teams',
      'Advanced Fire Safety & Sprinkler Systems',
      'Multi-Level Security Surveillance',
    ],
    specifications: [
      {
        area: 'Structure & Facade',
        details:
          'Structure designed with highest seismic consideration per BIS code; external structural/curtain wall glazing with high-performance glass.',
      },
      {
        area: 'Lobbies & Flooring',
        details:
          'Italian Marble, Granite, and superior quality tiles across entrance & ground floor lift lobbies, typical floor lift lobbies, and corridors.',
      },
      {
        area: 'Building Services & Safety',
        details:
          'High-speed elevators, power backup, critical/emergency lighting, sprinklers, and comprehensive fire safety features.',
      },
    ],
    logoImage: '/assets/logos/sbd-logo.png',
    cardImage: '/assets/commercial/sbd-card.jpg',
    heroImage: '/assets/commercial/sbd-banner.jpg',
    floorPlanImages: [
      '/assets/commercial/sbd-siteplan-1.jpg',
      '/assets/commercial/sbd-siteplan-2.jpg',
    ],
    galleryImages: [
      '/assets/commercial/sbd-overview.jpg',
      '/assets/commercial/sbd-gal-1.webp',
      '/assets/commercial/sbd-gal-2.webp',
    ],
    brochureUrl:
      'https://www.shalimar-oneworld.com/images/sbd/SBD-E-Brochure.pdf',
    constructionUpdateUrl:
      'https://www.shalimar-oneworld.com/pdf/construction-updates/SBD-Oct-26.pdf',
    officialProjectUrl:
      'https://shalimar-oneworld.com/shalimar-business-district/',
    lastVerifiedDate: '2026-12-09',
  },
];

export const RESIDENTIAL_PROJECTS = PROJECTS.filter(
  (p) => p.category !== 'Commercial'
);

export const COMMERCIAL_PROJECTS = PROJECTS.filter(
  (p) => p.category === 'Commercial'
);

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export const ASSET_CHECKLIST = [
  {
    folder: '/assets/township',
    status: 'Available',
    items: 'Official Shalimar OneWorld wordmark and hero/township photography',
  },
  {
    folder: '/assets/township',
    status: 'Available',
    items: 'Official OneWorld hero image, Lake District banner, and 6 township gallery visuals',
  },
  {
    folder: '/assets/residential',
    status: 'Available',
    items: 'Card thumbnails, hero banners, and gallery images for all 14 residential projects',
  },
  {
    folder: '/assets/commercial',
    status: 'Available',
    items: 'Shalimar Business District card, banner, overview, site plans, and gallery visuals',
  },
  {
    folder: '/assets/lifestyle',
    status: 'Available',
    items: 'Lakeside Café, Club One cover/banner, Sports, Education, Healthcare, Landscape, Security, Command Centre',
  },
  {
    folder: '/assets/floor-plans',
    status: 'Available',
    items: 'Floor plans & site plans for all 14 residential projects',
  },
  {
    folder: '/assets/brochures',
    status: 'Linked Externally',
    items: 'Official project E-Brochure & construction update PDFs linked directly to shalimar-oneworld.com (Vista brochure unavailable on official site)',
  },
];
