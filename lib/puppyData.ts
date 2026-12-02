export interface Puppy {
  id: string;
  name: string;
  slug: string;
  gender: 'Male' | 'Female';
  coatType: 'Smooth' | 'Longhaired' | 'Wirehaired';
  colorPattern:
    | 'English Cream'
    | 'Shaded Red'
    | 'Black & Tan'
    | 'Silver Dapple'
    | 'Chocolate Dapple'
    | 'Piebald'
    | 'Isabella & Tan';
  size: 'Miniature' | 'Standard';
  birthDate: string;
  readyDate: string;
  price: number;
  depositAmount: number;
  status: 'Available' | 'Reserved' | 'Under Evaluation';
  image: string;
  galleryImages: string[];
  estimatedWeight: string;
  sire: string;
  dam: string;
  microchip: string;
  akcRegistered: boolean;
  healthClearances: {
    praCord1: 'Clear / Non-Carrier';
    cddyIvdd: 'Normal / Zero Risk Mutations';
    patellaOFA: 'Certified Normal';
    cardiacOFA: 'Certified Normal';
    eyesCaer: 'Certified Normal (2026)';
  };
  personality: string;
  specialTrait: string;
  litterName: string;
}

export const PUPPIES_DATA: Puppy[] = [
  {
    id: 'vhd-01',
    name: 'Oliver',
    slug: 'oliver-mini-shaded-red',
    gender: 'Male',
    coatType: 'Smooth',
    colorPattern: 'Shaded Red',
    size: 'Miniature',
    birthDate: 'Sept 14, 2026',
    readyDate: 'Nov 18, 2026',
    price: 3200,
    depositAmount: 500,
    status: 'Available',
    image: '/images/hero.jpg',
    galleryImages: [
      '/images/hero.jpg',
      '/images/longhair.jpg',
      '/images/estate.jpg',
    ],
    estimatedWeight: '10.5 lbs',
    sire: 'GCH CH Von Heritage Baron von Stauffen',
    dam: 'CH Duchess Rosalind of Hill Country',
    microchip: '985141004829103',
    akcRegistered: true,
    healthClearances: {
      praCord1: 'Clear / Non-Carrier',
      cddyIvdd: 'Normal / Zero Risk Mutations',
      patellaOFA: 'Certified Normal',
      cardiacOFA: 'Certified Normal',
      eyesCaer: 'Certified Normal (2026)',
    },
    personality:
      'Inquisitive, gentle-hearted, and loves resting on soft throws. Shows early signs of high trainability with calm cuddly responses.',
    specialTrait: 'Deep mahogany shaded red coat with velvet ear tips',
    litterName: 'Autumn Splendor Litter',
  },
  {
    id: 'vhd-02',
    name: 'Seraphina',
    slug: 'seraphina-mini-english-cream',
    gender: 'Female',
    coatType: 'Longhaired',
    colorPattern: 'English Cream',
    size: 'Miniature',
    birthDate: 'Sept 18, 2026',
    readyDate: 'Nov 22, 2026',
    price: 3800,
    depositAmount: 500,
    status: 'Available',
    image: '/images/longhair.jpg',
    galleryImages: [
      '/images/longhair.jpg',
      '/images/hero.jpg',
      '/images/estate.jpg',
    ],
    estimatedWeight: '9.8 lbs',
    sire: 'UK Import CH Golden Meadow Sovereign',
    dam: 'Lady Genevieve of Von Heritage',
    microchip: '985141004829108',
    akcRegistered: true,
    healthClearances: {
      praCord1: 'Clear / Non-Carrier',
      cddyIvdd: 'Normal / Zero Risk Mutations',
      patellaOFA: 'Certified Normal',
      cardiacOFA: 'Certified Normal',
      eyesCaer: 'Certified Normal (2026)',
    },
    personality:
      'Exceptionally calm, sweet-tempered, and purrs when cradled. Pure UK pedigree lines with angelic flowing silk fur.',
    specialTrait: 'True pure cream with dark charcoal halo and obsidian nose',
    litterName: 'Royal Silk Litter',
  },
  {
    id: 'vhd-03',
    name: 'Jasper',
    slug: 'jasper-mini-silver-dapple',
    gender: 'Male',
    coatType: 'Smooth',
    colorPattern: 'Silver Dapple',
    size: 'Miniature',
    birthDate: 'Sept 20, 2026',
    readyDate: 'Nov 24, 2026',
    price: 3500,
    depositAmount: 500,
    status: 'Available',
    image: '/images/dapple.jpg',
    galleryImages: [
      '/images/dapple.jpg',
      '/images/hero.jpg',
      '/images/estate.jpg',
    ],
    estimatedWeight: '11.0 lbs',
    sire: 'CH Blue Ridge Starlight Symphony',
    dam: 'Von Heritage Greta Garbo',
    microchip: '985141004829112',
    akcRegistered: true,
    healthClearances: {
      praCord1: 'Clear / Non-Carrier',
      cddyIvdd: 'Normal / Zero Risk Mutations',
      patellaOFA: 'Certified Normal',
      cardiacOFA: 'Certified Normal',
      eyesCaer: 'Certified Normal (2026)',
    },
    personality:
      'Playful, courageous explorer who enjoys gentle chase games and napping in sunshine patches. Very alert and socially confident.',
    specialTrait: 'Striking marbled silver swirl pattern with warm hazel eyes',
    litterName: 'Constellation Litter',
  },
  {
    id: 'vhd-04',
    name: 'Barnaby',
    slug: 'barnaby-mini-wirehair-wildboar',
    gender: 'Male',
    coatType: 'Wirehaired',
    colorPattern: 'Black & Tan',
    size: 'Miniature',
    birthDate: 'Sept 22, 2026',
    readyDate: 'Nov 26, 2026',
    price: 3400,
    depositAmount: 500,
    status: 'Available',
    image: '/images/wirehair.jpg',
    galleryImages: [
      '/images/wirehair.jpg',
      '/images/longhair.jpg',
      '/images/estate.jpg',
    ],
    estimatedWeight: '11.5 lbs',
    sire: 'German Import Jagdhund CH Otto von Falken',
    dam: 'Lady Clara of Willow Creek',
    microchip: '985141004829119',
    akcRegistered: true,
    healthClearances: {
      praCord1: 'Clear / Non-Carrier',
      cddyIvdd: 'Normal / Zero Risk Mutations',
      patellaOFA: 'Certified Normal',
      cardiacOFA: 'Certified Normal',
      eyesCaer: 'Certified Normal (2026)',
    },
    personality:
      'Charming little comedian with adorable whiskers and a big heart. Thrives on interactive puzzle toys and human affection.',
    specialTrait: 'Distinguished dapper wirehair beard and expressive eyebrows',
    litterName: 'Black Forest Heritage Litter',
  },
  {
    id: 'vhd-05',
    name: 'Penelope',
    slug: 'penelope-mini-chocolate-piebald',
    gender: 'Female',
    coatType: 'Smooth',
    colorPattern: 'Piebald',
    size: 'Miniature',
    birthDate: 'Sept 25, 2026',
    readyDate: 'Nov 29, 2026',
    price: 3600,
    depositAmount: 500,
    status: 'Reserved',
    image: '/images/hero.jpg',
    galleryImages: ['/images/hero.jpg', '/images/dapple.jpg'],
    estimatedWeight: '10.0 lbs',
    sire: 'GCH CH Von Heritage Baron von Stauffen',
    dam: 'Princess Mia of Fredericksburg',
    microchip: '985141004829124',
    akcRegistered: true,
    healthClearances: {
      praCord1: 'Clear / Non-Carrier',
      cddyIvdd: 'Normal / Zero Risk Mutations',
      patellaOFA: 'Certified Normal',
      cardiacOFA: 'Certified Normal',
      eyesCaer: 'Certified Normal (2026)',
    },
    personality:
      'Affectionate lap explorer with a sweet, sensitive soul. Loves burrowing into blankets and receiving tummy rubs.',
    specialTrait: 'Symetrically patched chocolate piebald with white chest blaze',
    litterName: 'Meadowland Litter',
  },
  {
    id: 'vhd-06',
    name: 'Winston',
    slug: 'winston-standard-shaded-red',
    gender: 'Male',
    coatType: 'Longhaired',
    colorPattern: 'Shaded Red',
    size: 'Standard',
    birthDate: 'Sept 28, 2026',
    readyDate: 'Dec 02, 2026',
    price: 3400,
    depositAmount: 500,
    status: 'Available',
    image: '/images/longhair.jpg',
    galleryImages: ['/images/longhair.jpg', '/images/hero.jpg'],
    estimatedWeight: '19.5 lbs',
    sire: 'CH Heritage Red Monarch of Texas',
    dam: 'Countess Fiona von Bayern',
    microchip: '985141004829130',
    akcRegistered: true,
    healthClearances: {
      praCord1: 'Clear / Non-Carrier',
      cddyIvdd: 'Normal / Zero Risk Mutations',
      patellaOFA: 'Certified Normal',
      cardiacOFA: 'Certified Normal',
      eyesCaer: 'Certified Normal (2026)',
    },
    personality:
      'Regal, calm standard-sized dachshund. Stately posture with affectionate, loyal demeanor and thick feathering on ears and chest.',
    specialTrait: 'Glorious deep red feathering with champion lineage',
    litterName: 'Monarch Lineage Litter',
  },
];

export interface UpcomingLitter {
  id: string;
  title: string;
  pairing: string;
  expectedDate: string;
  takeHomeDate: string;
  coatTypes: string;
  expectedColors: string;
  availableReservations: number;
  totalSpots: number;
}

export const UPCOMING_LITTERS: UpcomingLitter[] = [
  {
    id: 'litter-spring-27a',
    title: 'Spring Blossom Litter (Miniature Longhaired)',
    pairing: 'CH Golden Meadow Sovereign × Lady Genevieve',
    expectedDate: 'February 2027',
    takeHomeDate: 'April 2027',
    coatTypes: 'Longhaired',
    expectedColors: 'English Cream & Shaded Cream',
    availableReservations: 2,
    totalSpots: 5,
  },
  {
    id: 'litter-spring-27b',
    title: 'Hill Country Heritage Litter (Smooth Coat)',
    pairing: 'GCH Baron von Stauffen × CH Duchess Rosalind',
    expectedDate: 'March 2027',
    takeHomeDate: 'May 2027',
    coatTypes: 'Smooth (Shorthair)',
    expectedColors: 'Clear Red, Shaded Red & Black/Tan',
    availableReservations: 3,
    totalSpots: 6,
  },
  {
    id: 'litter-summer-27',
    title: 'Rustic Ridge Litter (Miniature Wirehaired)',
    pairing: 'German Import Otto von Falken × Willow Creek Greta',
    expectedDate: 'May 2027',
    takeHomeDate: 'July 2027',
    coatTypes: 'Wirehaired',
    expectedColors: 'Wild Boar, Red Wirehair, Black & Tan',
    availableReservations: 4,
    totalSpots: 5,
  },
];

export interface Testimonial {
  id: string;
  adopterName: string;
  location: string;
  puppyName: string;
  coatDetails: string;
  yearAdopted: string;
  rating: number;
  quote: string;
  veterinarianNote?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    adopterName: 'Dr. Caroline & Marcus Vance',
    location: 'Austin, Texas',
    puppyName: 'Archie (formerly Otto)',
    coatDetails: 'Miniature Smooth Red',
    yearAdopted: '2025',
    rating: 5,
    quote:
      'We researched Dachshund breeders nationwide for 8 months before selecting Von Heritage. The level of transparency, genetic testing, and Early Neurological Stimulation is unmatched. When Archie arrived, he slept through his first night without crying once. Our family vet said his spine structure and patellas are the best she has ever inspected.',
    veterinarianNote: 'Verified by Dr. H. Meyer, DVM, Hill Country Veterinary',
  },
  {
    id: 't-2',
    adopterName: 'Eleanor Sterling, Esq.',
    location: 'Manhattan, New York',
    puppyName: 'Giselle',
    coatDetails: 'Miniature English Cream Longhair',
    yearAdopted: '2025',
    rating: 5,
    quote:
      'Our flight nanny Sarah flew directly into JFK with Giselle in the passenger cabin. The updates throughout the morning made me feel completely secure. Giselle has the sweetest, most serene temperament. She turns heads everywhere we walk in Central Park!',
  },
  {
    id: 't-3',
    adopterName: 'Capt. Thomas & Julianna Reyes',
    location: 'Seattle, Washington',
    puppyName: 'Finley',
    coatDetails: 'Miniature Silver Dapple',
    yearAdopted: '2026',
    rating: 5,
    quote:
      'Von Heritage is what all dog breeding should aspire to be. Humane, spacious acreage, zero kennels, and a genuine lifelong bond with their families. The 10-year genetic guarantee gave us complete peace of mind. Finley is the heartbeat of our home.',
  },
];

export interface StateShippingQuote {
  stateCode: string;
  stateName: string;
  flightNannyEst: number;
  groundVipEst: number;
  hubAirports: string[];
  flightDurationEst: string;
}

export const US_STATE_SHIPPING: Record<string, StateShippingQuote> = {
  CA: {
    stateCode: 'CA',
    stateName: 'California',
    flightNannyEst: 475,
    groundVipEst: 650,
    hubAirports: ['LAX', 'SFO', 'SAN', 'SMF'],
    flightDurationEst: '3.5 - 4.5 hours in-cabin',
  },
  NY: {
    stateCode: 'NY',
    stateName: 'New York',
    flightNannyEst: 495,
    groundVipEst: 690,
    hubAirports: ['JFK', 'LGA', 'EWR', 'BUF'],
    flightDurationEst: '3.5 - 4.0 hours in-cabin',
  },
  TX: {
    stateCode: 'TX',
    stateName: 'Texas (Home State)',
    flightNannyEst: 350,
    groundVipEst: 395,
    hubAirports: ['AUS (Complimentary estate pickup)', 'SAT', 'DFW', 'IAH'],
    flightDurationEst: '1.0 - 2.0 hours (or Free Estate Pickup)',
  },
  FL: {
    stateCode: 'FL',
    stateName: 'Florida',
    flightNannyEst: 460,
    groundVipEst: 620,
    hubAirports: ['MIA', 'MCO', 'TPA', 'FLL'],
    flightDurationEst: '2.5 - 3.5 hours in-cabin',
  },
  IL: {
    stateCode: 'IL',
    stateName: 'Illinois',
    flightNannyEst: 440,
    groundVipEst: 580,
    hubAirports: ['ORD', 'MDW'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  WA: {
    stateCode: 'WA',
    stateName: 'Washington',
    flightNannyEst: 510,
    groundVipEst: 720,
    hubAirports: ['SEA', 'GEG'],
    flightDurationEst: '4.5 - 5.0 hours in-cabin',
  },
  CO: {
    stateCode: 'CO',
    stateName: 'Colorado',
    flightNannyEst: 420,
    groundVipEst: 540,
    hubAirports: ['DEN', 'COS'],
    flightDurationEst: '2.0 - 2.5 hours in-cabin',
  },
  NC: {
    stateCode: 'NC',
    stateName: 'North Carolina',
    flightNannyEst: 450,
    groundVipEst: 590,
    hubAirports: ['CLT', 'RDU'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  GA: {
    stateCode: 'GA',
    stateName: 'Georgia',
    flightNannyEst: 430,
    groundVipEst: 560,
    hubAirports: ['ATL', 'SAV'],
    flightDurationEst: '2.0 - 2.5 hours in-cabin',
  },
  OH: {
    stateCode: 'OH',
    stateName: 'Ohio (Branch Facility)',
    flightNannyEst: 430,
    groundVipEst: 480,
    hubAirports: ['CMH', 'CLE', 'CVG'],
    flightDurationEst: '2.5 hours (or Free Branch Pickup)',
  },
};
