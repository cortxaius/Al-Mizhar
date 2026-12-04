export type ServiceCategory = 'all' | 'kitchen' | 'laundry' | 'cooling';

export type PageRoute =
  | { page: 'home' }
  | { page: 'services' }
  | { page: 'service-detail'; serviceId: string }
  | { page: 'why-us' }
  | { page: 'areas' }
  | { page: 'contact' };

export interface ApplianceService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  summary: string;
  commonIssues: string;
  issuePreset: string;
  turnaround: string;
  symptoms: string[];
  brandsSupported: string;
  iconName: 'refrigerator' | 'washing-machine' | 'dryer' | 'oven' | 'dishwasher' | 'ac';
}

export interface NeighborhoodCoverage {
  id: string;
  name: string;
  dispatchMinutes: string;
  landmark: string;
  description: string;
  x: number;
  y: number;
  isHub?: boolean;
}

export interface CustomerReview {
  id: string;
  name: string;
  neighborhood: string;
  appliance: string;
  quote: string;
  outcome: string;
}

export const BUSINESS_INFO = {
  name: 'Al Saqr Appliance Repair',
  tagline: 'Your Trusted Appliance Experts in Dubai',
  phoneDisplay: '9710563498367',
  phoneHref: 'tel:+971563498367',
  address: '6CPV+5RG - Al Mizhar First - Al Mizhar - Dubai - United Arab Emirates',
  hours: 'Daily: 7:00 AM – 10:00 PM (Same-Day Dispatch)',
  serviceAreasSummary: 'Al Mizhar, Mirdif, Al Khawaneej, Muhaisnah & All Dubai',
  heroImage: '/src/assets/images/hero_dubai_technician_1796319411323.jpg',
  whyUsImage: '/src/assets/images/dubai_repair_precision_1796319412950.jpg',
};

export const SERVICES: ApplianceService[] = [
  {
    id: 'refrigerator',
    number: '01',
    title: 'Refrigerator Repair',
    category: 'cooling',
    summary:
      'Same-day diagnostics for side-by-side, French door, and built-in fridges struggling with Dubai ambient heat.',
    commonIssues: 'Compressor faults · Warm freezer · Ice maker leaks · Thermostat replacement',
    issuePreset: 'Refrigerator not cooling properly',
    turnaround: '60–90 min average on-site repair',
    symptoms: [
      'Fresh food compartment stays warm while freezer runs',
      'Excessive frost buildup on evaporator coils or back wall',
      'Water pooling underneath crisper drawers or leaking ice dispenser',
      'Loud compressor clicking, humming, or continuous cycling',
      'Digital temperature panel flashing error codes',
    ],
    brandsSupported: 'Sub-Zero, Samsung, LG, Bosch, Siemens, Hitachi, Whirlpool & Miele',
    iconName: 'refrigerator',
  },
  {
    id: 'washing-machine',
    number: '02',
    title: 'Washing Machine Repair',
    category: 'laundry',
    summary:
      'Precision servicing for front-load and top-load washers, resolving drainage blockages, spin vibration, and control boards.',
    commonIssues: 'Not draining · Drum bearing noise · Door lock errors · Inverter PCB repair',
    issuePreset: 'Washing machine not draining or spinning',
    turnaround: '45–75 min average on-site repair',
    symptoms: [
      'Washer stops mid-cycle with standing water inside the drum',
      'Door remains locked after cycle finishes or displays latch errors',
      'Heavy knocking, shaking, or loud bearing rumble during spin',
      'Water leaking from front rubber gasket or inlet hoses',
      'Clothes remain soaking wet after final high-speed spin',
    ],
    brandsSupported: 'LG, Samsung, Bosch, Siemens, Miele, Whirlpool, Ariston & Indesit',
    iconName: 'washing-machine',
  },
  {
    id: 'dryer',
    number: '03',
    title: 'Dryer Repair',
    category: 'laundry',
    summary:
      'Fast restoration for heat-pump, condenser, and vented dryers so family laundry dries safely and efficiently.',
    commonIssues: 'No heat · Long dry cycles · Thermal fuse tripped · Drum belt & roller service',
    issuePreset: 'Dryer not heating or stopping mid-cycle',
    turnaround: '45–75 min average on-site repair',
    symptoms: [
      'Drum tumbles normally but clothes come out cold and damp',
      'Dryer shuts off after 10–15 minutes due to thermal cut-out',
      'Squeaking or thumping noises from worn drum rollers or idler pulley',
      'Condenser tank warning lights even after emptying reservoir',
      'Burning lint odor or blocked internal heat-pump airflow',
    ],
    brandsSupported: 'Bosch, Siemens, LG, Samsung, Miele, Electrolux & Whirlpool',
    iconName: 'dryer',
  },
  {
    id: 'oven-stove',
    number: '04',
    title: 'Oven & Stove Repair',
    category: 'kitchen',
    summary:
      'Safe repair and calibration for built-in electric ovens, induction cooktops, and freestanding gas ranges.',
    commonIssues: 'Uneven baking · Ignition failure · Heating element · Touch panel faults',
    issuePreset: 'Oven or stove heating / ignition issue',
    turnaround: '60–90 min average on-site repair',
    symptoms: [
      'Electric oven trips the kitchen circuit breaker when heating up',
      'Burners click continuously or fail to ignite cleanly',
      'Oven temperature runs far hotter or cooler than dial setting',
      'Induction cooktop glass displays E-codes or ignores touch controls',
      'Broken oven door hinges preventing a tight thermal seal',
    ],
    brandsSupported: 'Bosch, Siemens, Teka, Ariston, Elba, Smeg, Electrolux & Whirlpool',
    iconName: 'oven',
  },
  {
    id: 'dishwasher',
    number: '05',
    title: 'Dishwasher Repair',
    category: 'kitchen',
    summary:
      'Thorough pump, spray-arm, and inlet valve repairs to eliminate standing water, leaks, and cloudy dish cycles.',
    commonIssues: 'Water leak · Cloudy glassware · Circulation pump · Error codes E15 / E24',
    issuePreset: 'Dishwasher leaking or not cleaning dishes',
    turnaround: '45–75 min average on-site repair',
    symptoms: [
      'Error codes such as E15 (base tray leak) or E24 (drain blockage)',
      'Dishes stay greasy or detergent tablet fails to dissolve fully',
      'Standing dirty water left at the bottom tub after cycle completion',
      'Dishwasher will not fill with water or hums quietly at start',
      'Leaks under the front door seal onto kitchen cabinetry',
    ],
    brandsSupported: 'Bosch, Siemens, Miele, Samsung, LG, Electrolux & Whirlpool',
    iconName: 'dishwasher',
  },
  {
    id: 'ac-repair',
    number: '06',
    title: 'AC Repair',
    category: 'cooling',
    summary:
      'Rapid cooling restoration for split units and central ducted AC systems built for peak UAE summer temperatures.',
    commonIssues: 'Warm airflow · Refrigerant top-up · Capacitor fault · Drain line clearing',
    issuePreset: 'AC blowing warm air or leaking water',
    turnaround: '60–120 min average on-site repair',
    symptoms: [
      'AC blows room-temperature air while thermostat calls for cooling',
      'Indoor unit dripping water down the bedroom or living room wall',
      'Outdoor condenser fan fails to spin or compressor trips breaker',
      'Weak airflow or frozen copper lines caused by low refrigerant pressure',
      'Wall thermostat unresponsive or showing erratic room temperatures',
    ],
    brandsSupported: 'Daikin, O General, LG, Gree, Carrier, Mitsubishi & York',
    iconName: 'ac',
  },
];

export const WHY_US_BENEFITS: string[] = [
  'Honest upfront pricing with a written quote before work begins',
  'Service for all major brands: Samsung, LG, Whirlpool, Bosch, Siemens, and Miele',
  'Evening and weekend appointments available until 10:00 PM',
  'Genuine OEM replacement parts stocked on every service van',
  '90-day written warranty covering both labor and replaced components',
  'Licensed, insured technicians familiar with Dubai villa and apartment setups',
];

export const MAJOR_BRANDS: string[] = [
  'Samsung',
  'LG',
  'Whirlpool',
  'Bosch',
  'Siemens',
  'Miele',
  'Electrolux',
  'Ariston',
  'Indesit',
  'Daikin',
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Call or Book Online',
    description:
      'Call 9710563498367 or submit the 30-second booking form with your appliance brand and fault.',
  },
  {
    number: '02',
    title: 'Technician Arrives On-Time',
    description:
      'A certified technician dispatches from our Al Mizhar First hub in a van stocked with common OEM parts.',
  },
  {
    number: '03',
    title: 'Appliance Fixed & Warrantied',
    description:
      'Approve the transparent upfront quote, get a clean same-day repair, and receive a 90-day service warranty.',
  },
];

export const NEIGHBORHOODS: NeighborhoodCoverage[] = [
  {
    id: 'al-mizhar',
    name: 'Al Mizhar First & Second',
    dispatchMinutes: '20 min',
    landmark: 'Near Etihad Mall & Al Mizhar Park',
    description:
      'Our primary service hub at 6CPV+5RG in Al Mizhar First provides immediate villa and townhouse dispatch.',
    x: 52,
    y: 38,
    isHub: true,
  },
  {
    id: 'mirdif',
    name: 'Mirdif',
    dispatchMinutes: '25 min',
    landmark: 'Near City Centre Mirdif & Uptown Mirdif',
    description:
      'Daily dedicated vans serving Mirdif villas and Shorooq / Ghoroob residential communities.',
    x: 42,
    y: 58,
  },
  {
    id: 'al-khawaneej',
    name: 'Al Khawaneej',
    dispatchMinutes: '30 min',
    landmark: 'Near Last Exit & Quranic Park',
    description:
      'Full kitchen, laundry, and heavy-duty AC support for family estates across Al Khawaneej 1 & 2.',
    x: 72,
    y: 44,
  },
  {
    id: 'muhaisnah',
    name: 'Muhaisnah',
    dispatchMinutes: '25 min',
    landmark: 'Near Madina Mall & Muhaisnah 1–4',
    description:
      'Rapid residential and apartment repair coverage throughout Muhaisnah with same-day parts delivery.',
    x: 34,
    y: 26,
  },
  {
    id: 'al-warqa',
    name: 'Al Warqa & Nad Al Hamar',
    dispatchMinutes: '35 min',
    landmark: 'Near Dubai Safari Park & Dragon Mart corridor',
    description:
      'Prompt same-day appliance and cooling diagnostics across Al Warqa 1–4 and Nad Al Hamar.',
    x: 62,
    y: 74,
  },
  {
    id: 'dubai-wide',
    name: 'Greater Dubai',
    dispatchMinutes: '45–60 min',
    landmark: 'Downtown, Dubai Hills, Jumeirah & Marina',
    description:
      'Scheduled same-day and evening slots extending from East Dubai across every major Dubai district.',
    x: 18,
    y: 62,
  },
];

export const TESTIMONIALS: CustomerReview[] = [
  {
    id: 'review-1',
    name: 'Tariq Al Mansoori',
    neighborhood: 'Al Mizhar First',
    appliance: 'Sub-Zero & Samsung Fridge',
    quote:
      'Our kitchen refrigerator stopped cooling at 8 AM with a house full of groceries. Al Saqr sent a technician from just down the road in Al Mizhar within 30 minutes, diagnosed a faulty inverter fan, and replaced it on the spot.',
    outcome: 'Fixed in 75 minutes · Clear upfront price',
  },
  {
    id: 'review-2',
    name: 'Nadia Haddad',
    neighborhood: 'Mirdif (Uptown)',
    appliance: 'Bosch Front-Load Washer',
    quote:
      'After another company told us to replace the whole washing machine, Al Saqr checked the drain pump and door lock sensor honestly. They quoted a fair fixed fee and left our laundry room spotless.',
    outcome: 'Saved AED 2,400 vs replacement · 90-day warranty',
  },
  {
    id: 'review-3',
    name: 'Omar Khalid',
    neighborhood: 'Al Khawaneej',
    appliance: 'Split AC & Built-in Oven',
    quote:
      'Booked an evening slot after work for a tripping oven breaker and weak bedroom AC airflow. The technician arrived right on time at 7 PM with genuine parts and got both appliances running smoothly.',
    outcome: 'Same-evening completion · Both units restored',
  },
];
