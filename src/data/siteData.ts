export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  to?: string;
  items?: NavLinkItem[];
}

export interface TestimonialItem {
  id: string;
  author: string;
  rating: number;
  quote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  alt: string;
  src: string;
  category: string;
}

export interface ContentSection {
  heading?: string;
  paragraphs: string[];
  bulletItems?: { title: string; body: string }[];
}

export interface PageDefinition {
  slug: string;
  path: string;
  legacyHash: string;
  navTitle: string;
  category: 'company' | 'roofing' | 'roof-type' | 'gallery' | 'contact';
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  summary: string;
  sideImages?: { src: string; alt: string; isGraphic?: boolean }[];
  sections: ContentSection[];
  relatedSlugs: string[];
}

export const COMPANY_INFO = {
  name: 'Wright Brothers Roofing',
  tagline: 'Roofing, Roofing Repairs and Roof Inspections Specialists in Lago Vista, Austin and Marble Falls',
  serviceAreaShort: 'Lago Vista, Austin and Marble Falls, TX',
  streetAddress: '7901 Flintlock Cir',
  cityStateZip: 'Lago Vista, TX 78645',
  fullAddress: '7901 Flintlock Cir, Lago Vista, TX 78645',
  primaryPhone: '512.267.3308',
  primaryPhoneHref: 'tel:+15122673308',
  secondaryPhone: '512.203.9361',
  secondaryPhoneHref: 'tel:+15122039361',
  email: 'jeremy@wrightbrothersroofing.com',
  emailHref: 'mailto:jeremy@wrightbrothersroofing.com',
  logoSrc: '/assets/logo.png',
  logoAlt: 'Wright Brothers Roofing, Roofing, Roofing Repairs and Roof Inspections',
  mapMarkerSrc: '/assets/map-marker.jpg',
  googleMapsPlaceUrl:
    'https://www.google.com/maps/place/Wright+Brothers+Roofing/@30.3619806,-98.5087316,9z/data=!3m1!4b1!4m5!3m4!1s0x0:0xd41004a647264da5!8m2!3d30.479931!4d-97.981217?hl=en',
  googleMapsReviewsUrl:
    'https://www.google.com/maps/place/Wright+Brothers+Roofing/@30.3631762,-97.9506156,10z/data=!4m7!3m6!1s0x0:0xd41004a647264da5!8m2!3d30.479931!4d-97.981217!9m1!1b1?hl=en',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d881168.003255138!2d-98.49805138940933!3d30.377582737708426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xd41004a647264da5!2sWright+Brothers+Roofing!5e0!3m2!1sen!2sca!4v1548175832677',
};

export const ACCEPTED_PAYMENTS = [
  { name: 'Visa', src: '/assets/payments/visa.png' },
  { name: 'Mastercard', src: '/assets/payments/mastercard.png' },
  { name: 'American Express', src: '/assets/payments/amex.png' },
  { name: 'Discover', src: '/assets/payments/discover.png' },
  { name: 'PayPal', src: '/assets/payments/paypal.png' },
  { name: 'Cash', src: '/assets/payments/cash.png' },
  { name: 'Debit', src: '/assets/payments/debit.png' },
  { name: 'Check', src: '/assets/payments/check.png' },
];

export const WHAT_SETS_US_APART = {
  heading: 'What sets us apart',
  items: [
    'Cobra 3 Ridge Vent installed on every home',
    '1 ½ X 1 ½ Painted Metal Drip Edge installed on every home',
    '4 Sheets ½" Decking free of charge if needed',
    'New Valley Metal installed on every home',
    'Hand Drive Nails (no guns)',
    '7 year labor warranty',
  ],
  closing:
    'As we only use the best materials and apply them the "old fashioned" way, we are able to give the longest warranty in the business. We look forward to working with you!',
};

export const ABOUT_INTRO_PARAGRAPHS = [
  'Thank you for visiting the webpage of Wright Brothers Roofing, a roofing company based in Lago Vista area. We are open to any questions you may have about the Lago Vista roofing products and services that Wright Brothers Roofing provides. Wright Brothers Roofing has been established in the Lago Vista roofing sector for several years as the perennial leader of roofing materials and workmanship.',
  "Wright Brothers Roofing will always deliver on its promise to ensure the best quality materials and the most driven roofers. Wright Brothers Roofing has an several offices situated in Lago Vista and is planning on expanding into other territories. Wright Brothers Roofing stresses integrity and breeds excellence. We are artisans and take pride in the roofing services we provide to our customers in the Lago Vista roofing sector. Wright Brothers Roofing 's motto is integrity and customer satisfaction breeds customer loyalty; and we will live and die by that adage.",
  'Wright Brothers Roofing also ensures that our prices are competitive for roofing in Lago Vista .We are aware that people want to balance cost with quality. Wright Brothers Roofing employs the "more for less" marketing strategy in the sense that we strive to offer the best materials and labor for Lago Vista roofing at a fraction of the cost of our competitors. Wright Brothers Roofing believes that by delighting our customers with a superior service we can expand our brand as an established leader in the Lago Vista roofing industry.',
  'Wright Brothers Roofing is open to customized Lago Vista roofing services to meet your unique tastes. As a reputable Lago Vista roofing service provider, Wright Brothers Roofing has roofing materials to meet even the most distinguished tastes.',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'aaron-albin',
    author: 'Aaron Albin',
    rating: 5,
    quote:
      "Best roofing company I've ever dealt with. Super honest assessment of our current situation, frank recommendations, and guided walkthrough of options. Highly recommended to anybody needing or considering roofing work.",
  },
  {
    id: 'jessica-longoria',
    author: 'Jessica Longoria',
    rating: 5,
    quote: 'Great job and expertise!',
  },
  {
    id: 'damaris-morales',
    author: 'Damaris Morales',
    rating: 5,
    quote:
      'Wright Brothers Roofing is amazing!!! They quoted my roof replacement, and scheduled my appointment on the same day. They kept me abreast of any changes, since my replacement happened during Hurricane Harvey relief. They went above and beyond fixing a small repair that would have cost me to have a plumber come out as well. The work was completed, and the crew cleaned up like they were never there. I would recommend them to anyone needing roof repairs or replacement.',
  },
];

export const HERO_SLIDES = [
  {
    src: '/assets/background/bg01.jpg',
    alt: 'Lago Vista Roofing',
    caption: 'Residential & Commercial Roofing',
  },
  {
    src: '/assets/background/bg02.jpg',
    alt: 'Lago Vista Residential Roofing',
    caption: 'Lago Vista Residential Roofing',
  },
  {
    src: '/assets/background/bg03.jpg',
    alt: 'Lago Vista Commercial Roofing',
    caption: 'Austin & Marble Falls Commercial Roofing',
  },
  {
    src: '/assets/background/bg04.jpg',
    alt: 'Lago Vista Gutters',
    caption: 'Standing Seam Metal & Gutters',
  },
  {
    src: '/assets/background/bg05.jpg',
    alt: 'Lago Vista Siding',
    caption: 'Metal Roofing & Exterior Siding',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'metal-roofing',
    title: 'Metal Roofing',
    alt: 'Marble Falls Roofing, Marble Falls Metal Roofing',
    src: '/assets/gallery/metal-roofing.jpg',
    category: 'Roofing',
  },
  {
    id: 'residential-metal-roofing',
    title: 'Residential Metal Roofing',
    alt: 'Residential Metal Roofing in Lago Vista, Austin and Marble Falls',
    src: '/assets/gallery/residential-metal-roofing.jpg',
    category: 'Roofing',
  },
  {
    id: 'residential-roofing',
    title: 'Residential Roofing',
    alt: 'Residential Roofing in Lago Vista, Austin and Marble Falls',
    src: '/assets/gallery/residential-roofing.jpg',
    category: 'Roofing',
  },
];

export const NAVIGATION: NavGroup[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Company',
    items: [
      { label: 'About Us', to: '/about-us' },
      { label: 'Testimonials', to: '/testimonials' },
    ],
  },
  {
    label: 'Roofing',
    items: [
      { label: 'Roofing Services', to: '/roofing-services' },
      { label: 'Residential Roofing Services', to: '/residential-roofing' },
      { label: 'Residential Roofing Repair', to: '/residential-roofing-repair' },
      { label: 'Commercial Roofing', to: '/commercial-roofing' },
      { label: 'Commercial Roof Maintenance', to: '/commercial-roof-maintenance-programs' },
      { label: 'Gutters', to: '/gutters' },
      { label: 'Siding', to: '/siding' },
    ],
  },
  {
    label: 'Types of Roofs',
    items: [
      { label: 'EPDM Roofing', to: '/epdm-roofing' },
      { label: 'Flat Roofs', to: '/flat-roof' },
      { label: 'Green Roofs', to: '/green-roofs' },
      { label: 'Modified Bitumen Roofing', to: '/modified-bitumen-roofing' },
      { label: 'Shingle Roofing', to: '/shingle-roofing' },
      { label: 'Tar and Gravel Roofing', to: '/tar-gravel-roofing' },
      { label: 'Tile Roofing', to: '/tile-roofing' },
      { label: 'White Membrane Roofing', to: '/white-membrane-roofing' },
      { label: 'Residential Metal Roofs', to: '/residential-metal-roof' },
      { label: 'Commercial Industrial Metal Roofing', to: '/commercial-industrial-metal-roofing' },
    ],
  },
  { label: 'Roofing Gallery', to: '/showcase' },
  { label: 'Contact', to: '/contact-us' },
];

export const LEGACY_HASH_MAP: Record<string, string> = {
  home: '/',
  'about-us': '/about-us',
  testimonials: '/testimonials',
  'roofing-services': '/roofing-services',
  'residential-roofing': '/residential-roofing',
  'residential-roofing-repair': '/residential-roofing-repair',
  'commercial-roofing': '/commercial-roofing',
  'commercial-roof-maintenance-programs': '/commercial-roof-maintenance-programs',
  'epdm-roofing': '/epdm-roofing',
  'flat-roof': '/flat-roof',
  'green-roofs': '/green-roofs',
  'modified-bitumen-roofing': '/modified-bitumen-roofing',
  'shingle-roofing': '/shingle-roofing',
  'tar-gravel-roofing': '/tar-gravel-roofing',
  'tile-roofing': '/tile-roofing',
  'white-membrane-roofing': '/white-membrane-roofing',
  'residential-metal-roof': '/residential-metal-roof',
  'commercial-industrial-metal-roofing': '/commercial-industrial-metal-roofing',
  showcase: '/showcase',
  'contact-us': '/contact-us',
  gutters: '/gutters',
  siding: '/siding',
};

export const CONTENT_PAGES: PageDefinition[] = [
  {
    slug: 'about-us',
    path: '/about-us',
    legacyHash: '#!about-us',
    navTitle: 'About Us',
    category: 'company',
    seoTitle: 'About Wright Brothers Roofing: Lago Vista, Austin and Marble Falls Roofer',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Lago Vista, Austin and Marble Falls Roofer',
    h1: 'About Wright Brothers Roofing',
    heroSubtitle: 'Serving Lago Vista, Austin, and Marble Falls with quality materials, hand-driven craftsmanship, and a 7 year labor warranty.',
    heroImage: '/assets/background/bg02.jpg',
    heroImageAlt: 'Residential roofing craftsmanship in Lago Vista, Austin and Marble Falls',
    summary:
      'A roofing company based in the Lago Vista area committed to competitive pricing, quality materials, and customer satisfaction.',
    sections: [
      {
        paragraphs: ABOUT_INTRO_PARAGRAPHS,
      },
    ],
    relatedSlugs: ['roofing-services', 'residential-roofing', 'testimonials', 'contact-us'],
  },
  {
    slug: 'roofing-services',
    path: '/roofing-services',
    legacyHash: '#!roofing-services',
    navTitle: 'Roofing Services',
    category: 'roofing',
    seoTitle: 'Lago Vista, Austin and Marble Falls Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Austin, Lago Vista and Marble Falls Roofing Services',
    h1: 'Lago Vista, Austin & Marble Falls Roofing Services',
    heroSubtitle: 'Comprehensive residential and commercial roofing materials engineered for durability, reliability, and style.',
    heroImage: '/assets/background/bg01.jpg',
    heroImageAlt: 'Lago Vista Roofing Services',
    summary:
      'Aluminized steel, asphalt and fiberglass shingles, bituminous materials, slate, polycarbonate sheeting, tiles, and waterproof roofing supplies.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing in Austin has several different roofing materials that we use to cater to the varying tastes of our customers including aluminized steel, air blown, dead-level, and special steep asphalt, fiberglass, and other alloy based shingles, bituminous and asphaltic materials, slate, thatch, polycarbonate sheeting, tiles, polyester, waterproof supplies, and many other roofing materials that stress durability, reliability, and style. Wright Brothers Roofing has several production facilities that mass-produce roofing materials in the Austin roofing sector.',
        ],
      },
    ],
    relatedSlugs: [
      'residential-roofing',
      'residential-roofing-repair',
      'commercial-roofing',
      'commercial-roof-maintenance-programs',
    ],
  },
  {
    slug: 'residential-roofing',
    path: '/residential-roofing',
    legacyHash: '#!residential-roofing',
    navTitle: 'Residential Roofing Services',
    category: 'roofing',
    seoTitle: 'Lago Vista, Austin and Marble Falls Residential Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Austin Residential Roofing',
    h1: 'Residential Roofing Services',
    heroSubtitle: 'Customized residential roofing solutions combining long-lasting materials, sturdy protection, and architectural style.',
    heroImage: '/assets/background/bg01.jpg',
    heroImageAlt: 'Austin residential roofing services',
    summary:
      'Metal, tile, shingle, and flat residential roofing options plus certified roof repair services.',
    sideImages: [
      { src: '/assets/services/residential-roofing.jpg', alt: 'Austin residential roofing services' },
      { src: '/assets/services/residential-roofing-2.jpg', alt: 'Austin residential roofing services' },
    ],
    sections: [
      {
        paragraphs: [
          "Wright Brothers Roofing provides residential roofing materials and roofing type for the Austin roofing industry. On average, a home's roof must be replaced, or at least repaired, every decade. Wright Brothers Roofing guarantees much longer lasting roofing material but we felt it was pertinent to give you the average in the Austin roofing industry.",
          "Wright Brothers Roofing is well aware that one must choose the right roofing materials to ensure a sturdy and stylish support structure in Austin. We are also aware that you don't want to compromise value for design. Wright Brothers Roofing ensures the ideal solution for your residential roofing needs in the Austin roofing sector. Wright Brothers Roofing will customize our Austin roofing materials according to your unique needs. Some of the roofing variations Wright Brothers Roofing provides in the Austin roofing sector include:",
        ],
        bulletItems: [
          {
            title: 'Austin metal roofing specialist.',
            body: 'Metal roofing essentially consists of sheeting using galvanized steel (i.e., metal tiles or pieces). If you are looking for a lightweight, durable, portable, biodegradable, energy efficient, flexible, and element (fire, wind) resistant Austin roofing alloy look no further.',
          },
          {
            title: 'Wright Brothers Roofing has a great deal of experience with tile roofing in Austin.',
            body: 'Tile roofing is known for durability, being fire resistant but also being stylish.',
          },
          {
            title: 'Shingle roofing is very popular in the Austin area.',
            body: 'Roofing shingles consist of sheet materials that overlap one another individually. The customer has a choice between an amalgamation of different minerals and materials including composites, fibreglass, wood, and ceramics. Wright Brothers Roofing recommends fibreglass shingles over paper and wood based shingles because they are less of a fire hazard.',
          },
          {
            title: 'Flat roofing consists of horizontal sheathing or insulation.',
            body: 'This is in stark contrast to a veranda-esque arrangement such as a shingle roof and is more commonly used in commercial applications. Flat roofing is not recommended for colder climates, as flat Austin roofing materials-such as gravel-are not impermeable to aqueous solutions, such as ice.',
          },
        ],
      },
      {
        paragraphs: [
          'Wright Brothers Roofing is also a certified roof repair specialist. If your roof requires repair due to environmental damage or age; we can have a new roof on your Austin area home in record time.',
        ],
      },
    ],
    relatedSlugs: ['residential-roofing-repair', 'shingle-roofing', 'tile-roofing', 'residential-metal-roof'],
  },
  {
    slug: 'residential-roofing-repair',
    path: '/residential-roofing-repair',
    legacyHash: '#!residential-roofing-repair',
    navTitle: 'Residential Roofing Repair',
    category: 'roofing',
    seoTitle: 'Lago Vista, Austin and Marble Falls Residential Roofing Repair | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Residential Roofing Repair',
    h1: 'Residential Roofing Repair',
    heroSubtitle: 'Emergency and scheduled roof repairs across Lago Vista, Austin, and Marble Falls for sloped and flat roofs.',
    heroImage: '/assets/background/bg03.jpg',
    heroImageAlt: 'Marble Falls residential roofing repair',
    summary:
      'Fast, transparent roof repair consultations for weathering, hail, wind damage, flashing, fascias, and shingle repairs.',
    sideImages: [
      { src: '/assets/services/roof-repair.jpg', alt: 'Marble Falls residential roofing repair' },
    ],
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing also provides Marble Falls roofing repair services if you simply want to repair your damaged roof instead of replacing it altogether. We believe there are several reasons why roofs eventually need to be repaired, but there are certain environmental factors in particular that can accelerate the erosion process. For instance, we believe that the number one cause of roofing damage is lack of maintenance. An initial kink or problem that is ignored can rapidly spread across the roof. Moreover, Wright Brothers Roofing is well aware of the damage that Mother Nature can inflict on a roof. Continuous weathering via rain, hail, ice and wind will have an eventual toll on even the sturdiest of roofs. However, improper assembly and poor roofing design choices can also exacerbate roofing problems exponentially. For instance, improper or incompatible use of Marble Falls roofing materials can cause significant problems. Furthermore, the improper assembly or implementation of said roofing materials (i.e., frail roof structure that causes sagging) can also cause significant roofing damage.',
          'Fortunately, we strive to provide the best roofing repair service in the Lago Vista, Austin and Marble Falls area. Our roofers are dedicated, innovative, experienced, and educated and have a passion for all things roofing. They take great pride in the happiness and comfort that their roofing services provide for our Marble Falls roofing clients. Moreover, Wright Brothers Roofing provides several roofing services at very affordable rates. We also provide emergency repair services as well as scheduled repairs that work at your convenience.',
          'In addition, Wright Brothers Roofing believes that haste equals waste. We will always consult you on the materials, costs, and estimated repair time before any repairs are initiated. Wright Brothers Roofing is very flexible and can perform repairs on sloped or flat roofs, including performing asphalt and shingle installation as well as flashing and fascias.',
          'Hence, we are dedicated to providing the best possible service quickly-without breaking the bank. This "trifecta" based company philosophy is what drives Wright Brothers Roofing to become the industry leader that we are today. Please contact us today for your Marble Falls roofing repair and installation needs and we guarantee we will not leave you disappointed.',
        ],
      },
    ],
    relatedSlugs: ['residential-roofing', 'shingle-roofing', 'gutters', 'contact-us'],
  },
  {
    slug: 'commercial-roofing',
    path: '/commercial-roofing',
    legacyHash: '#!commercial-roofing',
    navTitle: 'Commercial Roofing',
    category: 'roofing',
    seoTitle: 'Lago Vista, Austin and Marble Falls Commercial Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Lago Vista Commercial Roofing',
    h1: 'Commercial Roofing Services',
    heroSubtitle: 'Commercial and industrial restorations, maintenance, full roof installations, and pre-evaluation reports.',
    heroImage: '/assets/background/bg03.jpg',
    heroImageAlt: 'Lago Vista commercial roofing',
    summary:
      'Built-Up, EPDM, Modified Bitumen, White Membrane, Metal, and Green roofing systems for commercial properties.',
    sideImages: [
      {
        src: '/assets/services/commercial-roofing.png',
        alt: 'Lago Vista commercial roofing',
        isGraphic: true,
      },
    ],
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing provides numerous Lago Vista roofing commercial and industrial services. We use state-of-the-art roofing materials and top-grade engineering to meet your professional roofing standards. For instance, Wright Brothers Roofing uses reflective coating on commercial roofs as a cost effective means to enhance longevity and lessen internal temperature. Moreover, we also provides other commercial and industrial Lago Vista roofing services, including restorations, maintenance, full roof installations, and pre-evaluation and prognosis reports. Below, are some of the Lago Vista roofing systems that we provide to cater to your unique needs:',
        ],
        bulletItems: [
          {
            title: 'Built-Up roofing Systems:',
            body: 'Wright Brothers Roofing can implement built-up roofing using tar and gravel materials. Using tar and gravel and the built-up roofing system is tried-and-true, and less expensive than its counterparts on large industrial or commercial buildings.',
          },
          {
            title: 'EPDM roofing System:',
            body: 'We also use ethylene propylene diene monomer (EPDM) as an industrial and commercial roofing system. EPDM is durable, versatile, and easy to employ. The EPDM roofing system consists of a highly efficient and effective synthetic compound made of rubber.',
          },
          {
            title: 'Modified Bitumen roofing System:',
            body: 'Wright Brothers Roofing also uses MBRF due to its ease of maintenance, and superior flexibility compared to the tar based built-up roofing system. Furthermore, it does not emit any fumes, has an average lifespan of 30 years, and is ideal for low or flat pitches.',
          },
          {
            title: 'White Membrane roofing System:',
            body: 'In addition, we currently use a white membrane roofing system as an EPDM variant. That is, we infuse it with titanium dioxide to reflect UV rays, thereby preventing damage to the polymer.',
          },
          {
            title: 'Metal roofing System:',
            body: 'Moreover, Wright Brothers Roofing recommends metal roofing due to its perfect balance between durability and style. Metal roofing is also fire resistant, immune to most elemental forces, and energy efficient.',
          },
          {
            title: 'Green roofing System:',
            body: 'For the ecologically conscious, we provide a green roof solution...literally. We can completely or partially cover your roof with vegetation and fauna. However, a water retardant membrane, drainage and irrigation system, and root barrier are installed underneath.',
          },
        ],
      },
      {
        paragraphs: [
          'Thus, Wright Brothers Roofing provides a diverse array of industrial and commercial Lago Vista roofing solutions. We also provide an exhaustive roof maintenance system to ensure your new roof will be your last.',
        ],
      },
    ],
    relatedSlugs: [
      'commercial-roof-maintenance-programs',
      'epdm-roofing',
      'white-membrane-roofing',
      'commercial-industrial-metal-roofing',
    ],
  },
  {
    slug: 'commercial-roof-maintenance-programs',
    path: '/commercial-roof-maintenance-programs',
    legacyHash: '#!commercial-roof-maintenance-programs',
    navTitle: 'Commercial Roof Maintenance',
    category: 'roofing',
    seoTitle: 'Lago Vista, Austin and Marble Falls Commercial Roof Maintenance | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Marble Falls Commercial Roof Maintenance Programs',
    h1: 'Commercial Roof Maintenance Programs',
    heroSubtitle: 'Routine inspections, gutter cleaning, and 24/7 emergency maintenance plans designed to extend commercial roof life.',
    heroImage: '/assets/background/bg05.jpg',
    heroImageAlt: 'Marble Falls Commercial Roof Maintenance Programs',
    summary:
      'Fixed-annual, bi-annual, and 24/7 emergency maintenance plans that protect commercial and industrial roofs.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing ensures that all our roofing products are top-of-the-line, AAA, Marble Falls roofing products. However, we are also well aware that eventually roofs will need to undergo some form of maintenance. Fortunately, roofing maintenance is generally very minimal and can be undertaken rather quickly and easily, with no hassles. We strongly believe that a routine roofing maintenance program can increase the life of your roof by up to 100% in the long-term.',
          'Moreover, Wright Brothers Roofing consists of a highly trained team of dedicated roofing professionals that can perform a routine maintenance check-up on your industrial or commercial roof to ensure that everything is up to speed. Furthermore, we will work around your schedule to ensure that our inspections are done at a convenient time for you with minimal disruption.',
          'In addition, we can provide an annual or bi-annual gutter cleaning. Similar to going to the dentist, annual checkups will ensure that problems are fixed quickly and effectively while they are still small. Wright Brothers Roofing will also ensure that roofing costs are kept to a minimum. While some may claim that annual roofing maintenance programs will cost more in the short term, we can assure you that roofing costs will be 10 times more if negligence leads to roof failure or complete roof collapse due to a small problem that quickly spread across the roof. In effect, a complete roof rehaul is something you want to avoid at all costs due to the time, money, and inconvenience problems it causes.',
          'Fortunately, Wright Brothers Roofing has several roofing maintenance program options at your disposal. For instance, we provide a 24/7 emergency roofing maintenance plan for complete peace of mind. We can also provide a fixed-annual, or bi-annual roofing maintenance plan as your needs require. In addition, Wright Brothers Roofing ensures that our roofing maintenance programs are always value conscious, reliable, thorough, effective, and customer driven. In fact, we believe that customer delight breeds customer loyalty and we always place our customers first. Please do not hesitate to contact Wright Brothers Roofing for your Marble Falls roofing maintenance program needs.',
        ],
      },
    ],
    relatedSlugs: ['commercial-roofing', 'flat-roof', 'modified-bitumen-roofing', 'contact-us'],
  },
  {
    slug: 'epdm-roofing',
    path: '/epdm-roofing',
    legacyHash: '#!epdm-roofing',
    navTitle: 'EPDM Roofing',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls EPDM Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Austin EPDM Roofing',
    h1: 'EPDM Roofing',
    heroSubtitle: 'Synthetic rubber one-ply roofing system engineered for low-slope commercial and industrial buildings.',
    heroImage: '/assets/background/bg03.jpg',
    heroImageAlt: 'Austin EPDM Roofing',
    summary:
      'Durable vulcanized and non-vulcanized EPDM single-ply rubber membranes with a 20-year typical lifespan.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing is the uncontested Austin roofing leader in ethylene propylene diene monomer (EPDM) roofing systems. We strongly believe that EPDM roofing systems offer several benefits over its Austin roofing counterparts.',
          'For instance, Wright Brothers Roofing believes that EPDM roofing is ideal for low slope roofing, whether it be a new roof or a re-roofing application. Moreover, we are impressed by the versatility, durability, design, and ease of use of EPDM roofing materials. In addition, we use a synthetic rubber compound for our EPDM roofing systems due to its demonstrated resistance against climatic heat, cold, and wind conditions.',
          'Furthermore, EPDM is a one-ply roofing system that is currently the most popular roofing system for low slope roofing in the commercial and industrial Lago Vista, Austin and Marble Falls communities. Moreover, studies have shown that the typical lifespan of EPDM based roofing applications is 20 years. In addition, EPDM has been used for over half a century for industrial and commercial Austin roofing needs and is an established and respected roofing system. In fact, we would recommend the EPDM roofing system if your establishment suffers from rafter leakage, failing joints, or weathering issues.',
          'In addition, Wright Brothers Roofing would recommend EPDM roofing systems due to their inexpensiveness, ease of application, and repair. We also value the cleanliness and lack of irritants that are packaged with an EPDM system. In effect, you will never have to worry about toxic fumes affecting the value of your commercial or industrial establishment.',
          'Moreover, at Wright Brothers Roofing EPDM is available in both a cured (vulcanized) and non-cured (non-vulcanized) form, as well as reinforced and unreinforced variants. We generally use the vulcanized form, while we tend to use the non-vulcanized form of EPDM for flashing purposes. In addition, we can mechanically attach EPDM to your roof via a propriety substrate. Or, Wright Brothers Roofing can use a completely adhered EPDM- which utilizes an aqueous solvent adhesive-to merge the rubber compound with the substrate. The choice is yours.',
          'Thus, Wright Brothers Roofing highly recommends EPDM roofing systems due to their reliability, durability, flexibility, low-cost, ease of repair and application, non-emission, and resistance against elemental hazards.',
        ],
      },
    ],
    relatedSlugs: ['white-membrane-roofing', 'flat-roof', 'commercial-roofing', 'modified-bitumen-roofing'],
  },
  {
    slug: 'flat-roof',
    path: '/flat-roof',
    legacyHash: '#!flat-roof',
    navTitle: 'Flat Roofs',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls Flat Roofs | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Marble Falls Flat Roofs',
    h1: 'Flat Roofs',
    heroSubtitle: 'Perpetual membrane flat roofing systems engineered with top-grade adhesives to resist wind and water.',
    heroImage: '/assets/background/bg03.jpg',
    heroImageAlt: 'Marble Falls Flat Roofs',
    summary:
      'Modified bitumen, PVC, TPO, and turbo seal flat roofing solutions ideal for commercial roofs and solar readiness.',
    sections: [
      {
        paragraphs: [
          'Flat roofing has become more common in contemporary society. Flat roofs are quite common in countries like Mexico, which have a relatively dry climate. However, flat roofs are becoming more popular for other reasons. For instance, some of our clients prefer flat roofs so that they can lay on them and gaze at the stars, or get a nice view of their neighbourhood from above. Others prefer a flat roofing surface because they allow water to run off freely from an incline. Regardless of your reason, Wright Brothers Roofing will always accommodate your Marble Falls roofing preferences without delay and at a fair price.',
          'Interestingly, Wright Brothers Roofing used gravel for flat roofing surface material in the past but has since stopped using gravel because it is susceptible to ice dams. Ice dams can cause a flat roof to sag over time-defeating the purpose of a "flat" roof as an aesthetic choice for your Marble Falls roofing needs. We currently use different roofing materials to engineer our flat roofs, including modified bitumen, polyvinyl chloride, thermoplastic polyolefin, and turbo seal.',
          'Furthermore, we have shifted to perpetual membrane sheeting for our flat roofs. Wright Brothers Roofing has found that perpetual membranes are more resistant to accumulated static water during the rainier seasons. In addition, we use top-grade adhesives to bond together multiple sheets in order to offset the penetration of wind and water with all of our flat roofing structures.',
          'However, flat roofs are still more susceptible to wear and tear, especially if renovations (i.e., upgrading HVAC apparatuses) are implemented. Hence, Wright Brothers Roofing does not recommend the use of a flat roof as a living area without an additional roofing support system set in place: such as topsoil, stones, or a wooden deck to protect the membrane of the flat roof.',
          'Fortunately, flat roofs also have several distinct advantages. For instance, flat roofing is the most cost-efficient Marble Falls roofing solution because the entire roofing area can be used for recreational purposes. Wright Brothers Roofing would also recommend a flat roof if you plan on installing solar panels in the future due to logistical convenience.',
        ],
      },
    ],
    relatedSlugs: ['epdm-roofing', 'white-membrane-roofing', 'modified-bitumen-roofing', 'commercial-roofing'],
  },
  {
    slug: 'green-roofs',
    path: '/green-roofs',
    legacyHash: '#!green-roofs',
    navTitle: 'Green Roofs',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls Green Roofs | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Austin Green Roofs',
    h1: 'Green Roofs',
    heroSubtitle: 'Root-repellent, waterproof vegetated roofing systems providing natural insulation and rainwater absorption.',
    heroImage: '/assets/background/bg02.jpg',
    heroImageAlt: 'Austin Green Roofs',
    summary:
      'Environmentally sound roofing systems featuring drainage apparatus, filtration cloth, root barriers, and foliage.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing is a pioneer when it comes to environmentally sound Austin roofing solutions. For our environmentally conscious Austin roofing clients, we generally implement green roofing systems. To do so, Wright Brothers Roofing will superimpose a green roof over an existing roof because a green roofing system is essentially an extension of an existing roof. Moreover, we will ensure that the green roof is both root repellent and waterproof. We will also install an ample drainage apparatus, in addition to filtration cloth, and a large variety of foliage to infuse your roof with an organic roofing aesthetic.',
          'Regardless of your choice we recommend green roofing systems for many reasons. For instance, Wright Brothers Roofing values the insulation that green roofing systems provide. Moreover, we are aware that green roofs can serve as natural habitats for animals. We also value the remarkable ability of green roofs to absorb rainwater to nourish its vegetation, as well as the ability of green roofing systems to lower air temperature, thereby reducing the "heat island effect" that is common in industrial and commercial metropolitan areas. Furthermore, Wright Brothers Roofing values the pollution reducing effects that green roofing systems provide by lowering CO2 emissions.',
          "Unfortunately, despite all of the benefits that green roofing systems provide many are unaware or hesitant to adopt green roofing systems into their industrial or commercial establishments. Wright Brothers Roofing feels this is more apparent in North America. This is in stark contrast to many European countries, where we've seen a substantial growth in the adoption of green roofing systems. This is due primarily to support from both legislative and municipal levels of government. Moreover, countries such as Germany and France have understood the benefits as well as the financial incentives that green roofing systems can generate leading to millions of dollars of revenue being pumped into the financial sector.",
        ],
      },
    ],
    relatedSlugs: ['flat-roof', 'white-membrane-roofing', 'commercial-roofing', 'contact-us'],
  },
  {
    slug: 'modified-bitumen-roofing',
    path: '/modified-bitumen-roofing',
    legacyHash: '#!modified-bitumen-roofing',
    navTitle: 'Modified Bitumen Roofing',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls Modified Bitumen Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Marble Falls Modified Bitumen Roofing',
    h1: 'Modified Bitumen Roofing',
    heroSubtitle: 'Customizable 5-component APP and SBS modified bitumen membranes built for fire and thermal shock resistance.',
    heroImage: '/assets/services/roof-repair.jpg',
    heroImageAlt: 'Marble Falls Modified Bitumen Roofing',
    summary:
      'Polyester or fiberglass-matted MBR systems using heated or cold-applied adhesives with UV surface protection.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing is the Marble Falls roofing leader of modified bitumen roofing systems (MBRs). Modified bitumen is an evolutionary offshoot of asphalt roofing. That is, while we use asphalting roofing materials in our MBR applications, we amalgamate them with a series of solvents and modifiers to optimize them.',
          'Furthermore, Wright Brothers Roofing enjoys the customizability of MBRs. We use 5 different components that can be combined in several ways to form MBRs. For instance, Wright Brothers Roofing can use initial insulation to form a strong foundation or substrate for the roof. We can then place a lower ply sheet under a bitumen based ply that is modified. In addition, we can use a modified bitumen membrane that consists of either polyester or fibreglass matting for our Marble Falls roofing applications.',
          "Once these steps are complete, Wright Brothers Roofing can hold together the layers/components using either a heated or unheated asphaltic adhesive. That is, we can connect the segments using thermal catalysts to merge the asphalt in order to provide a protective seal. Or, we can use a subzero cooling process to apply the asphalt. Regardless of the application process, Wright Brothers Roofing would then protect the layers with a weathered surface finish to provide UV protection and topmost flashings to provide waterproof protection around the roof's surroundings.",
          'The most common roofing bitumen variants that we currently use are roofing attactic polypropylene (APP) and styrene butadiene styrene (SBS). APP is less expensive but also has lower impact resistance, while SBS has superior impact resistance but is more costly. In addition, SBS modifiers give asphalt a "rubber-like" texture while APP modifiers cause roofing asphalt to exude a plasticized aesthetic. Hence, MBRs provide a wide range of combinations to create the ideal roof for your commercial or industrial Marble Falls roofing needs.',
          'MBRs provide several benefits. For instance, MBR components are resistant against fire, splitting, and thermal shock. Moreover, we use a roofing bond that is foolproof and time-efficient. Furthermore, we believe that the various combinations at our disposal offer possibilities for optimal durability, style, and elemental resistance. Thus, MBR systems offer several benefits at a cost-effective rate.',
        ],
      },
    ],
    relatedSlugs: ['tar-gravel-roofing', 'flat-roof', 'commercial-roofing', 'commercial-roof-maintenance-programs'],
  },
  {
    slug: 'shingle-roofing',
    path: '/shingle-roofing',
    legacyHash: '#!shingle-roofing',
    navTitle: 'Shingle Roofing',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls Shingle Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Lago Vista Shingle Roofing',
    h1: 'Shingle Roofing',
    heroSubtitle: 'Fiberglass asphalt shingles, slate, and wood shake varieties installed with durable ridge protection.',
    heroImage: '/assets/background/bg01.jpg',
    heroImageAlt: 'Lago Vista Shingle Roofing',
    summary:
      'Lightweight, fire-resistant fiberglass asphalt shingles, century-grade slate, and high-grade shake options.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing also provides shingle roofing materials and assembly for our Lago Vista roofing clients. Roofing shingles-when administered correctly-overlap one other as individual pieces. In the past, Wright Brothers Roofing used archaic materials such as copper as an underlay for the ridge of roofs but we have since upgraded to a plastic underlay for our Lago Vista roofing shingles. In fact, Wright Brothers Roofing employs a variety of roofing materials when applying roofing shingles today; including shake, fibreglass asphalt shingles, and slate. However, we generally do not recommend the use of wood based Lago Vista roofing shingles because they are more susceptible to catching on fire.',
          'Instead, Wright Brothers Roofing recommends the use of fibreglass asphalt shingles over most other roofing shingle materials due to their lightweight build, fire resistance, and impressive durability and longevity. Moreover, a study has found that fibreglass asphalt shingles last an average of 25 years longer than most Lago Vista roofing shingle variants. Thus, we would recommend fibreglass asphalt shingles as your first choice for your Lago Vista roofing needs.',
          'In addition, Wright Brothers Roofing also uses slate as a shingle material. Slate essentially consists of finely grained sediments of different earthbound materials, including pumice and clay. We would recommend slate if your number one priority is longevity because Slate shingles can last well over a century in ideal conditions. However, we would not recommend slate shingles if price is a major factor because they can cost over 3 times as much as other fibreglass asphalt shingles.',
          'Another fairly popular shingle variant is shake. Shake-also known as wood based shingles - are made from logs. They are commonly used on the exteriors and roofs of homes around the world. For added protection, Wright Brothers Roofing recommends higher grade shakes for your Lago Vista roofing needs to provide added protection against the elements. While we are aware of the rustic ambiance that wood shingles can provide, they also come with a higher upkeep cost.',
          'Hence, Wright Brothers Roofing provides several different shingle roofing varieties for your Lago Vista roofing needs. Each shingle variety has its unique pros and cons and we will provide a free consultation to select the ideal shingle solution for your unique Lago Vista roofing needs.',
        ],
      },
    ],
    relatedSlugs: ['residential-roofing', 'residential-roofing-repair', 'tile-roofing', 'residential-metal-roof'],
  },
  {
    slug: 'tar-gravel-roofing',
    path: '/tar-gravel-roofing',
    legacyHash: '#!tar-gravel-roofing',
    navTitle: 'Tar and Gravel Roofing',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls Tar and Gravel Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Lago Vista Tar and Gravel Roofing',
    h1: 'Tar and Gravel Roofing',
    heroSubtitle: 'Multi-layered Built-Up Roofing Systems (BUR) engineered for low-slope commercial and industrial complexes.',
    heroImage: '/assets/background/bg03.jpg',
    heroImageAlt: 'Lago Vista Tar and Gravel Roofing',
    summary:
      'Proven BUR tar paper, asphalt, and UV-protective gravel assemblies with low-fume modern application.',
    sections: [
      {
        paragraphs: [
          "Wright Brothers Roofing are specialists in built-up roofing systems (BUR) using tar and gravel. We use modified heated bitumen membranes to achieve the desired result. We also occasionally use an unheated polymer based membrane system depending on the Lago Vista roofing project. Moreover, while Wright Brothers Roofing has devoted an ample amount of roofing resources to R&D to improve our BUR roofing systems we currently recommend asphalt as our #1 roofing adhesive because its waterproof bonding ability is currently unrivalled on the Lago Vista roofing market.",
          'Furthermore, Wright Brothers Roofing is a firm believer in the BUR roofing system due to its proven track record of over a century. We also believe that the multiple layered and elemental protection that the BUR roofing system provides; as well as its relative ease of repair; makes BUR an exceptional choice for your Lago Vista roofing needs. In addition, we recommend BUR due to newfound advances in BUR systems that allow us to eliminate 90% of the fumes emitted by asphalt; by doing so we can reduce the need for overtime and be less of an inconvenience for our commercial and industrial clients.',
          'Nevertheless, some of our commercial and industrial Lago Vista roofing clients have had concerns about the cost of BUR systems over alternative roofing systems. While BUR systems may cost more during the start-up phase, we believe that our industrial and commercial roofing partners will receive a substantial return on their investment in the foreseeable future due to the impressive longevity that only BUR roofing systems can provide.',
          'In addition, Wright Brothers Roofing believes that low slope based complexes would be better suited to the application of tar and gravel based materials. Essentially we superimpose layers of tar paper and asphalt that are set in place via molten asphalt. We then laminate the layers and conclude by applying gravel over the layers in order to solidify the structure and offer protection against harmful ultraviolent rays. Moreover, longitudinal studies have shown that the typical lifespan for a tar and gravel BUR system is 15 years, although extraneous conditions can increase or decrease the lifespan substantially.',
        ],
      },
    ],
    relatedSlugs: ['modified-bitumen-roofing', 'commercial-roofing', 'flat-roof', 'epdm-roofing'],
  },
  {
    slug: 'tile-roofing',
    path: '/tile-roofing',
    legacyHash: '#!tile-roofing',
    navTitle: 'Tile Roofing',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls Tile Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Austin Tile Roofing',
    h1: 'Tile Roofing',
    heroSubtitle: 'Clay and concrete tile roofing in colonial, avant-garde, contemporary, and Mediterranean architectural styles.',
    heroImage: '/assets/background/bg02.jpg',
    heroImageAlt: 'Austin Tile Roofing',
    summary:
      'Lightweight, energy-efficient, low-maintenance clay and concrete tile roofs built to withstand wind and hail.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing is renowned for its tile roofing techniques in the Austin roofing community. We recommend tile roofing because there are several architectural choices to choose from. Some of the Austin roofing architectural styles that Wright Brothers Roofing provide include colonial, avant-garde, contemporary and Mediterranean.',
          'Thus, our roofers enjoy working with tiles due to the vast array of styles, as well as their diverse colour palette. In addition to their stylish and multicoloured variety, tiles also come in all shapes and sizes. Our tiles can be designed to be flat, round, or protrude or retract to give a concave or convex effect. Hence, Wright Brothers Roofing appreciates the diversity that only tile roofing can provide.',
          'Moreover, we recommend tile roofing materials for their light weight structure. Our roofers also appreciate their durability, in addition to the fact that roof tiles are energy efficient and involve very little maintenance for decades on end.',
          'In addition, our tiles are also resistant against the elements. Wright Brothers Roofing roofing tiles are resistant against wind, hail, and snow. One of the reasons why tiles are so revered at Wright Brothers Roofing is due to the proven track record of tiles in the Lago Vista, Austin and Marble Falls area. In fact, tiles have proven their resistance against the elements in the Lago Vista, Austin and Marble Falls area for nearly a century.',
          "If you do decide to choose tiling as your Austin roofing choice, Wright Brothers Roofing strongly recommends the use of concrete or clay tiles for several reasons. For one, we are well aware of the impressive longevity that clay and concrete tiles provide. Studies conducted in the Austin roofing community have revealed that clay and concrete tiles can last up to a century under optimal conditions. If those results weren't impressive enough, tiles have been shown to be very cost-effective.",
          'Hence, there are several advantages to using tiles as your Austin roofing solution, including their remarkable durability, diversity, and cost-effectiveness.',
        ],
      },
    ],
    relatedSlugs: ['residential-roofing', 'shingle-roofing', 'residential-metal-roof', 'contact-us'],
  },
  {
    slug: 'white-membrane-roofing',
    path: '/white-membrane-roofing',
    legacyHash: '#!white-membrane-roofing',
    navTitle: 'White Membrane Roofing',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls White Membrane Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Marble Falls White Membrane Roofing',
    h1: 'White Membrane Roofing',
    heroSubtitle: 'High solar reflectivity single-ply thermoplastic white membranes designed to reduce cooling costs.',
    heroImage: '/assets/background/bg04.jpg',
    heroImageAlt: 'Marble Falls White Membrane Roofing',
    summary:
      'UV-reflective white membrane roofing for low-slope and flat commercial or industrial buildings.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing provides several Marble Falls roofing options to meet your commercial or industrial roofing needs. For instance, we provide white membrane roofing (WMR) services to any Marble Falls roofing client who requests it. In fact, we can apply WMR systems to any low sloped, flat, industrial, or commercial roofing application. Moreover, Wright Brothers Roofing applies WMR roofing materials as a single-ply roofing fixture. Interestingly, due to the high solar reflectivity that WMR systems provide, we believe that they can generate a large amount of savings in the long term. In effect, the WMR system that Wright Brothers Roofing uses involves proprietary elevated heat emitting technology that discharges large amounts of absorbed solar energy.',
          "Furthermore, we take great pride in the fact that the thermoplastic white composites that we use to implement our WMR systems can reflect up to 90% of the sun's UV rays and release up to 80% of solar radiation that is absorbed by your commercial or industrial compound. This is in stark contrast to an asphalt based roof that can only reflect a maximum of 20% of solar radiation. Unfortunately, this leads to over 80% of the remaining heat being trapped within the buildings bearings, which leads to increased perspiration and discomfort. As a result, commercial and industrial roofing owners are forced to increase their air conditioning meters...and their bills.",
          "In addition to being cost-effective WMR systems are durable and easy to install on any Marble Falls roofing surface. We also enjoy using WMR systems due to their wind resistance and the fact that they are virtually leak-proof and require minimal upkeep. Moreover, WMR systems possess inherent cooling abilities-which lower heat and greenhouse emissions. Furthermore, Wright Brothers Roofing believes that the high solar reflectivity that WMR systems provide can protect the roof's membrane from thermal damage (i.e., chipping) thereby increasing the life span of your commercial or industrial roof.",
          'We strongly recommend the use of WMR systems due to their solar reflectivity, impressive thermal emissions, environmental friendliness, energy efficiency, and cost effectiveness.',
        ],
      },
    ],
    relatedSlugs: ['epdm-roofing', 'flat-roof', 'commercial-roofing', 'commercial-roof-maintenance-programs'],
  },
  {
    slug: 'residential-metal-roof',
    path: '/residential-metal-roof',
    legacyHash: '#!residential-metal-roof',
    navTitle: 'Residential Metal Roofs',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls Residential Metal Roofs | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Austin Residential Metal Roofs',
    h1: 'Residential Metal Roofs',
    heroSubtitle: 'Corrugated galvanized steel and aluminum alloy residential metal roofs built for strength and longevity.',
    heroImage: '/assets/background/bg04.jpg',
    heroImageAlt: 'Austin Residential Metal Roofs',
    summary:
      'Lightweight, energy-efficient, fire- and hail-resistant residential metal roofs installed by certified specialists.',
    sections: [
      {
        paragraphs: [
          'As a Austin metal roofing specialist Wright Brothers Roofing is your best choice if you are going to opt for a metal roof. Our experience installing metal roofing on Austin homes allows us the ability to install a metal roof of any shape or size. At Wright Brothers Roofing we always place our Austin roofing customers first.',
          'The sheeting for metal roofing generally consists of galvanized steel in a corrugated form. Wright Brothers Roofing believes that there are many advantages to using metal roofing for your needs.',
          'For instance, metal roofing is quite lightweight. This makes metal roofing an ideal roofing material if you live in area that is prone to natural disasters or in a colder climate with heavy snow and ice coverage. Another advantage of metal roofing is that metal roofing is very durable and the average lifespan for metal roofing is about 25 years, which is double that of the typical asphalt material used in the Austin roofing industry. Wright Brothers Roofing can also provide you with added durability via aluminium alloy insulation. Wright Brothers Roofing has scientific evidence that this added insulation can increase the lifespan of a roof by up to 50%.',
          'Wright Brothers Roofing also recommends metal roofing because of its optimal weight to strength ratio and impressive flexibility. Metal roofing is also a great choice due to its resistance against wind, fire, and hailstorms. Interestingly, most metal roofing materials such as copper and aluminium consist of 95% biodegradable alloys which make it a great option if you are concerned about the environmental impact of your roof.',
          'Metal roofing is energy and labour efficient, and has minimal upkeep requirements. However, installation of metal roofing is not foolproof. The inefficient use of compounds and their subsequent mixing can exacerbate erosion thereby shortening the lifespan of your Austin roof. That is why installation by a certified professional installer such as Wright Brothers Roofing is incredibly important.',
        ],
      },
    ],
    relatedSlugs: [
      'commercial-industrial-metal-roofing',
      'residential-roofing',
      'showcase',
      'contact-us',
    ],
  },
  {
    slug: 'commercial-industrial-metal-roofing',
    path: '/commercial-industrial-metal-roofing',
    legacyHash: '#!commercial-industrial-metal-roofing',
    navTitle: 'Commercial Industrial Metal Roofing',
    category: 'roof-type',
    seoTitle: 'Lago Vista, Austin and Marble Falls Commercial and Industrial Metal Roofing | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Lago Vista Commercial and Industrial Metal Roofing',
    h1: 'Commercial / Industrial Metal Roofing',
    heroSubtitle: 'Portable, high strength-to-weight metal roofing panels and copper-zinc alloys for commercial structures.',
    heroImage: '/assets/background/bg05.jpg',
    heroImageAlt: 'Lago Vista Commercial and Industrial Metal Roofing',
    summary:
      'Galvanized steel, copper, and aluminum industrial metal panels engineered for spacious commercial buildings.',
    sections: [
      {
        paragraphs: [
          'Wright Brothers Roofing is a specialist in metal roofing systems. Generally speaking, we use tiles or pieces of metal to create our metal roofing systems. In addition, we use a form of galvanized steel-that is corrugated-to form our metal sheeting apparatuses.',
          'Metal roofing systems have several distinct advantages over other Lago Vista roofing materials and systems. For instance, due to the lightweight of metal materials our roofers can easily assemble or dissemble metal roofing materials, making for impressive portability. In addition, our metal utility and agricultural metal panels tend to last approximately 25 years. Thus, we believe that metal roofing systems are portable, lightweight, and durable.',
          'Today, the roofing industry has developed proprietary metal amalgams, consisting of copper and zinc hybrids to further enhance the durability and strength only metal roofing systems can provide-while reducing costs substantially. Moreover, we strongly recommend metal roofing systems if your commercial or industrial establishment is spacious-due to the impressive strength to weight ratio that metal roofing systems can provide.',
          'In addition to all of the benefits that we have mentioned, metal roofing systems are also resistant to elemental forces such as hail, fire, wind, and snow. In fact, Wright Brothers Roofing would recommend metal roofing systems as your first choice if your industrial or commercial complex is situated in a northern or mountainous region due to their snow shedding abilities.',
          'As for the environmentally conscious, we would recommend metal roofing systems due to their biodegradability. In fact, Wright Brothers Roofing uses copper and aluminium materials that are made of 90% recyclable material. Thus, our metal roofing systems are highly flexible, energy efficient, and require minimal maintenance.',
          "However, metal roofs are not without their disadvantages. Due to the fact that metal expands via heat, you must take into account the disruptive noises that may develop over time. Metal roofing materials also tend to be more expensive than other Lago Vista roofing materials. Overall, however, Wright Brothers Roofing believes that metal roofing systems' pros outweigh their cons.",
        ],
      },
    ],
    relatedSlugs: ['commercial-roofing', 'residential-metal-roof', 'showcase', 'contact-us'],
  },
  {
    slug: 'gutters',
    path: '/gutters',
    legacyHash: '#!gutters',
    navTitle: 'Gutters',
    category: 'roofing',
    seoTitle: 'Lago Vista, Austin and Marble Falls Gutters | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Lago Vista Gutters',
    h1: 'Gutters & Gutter Maintenance',
    heroSubtitle: 'Protect your foundation with gutter installation, seam inspection, repair, and debris-blocking gutter protectors.',
    heroImage: '/assets/background/bg04.jpg',
    heroImageAlt: 'Marble Falls gutters',
    summary:
      'Gutter installation, maintenance, repair, inspections, and leaf/debris gutter guards for homes and small businesses.',
    sideImages: [{ src: '/assets/services/gutters.jpg', alt: 'Marble Falls gutters' }],
    sections: [
      {
        paragraphs: [
          'You may not realize it but gutters are a very important part of any home or small business. They do far more than prevent sheets of water from drenching you when you enter or exit a structure. What gutters actually do is protect the foundation of your Marble Falls investment from being ruined.',
          'Gutters collect and move water away from the foundation of a building. Otherwise, every time it rained the foundation would be attacked by water which slowly erodes the concrete base, creating cracks, fissures and water damage. Even a small crack in the foundation of a structure is a real concern. The foundation holds up every part of your Marble Falls home so a weak point, however small, can quickly grow as there is so much pressure pushing down on it.',
        ],
      },
      {
        heading: 'Gutter Maintenance & Repair',
        paragraphs: [
          'Wright Brothers Roofing is here to make sure that your gutters are working perfectly so that you don\'t get a massive repair bill down the line. Our seasoned team of gutter specialists know how to make sure that your home or small business is protected. We can install the perfect gutters to shield your investment and at the same time seamlessly integrate it with the look of your property.',
          "The seasoned team at Wright Brothers Roofing also performs regular maintenance and repairs so you can rest easy when the rain falls. However, you may be wondering 'when do I know when my gutters need repairs?'. Well, besides the obvious sight of a gutter barely hanging onto the edge of your Marble Falls roof there are a number of different things to look for. First, the next time it rains look at the seams and corners of your gutters to see if any water is leaking from them. The seams are often the first part to show signs of decay as, when filled with water, they hold the stress of keeping the gutter sections together. Second, look to see that there is no space between the edge of the roof and the gutters. Any space which allows water to pour through means that the gutters are not doing what they are made for which will lead to property damage.",
        ],
      },
      {
        heading: 'Gutter Inspection',
        paragraphs: [
          "Of course, you don't necessarily have to wait till it rains. Simply give Wright Brothers Roofing a call and we will be more than happy to perform a full inspection. If you find that water is flowing over the sides of the gutters when it rains then we can fix that for you too! Most of the time it is due to a blockage somewhere down the line which stops the water from draining efficiently. Wright Brothers Roofing can install gutter protectors which stop debris like leaves and dirt from entering so you will never have to have your Marble Falls gutters cleaned again!",
          'For more information on the services Wright Brothers Roofing provides the home and small business owners of Marble Falls please contact us via phone or email with any questions you may have.',
        ],
      },
    ],
    relatedSlugs: ['residential-roofing-repair', 'siding', 'residential-roofing', 'contact-us'],
  },
  {
    slug: 'siding',
    path: '/siding',
    legacyHash: '#!siding',
    navTitle: 'Siding',
    category: 'roofing',
    seoTitle: 'Lago Vista, Austin and Marble Falls Siding | Wright Brothers Roofing',
    seoDescription: 'Call Wright Brothers Roofing at 512.267.3308. Austin Siding',
    h1: 'Siding',
    heroSubtitle: 'Wood, vinyl, imitation brick, insulated, metal, masonry, and composite exterior siding solutions.',
    heroImage: '/assets/background/bg05.jpg',
    heroImageAlt: 'Austin Siding',
    summary:
      'Complete residential and commercial siding options installed with proven, guaranteed materials and free estimates.',
    sections: [
      {
        paragraphs: [
          "Wright Brothers Roofing has long been a recognized supplier in the exterior home improvement market in Austin. Whether you require a simple roof repair, a maintenance checkup, or a complete system replacement, we can provide expert and professional service. At Wright Brothers Roofing, we understand that upgrading or restoring the siding of your home is not only a practical way to safeguard your residence, but also a significant financial investment as well. That's why we work with you to protect both your home and pocketbook. Our experienced and skilled technical team uses only proven, guaranteed products and materials with comprehensive warranties. No job is too big or too small for us. Call today for your free estimate.",
        ],
      },
      {
        heading: 'Wood Siding',
        paragraphs: [
          "Since the grain of every wood panel is inherently unique, the natural beauty of wood siding creates a distinctive style for any home. At Wright Brothers Roofing, we offer you a wide range of styles and colors to complement your home's existing architectural design. We employ skilled experts who thoroughly apply only the finest of wood pre-finishing and use finishing stains that resist even the harshest of Austin weather. The final result evokes a mood of tradition and warmth that will likely increase the value of your home. Let Wright Brothers Roofing and its accomplished staff create a splendid wood siding exterior for your house which is guaranteed to endure for many years.",
        ],
      },
      {
        heading: 'Vinyl or Plastic Siding',
        paragraphs: [
          "If you are a combination of value and superior performance, Wright Brothers Roofing is a market leader with the solution for your home. We use only the finest products manufactured from premium raw materials. These materials undergo the most contemporary coating technology processes to produce durable vinyl siding that is resistant to fading and the harsh climates of Austin. Vinyl siding is the wise choice for value and economy when considering a new look for your home exterior. Available in a variety of styles and colors, Wright Brothers Roofing's trained and knowledgeable staff can promptly and expertly install vinyl siding to your home that is guaranteed to last.",
        ],
      },
      {
        heading: 'Imitation Brick or Stone - Asphalt Siding',
        paragraphs: [
          'Add Wright Brothers Roofing beautiful appearance of a brick finish to your home exterior - without the bulk and expense! Austin is skilled at creating the appearance of fine masonry at a fraction of the cost with our quality polymer- injected imitation brick siding. We use superior materials that resist warping and hold up to the most extreme temperature variations in Austin. What\'s more, our knowledgeable staff can assist you in choosing from the many styles and colors we offer. Easily installed imitation brick siding reduces labor costs while increasing property value. For great value without compromised aesthetics, the imitation brick siding provided by Wright Brothers Roofing is an ideal choice for your home.',
        ],
      },
      {
        heading: 'Insulation Siding',
        paragraphs: [
          "The benefits of insulated siding provided by Wright Brothers Roofing are twofold: thermal protection that reduces noise. These benefits are then coupled with an elegant exterior that gives the appearance of natural wood. Insulated siding is comparable to vinyl siding in that it fortifies your home with contoured foam protection, filling the gap between the inner and exterior walls and safeguarding against impact and the harshest of elements. Wright Brothers Roofing's expert staff can install its top quality insulated siding to keep you warm during Austin winters, and cooler during the summer months. This results in significant savings on your energy bills. The many benefits to insulated siding can provide the utmost in protection for your home.",
        ],
      },
      {
        heading: 'Metal Siding',
        paragraphs: [
          'Wright Brothers Roofing installs metal roofing and siding in the Austin area, offering a wide range of products and accessories. We use materials produced from state-of-the-art computerized technology that guarantees a superior final product. We use only top – quality galvanized steel, aluminum, and copper which manufactured for durability and finished according to a high industry standard. Often the optimum choice for agricultural, commercial, and industrial buildings, metal siding is lightweight yet strong, and it is unyielding to inclement weather and impact. We offer a vast selection of standard and contemporary metal siding and roofing profiles. The knowledgeable staff at Wright Brothers Roofing are ready to assist you in choosing one of the most trusted options for exterior siding.',
        ],
      },
      {
        heading: 'Masonry Siding',
        paragraphs: [
          "Nothing surpasses the strength and timeless traditional feel of authentic masonry siding. Choose Wright Brothers Roofing in Austin when you want the finest in exterior home restoration without any compromise on quality. Technology for masonry siding has evolved since the simple 'brick and mortar' methods of the past. It is now an advanced stonework technology that retains its inherent durability and traditional elegance. Wright Brothers Roofing uses carefully developed materials from clay based stone and brick to create splendid dream homes for our clients. With actual lifespans that last for generations, brick and masonry siding exemplifies the highest level of beauty and quality in home renovation.",
        ],
      },
      {
        heading: 'Composite Siding',
        paragraphs: [
          'Cement, sand, and wood fibers constitute the make-up for composite siding that is fire and UV ray resistant. Standard deterioration is greatly curtailed when using Wright Brothers Roofing composite siding. Because of its fundamental structure of pressed concrete, composite siding is readily available in a myriad of designs to please any taste. Improved manufacturing methods, combined with the latest in finishing processes, make Wright Brothers Roofing composite siding one of the best home renovation you can purchase in the Austin area. Heavy and durable, composite siding reduces energy costs, making it a wise choice for modernizing and protecting the exterior of your home.',
        ],
      },
    ],
    relatedSlugs: ['gutters', 'residential-roofing', 'residential-metal-roof', 'contact-us'],
  },
];

export const PAGE_BY_SLUG: Record<string, PageDefinition> = Object.fromEntries(
  CONTENT_PAGES.map((page) => [page.slug, page])
);
