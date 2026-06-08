import { Artisan, Category } from './types';

export const CATEGORIES: { name: Category; label: string; icon: string; description: string }[] = [
  {
    name: 'Electrician',
    label: 'Electricians',
    icon: 'Zap',
    description: 'Smart lighting, wiring upgrades, electrical inspections, and safety installs.'
  },
  {
    name: 'Carpenter',
    label: 'Carpenters',
    icon: 'Hammer',
    description: 'Custom furniture, cabinet repairs, wood crafting, framing, and deck design.'
  },
  {
    name: 'Tailor',
    label: 'Tailors',
    icon: 'Scissors',
    description: 'Bespoke tailoring, dress alterations, custom fitting, and formal wear.'
  },
  {
    name: 'Designer',
    label: 'Designers',
    icon: 'Palette',
    description: 'Interior layouts, digital branding, architectural drawing, and style consultations.'
  },
  {
    name: 'Mechanic',
    label: 'Mechanics',
    icon: 'Wrench',
    description: 'Mobile diagnostics, engine tuning, brake repairs, and vehicle upkeep.'
  }
];

export const INITIAL_ARTISANS: Artisan[] = [
  {
    id: 'art-1',
    name: 'Marcus Vance',
    title: 'Master Licensed Electrician',
    category: 'Electrician',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 38,
    location: 'Downtown & Metro Area',
    startingPrice: '$85 / hour',
    experience: '12 years experience',
    verified: true,
    email: 'marcus.vance@artisanmail.com',
    phone: '(555) 382-9901',
    about: 'Providing premium, secure, and energy-efficient electrical services. I specialize in smart-home upgrades, reliable modern wiring, and full circuit diagnostic panel inspections. Dedicated to absolute safety and client contentment.',
    services: [
      { id: 'srv-1-1', name: 'Smart Home Automation Setup', price: '$150 flat fee', description: 'Complete configuration of smart switches, thermostat, and central smart hub.' },
      { id: 'srv-1-2', name: 'Electrical Panel Maintenance', price: '$190 standard', description: 'Inspection, breaker testing, safety review, and terminal tightening.' },
      { id: 'srv-1-3', name: 'Emergency Diagnostic Check', price: '$85/hour', description: 'Fault finding, prompt power restoration, and safe wire tracing.' }
    ],
    portfolio: [
      {
        id: 'port-1-1',
        title: 'Smart Thermostat Integration',
        description: 'Installed nested smart systems and multi-zone heating/cooling relays.',
        imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=650&auto=format&fit=crop&q=80'
      },
      {
        id: 'port-1-2',
        title: 'Commercial Panel Modernization',
        description: 'Transformed an outdated, dangerous push-matic system into a high-capacity breaker layout.',
        imageUrl: 'https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=650&auto=format&fit=crop&q=80'
      }
    ],
    reviews: [
      { id: 'rev-1-1', customerName: 'David K.', rating: 5, date: '2026-05-14', comment: 'Marcus was punctual, incredibly tidy, and explained our entire smart home hub setup clearly. Definitely calling him back next time!' },
      { id: 'rev-1-2', customerName: 'Samantha L.', rating: 4.8, date: '2026-04-29', comment: 'Extremely professional panel upgrade. Done within schedule and passed council electrical standard checks on the first go.' }
    ]
  },
  {
    id: 'art-2',
    name: 'Silas Thorne',
    title: 'Artisan Carpenter & Woodwright',
    category: 'Carpenter',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewCount: 22,
    location: 'North & West Districts',
    startingPrice: '$75 / hour',
    experience: '8 years experience',
    verified: true,
    email: 'silas.wood@artisanmail.com',
    phone: '(555) 674-3210',
    about: 'I craft custom-fit, high-duration wooden features for modern spaces. From live-edge structural tables to elegant kitchen cabinets, I source local raw hardwoods to bring distinct natural textures into your home.',
    services: [
      { id: 'srv-2-1', name: 'Custom Shelving & Built-ins', price: '$350 starting', description: 'Wall-measured modern shelves customized to complement your architectural walls.' },
      { id: 'srv-2-2', name: 'Solid Wood Table Restoration', price: '$220 estimate', description: 'Deep sanding, crack stabilization, and premium eco-friendly oil finishing.' },
      { id: 'srv-2-3', name: 'Structural Decking / Framing', price: '$75/hour', description: 'Wood framing, outdoor deck building, and specialized wood joint fitting.' }
    ],
    portfolio: [
      {
        id: 'port-2-1',
        title: 'Bespoke Oak Shelf Setup',
        description: 'Installed sleek architectural invisible-bracket floating shelves made of rescued farmhouse oak.',
        imageUrl: 'https://images.unsplash.com/photo-1532372320978-9b4d8a12dc65?w=650&auto=format&fit=crop&q=80'
      },
      {
        id: 'port-2-2',
        title: 'Minimalist Dining Table',
        description: 'Handcrafted premium walnut table finished in natural zero-VOC hardwax-oil.',
        imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=650&auto=format&fit=crop&q=80'
      }
    ],
    reviews: [
      { id: 'rev-2-1', customerName: 'Eleanor Carter', rating: 5, date: '2026-05-20', comment: 'Silas created a custom desk that is now the centerpiece of my room. Remarkable attention to detail and lovely wood tones.' }
    ]
  },
  {
    id: 'art-3',
    name: 'Clara Diaz',
    title: 'High-End Dress Customizer & Tailor',
    category: 'Tailor',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewCount: 41,
    location: 'Design Quarter',
    startingPrice: '$60 / fitting',
    experience: '15 years experience',
    verified: true,
    email: 'clara.tailor@artisanmail.com',
    phone: '(555) 123-4567',
    about: 'Specializing in fine pattern making, bridal wear alteration, and bespoke custom suiting. I believe perfect tailoring elevates both confidence and apparel. Each piece is treated as an individual piece of sculpture.',
    services: [
      { id: 'srv-3-1', name: 'Suit / Evening Gown Alteration', price: '$120 starting', description: 'Precisely fitted darts, shoulder repositioning, and hem adjustments.' },
      { id: 'srv-3-2', name: 'Custom Design Consult', price: '$60 flat', description: 'Measurements, sketching, silhouette ideation, and fabric choice recommendations.' },
      { id: 'srv-3-3', name: 'Outerwear Re-lining', price: '$90 flat fee', description: 'Replacing fragile inner lining of vintage blazers or coats with durable silk.' }
    ],
    portfolio: [
      {
        id: 'port-3-1',
        title: 'Bespoke Linen Evening Dress',
        description: 'Hand-basted silk-and-linen blend evening wear crafted for a high-profile gallery opening.',
        imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=650&auto=format&fit=crop&q=80'
      },
      {
        id: 'port-3-2',
        title: 'Classic Tweed Blazer Tailoring',
        description: 'Reprofiled a vintage unstructured tweed coat with modern precise shoulder lines.',
        imageUrl: 'https://images.unsplash.com/photo-1591154165511-b0db49be680f?w=650&auto=format&fit=crop&q=80'
      }
    ],
    reviews: [
      { id: 'rev-3-1', customerName: 'Timothy J.', rating: 5, date: '2026-06-01', comment: 'Absolute magician. Clara refitted my wedding tuxedo in five days, and it looked like it was handmade on Savile Row.' },
      { id: 'rev-3-2', customerName: 'Helena R.', rating: 5, date: '2026-05-18', comment: 'The level of craftsmanship Clara puts into her stitching is master-tier. Highest recommendation.' }
    ]
  },
  {
    id: 'art-4',
    name: 'Elena Rostova',
    title: 'Boutique Interior & Brand Designer',
    category: 'Designer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewCount: 15,
    location: 'Metro & Suburbs',
    startingPrice: '$110 / hour',
    experience: '6 years experience',
    verified: false,
    email: 'elena.rostov@artisanmail.com',
    phone: '(555) 789-1122',
    about: 'I design space and aesthetic systems. From calming residential interior arrangements that optimize natural glow, to strong visual brand guidelines for boutique companies. I bring functionality and serene layouts together.',
    services: [
      { id: 'srv-4-1', name: 'Residential Layout Concept', price: '$500 flat rate', description: 'Comprehensive floor placement, lighting blueprint, color charts, and purchasing links.' },
      { id: 'srv-4-2', name: 'Color Palette & Styling Session', price: '$180 per visit', description: 'Two-hour on-site visit to resolve theme, furniture choice, and color paths.' },
      { id: 'srv-4-3', name: 'Aesthetic Logo Branding Kit', price: '$650 starting', description: 'Complete brand conceptualization, typography guidelines, logo variations.' }
    ],
    portfolio: [
      {
        id: 'port-4-1',
        title: 'Zen Studio Concept Apartment',
        description: 'Organized a compact 400 sq.ft micro-condo focused on wellness layout, utilizing pale ash timbers.',
        imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=650&auto=format&fit=crop&q=80'
      },
      {
        id: 'port-4-2',
        title: 'Eco-Lodge Branding System',
        description: 'Designed a hand-drawn geometric visual identity and eco-certified packaging elements.',
        imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=650&auto=format&fit=crop&q=80'
      }
    ],
    reviews: [
      { id: 'rev-4-1', customerName: 'Lachlan G.', rating: 4.6, date: '2026-05-02', comment: 'Incredibly creative mind. Elena transformed our dark living room into a beautiful, sun-drenched serene sanctuary.' }
    ]
  },
  {
    id: 'art-5',
    name: 'Kenji Takahashi',
    title: 'Precision Mobile Auto Mechanic',
    category: 'Mechanic',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 30,
    location: 'East Side & Outer Suburbs',
    startingPrice: '$90 / hour',
    experience: '10 years experience',
    verified: true,
    email: 'kenji.auto@artisanmail.com',
    phone: '(555) 901-4433',
    about: 'Dealer-trained diagnostic technician bringing full-service tooling directly to your driveway. Specializing in advanced electrical diagnostics, brake refurbishment, fluid maintenance, and transmission tuning for high-end import vehicles.',
    services: [
      { id: 'srv-5-1', name: 'Mobile Check-Engine Diagnostic', price: '$120 standard', description: 'Full computer fault scanning, wiring test, sensor validation, and repair checklist.' },
      { id: 'srv-5-2', name: 'Premium Disc Brake Service', price: '$240 per axle', description: 'Rotor inspection, caliper slide lubrication, and premium ceramic pad replacement.' },
      { id: 'srv-5-3', name: 'Comprehensive Auto Purchase Check', price: '$150 flat fee', description: 'Pre-purchase vehicle review: engine compression check, structural rust review, fluid scan.' }
    ],
    portfolio: [
      {
        id: 'port-5-1',
        title: 'Classic Engine Bay Restorations',
        description: 'Complete wiring harness replacement and twin-carburetor synchronizations on a 1974 roadster.',
        imageUrl: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?w=650&auto=format&fit=crop&q=80'
      },
      {
        id: 'port-5-2',
        title: 'Brake Caliper Servicing',
        description: 'Reconstructed complex quad-piston aluminum track calipers for optimal fluid response.',
        imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=650&auto=format&fit=crop&q=80'
      }
    ],
    reviews: [
      { id: 'rev-5-1', customerName: 'Frank B.', rating: 5, date: '2026-05-25', comment: 'Kenji is the most honest mechanic I have ever hired. Diagnosed a bad sensor in 10 minutes that another shop tried to quote $800 to fix.' },
      { id: 'rev-5-2', customerName: 'Nesta P.', rating: 4.8, date: '2026-05-10', comment: 'So convenient having my brakes changed right in my office parking lot. Punctual, quick, and left the spot spotless.' }
    ]
  }
];
