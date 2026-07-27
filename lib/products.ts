import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'royal-velvet-wedding-chest',
    name: 'Royal Velvet Wedding Chest & Sweet Trunk',
    category: 'wedding',
    pricePerUnit: 4.80,
    moq: 100,
    rating: 4.9,
    reviewCount: 128,
    tag: 'Bestseller',
    image: '/images/wedding_box_luxury.png',
    description: 'Ultra-luxurious handcrafted velvet box featuring intricate gold foil filigree embossing, satin ribbon closure, and padded champagne satin interior.',
    features: [
      'Dual-layer hinged chest design',
      '24K Metallic Gold Foil Stamping',
      'High-density 1200 GSM rigid board',
      'Removable velvet sweet tray & card slot'
    ],
    dimensions: '10" x 10" x 3.5"',
    materials: ['Italian Plush Velvet', '1200 GSM Kappa Board', 'Satin Lining'],
    finishOptions: ['Champagne Gold Foil', 'Rose Gold Foil', 'Silver Metallic', 'Blind Debossing'],
    insertTypes: ['Padded Velvet Mithai Grid', 'Acrylic Dry Fruit Slots', 'Custom Card Pocket']
  },
  {
    id: 'golden-mandala-mithai-box',
    name: 'Artisan Mandala Mithai & Dry Fruit Box',
    category: 'sweets',
    pricePerUnit: 3.90,
    moq: 150,
    rating: 5.0,
    reviewCount: 94,
    tag: 'Festive Favorite',
    image: '/images/sweets_box_mithai.png',
    description: 'Traditional yet modern 9-compartment Mithai box with intricate golden peacock mandala laser engraving, clear food-grade partitions, and magnetic lock.',
    features: [
      'Food-grade certified greaseproof lining',
      '9 or 16 customizable compartments',
      'Precision laser-cut ornate lid',
      'Aroma-seal foil wrapper compatible'
    ],
    dimensions: '9.5" x 9.5" x 2.2"',
    materials: ['Textured Handcrafted Paper', 'Food-Safe PET Divider', 'Gold Foil Accent Board'],
    finishOptions: ['Heritage Gold Foil', 'Bronze Foil', 'Matte Textured Velvet Board'],
    insertTypes: ['9-Grid Mithai Tray', '16-Grid Kaju Katli Tray', '4-Cavity Jar Holder']
  },
  {
    id: 'emerald-magnetic-rigid-box',
    name: 'Emerald & Gold Magnetic Closure Box',
    category: 'rigid',
    pricePerUnit: 5.20,
    moq: 100,
    rating: 4.8,
    reviewCount: 86,
    tag: 'Luxury Collection',
    image: '/images/wedding_box_luxury.png',
    description: 'Sleek deep emerald green rigid gift box with hidden magnetic flap closure, metallic debossed crest, and soft-touch matte lamination.',
    features: [
      'Hidden neodymium dual-magnetic lock',
      'Soft-touch anti-scratch matte finish',
      'Heavy-duty 1400 GSM structure',
      'Custom gold ribbon pull tab'
    ],
    dimensions: '12" x 9" x 4"',
    materials: ['Soft-Touch Matte Paper', '1400 GSM Rigid Board', 'Neodymium Magnet'],
    finishOptions: ['Gold Foil Crest', 'UV Spot Gloss', 'Embossed Pattern'],
    insertTypes: ['High-Density Foam Cutout', 'Velvet Cushion Tray', 'Cardboard Partition']
  },
  {
    id: 'artisanal-drawer-slide-box',
    name: 'Artisanal Slide-Out Drawer Box',
    category: 'sweets',
    pricePerUnit: 3.50,
    moq: 200,
    rating: 4.9,
    reviewCount: 62,
    tag: 'Modern Classic',
    image: '/images/sweets_box_mithai.png',
    description: 'Elegant pull-out drawer box designed for luxury chocolates, macarons, and artisanal sweets with custom gold ribbon pull handle.',
    features: [
      'Smooth sliding drawer mechanism',
      'Dual-color contrast sleeve',
      'Customized partition tray included',
      'Sturdy non-crush construction'
    ],
    dimensions: '11" x 4.5" x 2.5"',
    materials: ['Art Paper 350 GSM', '1000 GSM Inner Shell', 'Grosgrain Ribbon'],
    finishOptions: ['Soft-Touch Rose', 'Midnight Black Foil', 'Pure White & Gold'],
    insertTypes: ['12-Macaron Slot', 'Chocolate Grid', 'Single Large Hamper Cavity']
  },
  {
    id: 'royal-wedding-card-box',
    name: 'Imperial Wedding Card & Hamper Trunk',
    category: 'wedding',
    pricePerUnit: 8.50,
    moq: 50,
    rating: 4.95,
    reviewCount: 45,
    tag: 'Signature Trunk',
    image: '/images/wedding_box_luxury.png',
    description: 'Grand wedding invitation chest with dedicated card compartment, mithai box slot, fragrance bottle cavity, and brass clasp latch.',
    features: [
      'Antique metallic brass latch',
      'Multi-tiered hamper layout',
      'Custom family monogram debossing',
      'Includes matching wedding invitation folder'
    ],
    dimensions: '14" x 11" x 5.5"',
    materials: ['Faux Leatherette / Plush Brocade', '1500 GSM Board', 'Brass Hardware'],
    finishOptions: ['Antique Brass Monogram', 'Gold Leaf Foil', 'Silver Embroidery'],
    insertTypes: ['Card + Sweet + Jar Triple Tray', 'Velvet Jewelry Pad', 'Wine & Sweet Insert']
  },
  {
    id: 'festive-corporate-hamper-box',
    name: 'Executive Festive Gift & Sweet Hamper',
    category: 'corporate',
    pricePerUnit: 6.10,
    moq: 100,
    rating: 4.85,
    reviewCount: 110,
    tag: 'Corporate Pick',
    image: '/images/sweets_box_mithai.png',
    description: 'Premium corporate holiday gift box with brand logo engraving, dual-tier compartments for sweets, dry fruits, and custom gift items.',
    features: [
      'Subtle corporate branding integration',
      'Eco-friendly recyclable premium kraft/rigid paper',
      'Heavy load capacity (up to 3kg)',
      'Customized sleeve wrapper'
    ],
    dimensions: '13" x 10" x 4.5"',
    materials: ['FSC Certified Premium Board', 'Textured Linen Paper'],
    finishOptions: ['Corporate Logo Deboss', 'Metallic Gold UV', 'Silkscreen Print'],
    insertTypes: ['Dual Jar + Mithai Partition', 'Custom Tech/Gift Foam Insert']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Ananya & Rohan Sharma',
    role: 'Bride & Groom',
    companyOrEvent: 'Destination Wedding in Udaipur',
    comment: 'AuraPack made our wedding sweet boxes an absolute masterpiece! Every guest complimented the royal velvet texture and custom gold monogram. The quality exceeded our expectations.',
    rating: 5,
    date: 'June 2026',
    avatar: 'AS'
  },
  {
    id: 'r2',
    author: 'Vikramaditya Mehta',
    role: 'Owner',
    companyOrEvent: 'Royal Mithai Sweets & Bakery',
    comment: 'We ordered 5,000 custom 9-grid mithai boxes for Diwali season. The aroma-seal partition design kept our sweets fresh, and the foil stamping was impeccably sharp. Highly recommended!',
    rating: 5,
    date: 'May 2026',
    avatar: 'VM'
  },
  {
    id: 'r3',
    author: 'Priya Kothari',
    role: 'Lead Event Planner',
    companyOrEvent: 'Kothari Luxury Events',
    comment: 'The interactive box customizer on their website saved us so much time! We got instant quotes for custom sizes and the sample box kit arrived within 48 hours.',
    rating: 5,
    date: 'July 2026',
    avatar: 'PK'
  }
];
