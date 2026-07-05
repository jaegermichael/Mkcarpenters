import { Service, PortfolioItem, Testimonial, ProcessStep, WhyChooseItem } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'custom-furniture',
    title: 'Custom Furniture',
    description: 'Bespoke hand-crafted wooden furniture designed to fit your style and space perfectly, from premium dining tables to elegant bed frames.',
    iconName: 'Armchair',
    details: ['Solid hardwood dining tables', 'Custom bed frames & headboards', 'Hand-carved coffee tables', 'Luxury wooden TV stands & credenzas']
  },
  {
    id: 'kitchen-cupboards',
    title: 'Kitchen Cupboards',
    description: 'Transform your kitchen with custom-fitted cabinets, modern shelving, high-end pantry solutions, and premium wood countertops.',
    iconName: 'ChefHat',
    details: ['Modern flat-panel and shaker cabinets', 'Soft-close hardware integration', 'Integrated spice racks & pantry pull-outs', 'Custom granite or timber countertops']
  },
  {
    id: 'builtin-wardrobes',
    title: 'Built-in Wardrobes',
    description: 'Maximize your bedroom storage with elegant built-in wardrobe systems customized with drawers, shelving, and sliding mirror doors.',
    iconName: 'Layers',
    details: ['Floor-to-ceiling modern wardrobes', 'Walk-in closet configurations', 'Integrated LED lighting rails', 'Custom internal layout planning']
  },
  {
    id: 'office-furniture',
    title: 'Office Furniture',
    description: 'Professional executive desks, ergonomic storage units, and conference tables crafted to elevate your business environment.',
    iconName: 'Briefcase',
    details: ['Custom executive mahogany desks', 'Bespoke boardroom conference tables', 'Filing cabinets & storage credenzas', 'Ergonomic reception counters']
  },
  {
    id: 'roofing-timber',
    title: 'Roofing Timber Structures',
    description: 'Expert engineering and installation of robust timber roof trusses, rafters, and frameworks ensuring long-term structural integrity.',
    iconName: 'Home',
    details: ['engineered timber roof trusses', 'Exposed beam design & framing', 'A-frame and hip roof structures', 'High-quality treated Zimbabwean pine']
  },
  {
    id: 'ceiling-installation',
    title: 'Ceiling Installation',
    description: 'Professional ceiling fittings, including modern knotty pine, plasterboard ceilings, bulkheads, and decorative wood strip paneling.',
    iconName: 'Grid',
    details: ['Knotty pine timber ceilings', 'Modern bulkhead design with LEDs', 'Plasterboard/PVC panel installation', 'Suspended ceiling structures']
  },
  {
    id: 'wooden-doors',
    title: 'Wooden Doors & Frames',
    description: 'Custom-designed entry doors, internal wooden doors, and heavy-duty timber door frames crafted for security and curb appeal.',
    iconName: 'DoorOpen',
    details: ['Solid timber pivot main entry doors', 'Modern flush internal doors', 'Heavy-duty hardwood door frames', 'Custom carvings and glass panel inserts']
  },
  {
    id: 'shop-fittings',
    title: 'Shop Fittings',
    description: 'Bespoke commercial displays, custom cashier counters, wall shelving, and product presentation units that enhance retail spaces.',
    iconName: 'Store',
    details: ['Retail presentation units', 'Heavy-duty cash counters', 'Bespoke wooden display shelving', 'Boutique and restaurant wood interiors']
  },
  {
    id: 'repairs-renovations',
    title: 'Repairs & Renovations',
    description: 'Expert restoration, re-sanding, varnishing, and structural repair of antique furniture, damaged cupboards, and worn timber.',
    iconName: 'Hammer',
    details: ['Wood surface sanding & re-varnishing', 'Cabinet hinges & drawer track repairs', 'Structural timber reinforcements', 'Antique wooden furniture restoration']
  },
  {
    id: 'general-carpentry',
    title: 'General Carpentry Services',
    description: 'Versatile, high-quality woodworking services including skirting boards, wooden decking, architraves, and custom timber fixtures.',
    iconName: 'Wrench',
    details: ['Hardwood skirting & architraves', 'Outdoor wooden decking & pergolas', 'Custom framing & shelving units', 'General maintenance & bespoke wood adjustments']
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'proj-1',
    title: 'Modern Walnut Kitchen cupboards',
    category: 'Kitchens',
    image: '/src/assets/images/670969419_122277584018017601_4374921876692496676_n.jpg',
    beforeImage: '/src/assets/images/671933748_122277619604017601_6176775467726571486_n.jpg',
    description: 'Complete custom kitchen transformation. Outfitted with high-gloss walnut flat-panel cabinets, premium soft-close mechanisms, gold bar pull handles, and a beautifully integrated pantry cabinet.',
    location: 'Borrowdale, Harare'
  },
  {
    id: 'proj-2',
    title: 'Executive Walk-in Wardrobes',
    category: 'Wardrobes',
    image: '/src/assets/images/671151715_122277620282017601_5377273333945561276_n.jpg',
    beforeImage: '/src/assets/images/672115654_122277614072017601_3666355845502473139_n.jpg',
    description: 'Floor-to-ceiling built-in wardrobe system in a master suite. Features custom mahogany dividers, glass door cabinets, built-in soft-close shoe drawers, and warm LED accent sensor lights.',
    location: 'Glen Lorne, Harare'
  },
  {
    id: 'proj-3',
    title: 'Bespoke Solid Oak Dining Suite',
    category: 'Furniture',
    image: '/src/assets/images/669620225_122277609620017601_7575890349107756892_n.jpg',
    description: 'A hand-crafted 10-seater solid oak dining table. Features mortise and tenon joinery, a custom oiled finish highlighting natural grain patterns, and heavy-duty, matching oak master chairs.',
    location: 'Chishawasha Hills, Harare'
  },
  {
    id: 'proj-4',
    title: 'Timber Rafter & Roof Truss Structure',
    category: 'Roofing Projects',
    image: '/src/assets/images/672072120_122277620186017601_8849540484521759648_n.jpg',
    description: 'Structural design and assembly of load-bearing timber roof trusses for a double-story residence. Engineered using pressure-treated, premium Zimbabwean structural pine.',
    location: 'Mount Pleasant, Harare'
  },
  {
    id: 'proj-5',
    title: 'Corporate Reception & Wall Paneling',
    category: 'Commercial Projects',
    image: '/src/assets/images/674049371_122277620462017601_3315477051637264018_n.jpg',
    description: 'Bespoke office reception refurbishment. Features a spectacular floating ash timber reception desk, custom routed wall wood panels, and integrated backlighting for corporate branding.',
    location: 'Eastlea Office Park, Harare'
  },
  {
    id: 'proj-6',
    title: 'Knotty Pine Ceiling & Bulkheads',
    category: 'Roofing Projects',
    image: '/src/assets/images/Hero3.jpg',
    description: 'Stunning varnished knotty pine timber ceiling installation. Includes modern dry-wall bulkheads, multi-tiered dimensions, and warm spot-light configurations.',
    location: 'Avondale, Harare'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Tinashe Mudzingwa',
    role: 'Homeowner',
    location: 'Borrowdale',
    comment: 'MK Carpenters transformed our kitchen beautifully. The deep walnut wood finish is absolutely gorgeous. Excellent workmanship and complete professionalism from start to finish!',
    rating: 5,
    avatar: '/src/assets/images/670489960_122277616712017601_4455588421837362638_n.jpg'
  },
  {
    id: 'test-2',
    name: 'Sarah Ndlovu',
    role: 'Interior Designer',
    location: 'Bulawayo',
    comment: 'As an interior designer, I am extremely particular about details and tolerances. MK Carpenters exceeded expectations on our last project in Glen Lorne. The built-in wardrobes are flawlessly aligned.',
    rating: 5,
    avatar: '/src/assets/images/670933887_122277616610017601_5438942726923790038_n.jpg'
  },
  {
    id: 'test-3',
    name: 'Farai Mahachi',
    role: 'Project Manager, Apex Builders',
    location: 'Harare',
    comment: 'We contracted MK Carpenters for a complex double-story residential roof truss and timber lining job. They delivered on time, adhered to precise architectural blueprints, and worked with top-tier treated timber.',
    rating: 5,
    avatar: '/src/assets/images/671171831_122277609512017601_1638334422808895698_n.jpg'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Consultation',
    description: 'We discuss your ideas, material preferences, style inspirations, and requirements either at our workshop, online, or over a quick phone call.',
    timeframe: 'Day 1',
    image: '/src/assets/images/hero2.jpg'
  },
  {
    number: 2,
    title: 'Site Visit & Measurements',
    description: 'Our senior craftsmen visit your home or business premises to take exact, high-precision laser measurements, ensuring custom woodwork fits perfectly.',
    timeframe: 'Within 48 hours',
    image: '/src/assets/images/Hero.jpg'
  },
  {
    number: 3,
    title: 'Design & Quotation',
    description: 'We generate a tailored design concept along with a detailed, transparent, cost-effective cost breakdown with no hidden fees.',
    timeframe: '2-3 Days',
    image: '/src/assets/images/Hero3.jpg'
  },
  {
    number: 4,
    title: 'Construction',
    description: 'Our skilled carpenters handcraft your woodwork at our fully equipped Harare workshop using premium quality timber and high-precision machinery.',
    timeframe: 'Varies by project scale',
    image: '/src/assets/images/672072120_122277620186017601_8849540484521759648_n.jpg'
  },
  {
    number: 5,
    title: 'Installation',
    description: 'We deliver and install the custom work on-site, ensuring a perfect, clean fit with minimal disruption to your daily life.',
    timeframe: '1-2 Days',
    image: '/src/assets/images/670969419_122277584018017601_4374921876692496676_n.jpg'
  },
  {
    number: 6,
    title: 'Final Inspection',
    description: 'We carry out a meticulous quality check with you to review doors, drawer slides, finishes, and joints to ensure 100% satisfaction before hand-off.',
    timeframe: 'Day of Completion',
    image: '/src/assets/images/669717765_122277611756017601_3125998464592087118_n.jpg'
  }
];

export const WHY_CHOOSE_DATA: WhyChooseItem[] = [
  {
    id: 'why-1',
    title: 'Experienced Team',
    description: 'Our Zimbabwean craftsmen have decades of collective hands-on experience in fine joinery, cabinet making, and structural carpentry.',
    iconName: 'Award'
  },
  {
    id: 'why-2',
    title: 'Precision Craftsmanship',
    description: 'We believe that carpentry is an art. We measure twice, cut once, and join with absolute millimeter-level precision and seamless finishes.',
    iconName: 'Compass'
  },
  {
    id: 'why-3',
    title: 'Affordable Pricing',
    description: 'Get high-end bespoke timber and carpentry solutions at incredibly fair, honest, and competitive rates with transparent invoicing.',
    iconName: 'DollarSign'
  },
  {
    id: 'why-4',
    title: 'Quality Timber & Materials',
    description: 'We source high-grade Zimbabwean Teak, Mukwa, Saligna, and structural pine, paired with premium premium European hinges and sliders.',
    iconName: 'Trees'
  },
  {
    id: 'why-5',
    title: 'Custom Solutions',
    description: 'No ready-made templates. Every single cabinet, frame, wardrobe, and table is custom-scaled and styled to fulfill your personal dream.',
    iconName: 'Sliders'
  },
  {
    id: 'why-6',
    title: 'Reliable Service',
    description: 'We respect your time. We stick to agreed construction timelines, arrive on schedule for installations, and maintain tidy workspaces.',
    iconName: 'Clock'
  }
];
