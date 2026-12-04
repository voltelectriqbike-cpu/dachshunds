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
    sire: 'GCH CH Royal Crown Baron von Stauffen',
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
    dam: 'Lady Genevieve of Royal Crown',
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
    dam: 'Royal Crown Greta Garbo',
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
    sire: 'GCH CH Royal Crown Baron von Stauffen',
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
    sire: 'CH Royal Crown Red Monarch of Texas',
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
      'We researched Dachshund breeders nationwide for 8 months before selecting Royal Crown. The level of transparency, genetic testing, and Early Neurological Stimulation is unmatched. When Archie arrived, he slept through his first night without crying once. Our family vet said his spine structure and patellas are the best she has ever inspected.',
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
      'Royal Crown is what all dog breeding should aspire to be. Humane, spacious acreage, zero kennels, and a genuine lifelong bond with their families. The 10-year genetic guarantee gave us complete peace of mind. Finley is the heartbeat of our home.',
  },
];

export const LOCAL_SHIPPING_ORIGIN =
  '4820 Royal Crown Way, Fredericksburg, TX 78624';

export interface StateShippingQuote {
  stateCode: string;
  stateName: string;
  flightNannyEst: number;
  groundVipEst: number;
  groundAvailable?: boolean;
  hubAirports: string[];
  flightDurationEst: string;
}

export const US_STATE_SHIPPING: Record<string, StateShippingQuote> = {
  AL: {
    stateCode: 'AL',
    stateName: 'Alabama',
    flightNannyEst: 420,
    groundVipEst: 520,
    hubAirports: ['BHM', 'HSV', 'MOB'],
    flightDurationEst: '2.0 - 2.5 hours in-cabin',
  },
  AK: {
    stateCode: 'AK',
    stateName: 'Alaska',
    flightNannyEst: 690,
    groundVipEst: 0,
    groundAvailable: false,
    hubAirports: ['ANC', 'FAI', 'JNU'],
    flightDurationEst: '7.5 - 9.0 hours in-cabin',
  },
  AZ: {
    stateCode: 'AZ',
    stateName: 'Arizona',
    flightNannyEst: 430,
    groundVipEst: 540,
    hubAirports: ['PHX', 'TUS'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  AR: {
    stateCode: 'AR',
    stateName: 'Arkansas',
    flightNannyEst: 380,
    groundVipEst: 440,
    hubAirports: ['LIT', 'XNA'],
    flightDurationEst: '1.5 - 2.0 hours in-cabin',
  },
  CA: {
    stateCode: 'CA',
    stateName: 'California',
    flightNannyEst: 475,
    groundVipEst: 650,
    hubAirports: ['LAX', 'SFO', 'SAN', 'SMF'],
    flightDurationEst: '3.5 - 4.5 hours in-cabin',
  },
  CO: {
    stateCode: 'CO',
    stateName: 'Colorado',
    flightNannyEst: 420,
    groundVipEst: 540,
    hubAirports: ['DEN', 'COS'],
    flightDurationEst: '2.0 - 2.5 hours in-cabin',
  },
  CT: {
    stateCode: 'CT',
    stateName: 'Connecticut',
    flightNannyEst: 495,
    groundVipEst: 680,
    hubAirports: ['BDL', 'HVN'],
    flightDurationEst: '3.5 - 4.0 hours in-cabin',
  },
  DE: {
    stateCode: 'DE',
    stateName: 'Delaware',
    flightNannyEst: 485,
    groundVipEst: 660,
    hubAirports: ['ILG', 'PHL (Nearby Hub)'],
    flightDurationEst: '3.5 hours in-cabin',
  },
  DC: {
    stateCode: 'DC',
    stateName: 'District of Columbia',
    flightNannyEst: 475,
    groundVipEst: 640,
    hubAirports: ['DCA', 'IAD', 'BWI'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
  FL: {
    stateCode: 'FL',
    stateName: 'Florida',
    flightNannyEst: 460,
    groundVipEst: 620,
    hubAirports: ['MIA', 'MCO', 'TPA', 'FLL'],
    flightDurationEst: '2.5 - 3.5 hours in-cabin',
  },
  GA: {
    stateCode: 'GA',
    stateName: 'Georgia',
    flightNannyEst: 430,
    groundVipEst: 560,
    hubAirports: ['ATL', 'SAV'],
    flightDurationEst: '2.0 - 2.5 hours in-cabin',
  },
  HI: {
    stateCode: 'HI',
    stateName: 'Hawaii',
    flightNannyEst: 740,
    groundVipEst: 0,
    groundAvailable: false,
    hubAirports: ['HNL', 'OGG', 'KOA'],
    flightDurationEst: '8.0 - 9.5 hours in-cabin',
  },
  ID: {
    stateCode: 'ID',
    stateName: 'Idaho',
    flightNannyEst: 485,
    groundVipEst: 670,
    hubAirports: ['BOI', 'IDA'],
    flightDurationEst: '3.5 - 4.5 hours in-cabin',
  },
  IL: {
    stateCode: 'IL',
    stateName: 'Illinois',
    flightNannyEst: 440,
    groundVipEst: 580,
    hubAirports: ['ORD', 'MDW'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  IN: {
    stateCode: 'IN',
    stateName: 'Indiana',
    flightNannyEst: 440,
    groundVipEst: 560,
    hubAirports: ['IND', 'SBN', 'FWA'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  IA: {
    stateCode: 'IA',
    stateName: 'Iowa',
    flightNannyEst: 445,
    groundVipEst: 560,
    hubAirports: ['DSM', 'CID'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  KS: {
    stateCode: 'KS',
    stateName: 'Kansas',
    flightNannyEst: 395,
    groundVipEst: 480,
    hubAirports: ['ICT', 'MCI (Nearby Hub)'],
    flightDurationEst: '1.5 - 2.5 hours in-cabin',
  },
  KY: {
    stateCode: 'KY',
    stateName: 'Kentucky',
    flightNannyEst: 435,
    groundVipEst: 540,
    hubAirports: ['SDF', 'LEX', 'CVG'],
    flightDurationEst: '2.5 hours in-cabin',
  },
  LA: {
    stateCode: 'LA',
    stateName: 'Louisiana',
    flightNannyEst: 375,
    groundVipEst: 430,
    hubAirports: ['MSY', 'BTR', 'SHV'],
    flightDurationEst: '1.5 hours in-cabin',
  },
  ME: {
    stateCode: 'ME',
    stateName: 'Maine',
    flightNannyEst: 525,
    groundVipEst: 740,
    hubAirports: ['PWM', 'BGR'],
    flightDurationEst: '4.5 - 5.0 hours in-cabin',
  },
  MD: {
    stateCode: 'MD',
    stateName: 'Maryland',
    flightNannyEst: 475,
    groundVipEst: 640,
    hubAirports: ['BWI', 'DCA', 'IAD'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
  MA: {
    stateCode: 'MA',
    stateName: 'Massachusetts',
    flightNannyEst: 505,
    groundVipEst: 700,
    hubAirports: ['BOS', 'ORH'],
    flightDurationEst: '4.0 hours in-cabin',
  },
  MI: {
    stateCode: 'MI',
    stateName: 'Michigan',
    flightNannyEst: 465,
    groundVipEst: 610,
    hubAirports: ['DTW', 'GRR'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
  MN: {
    stateCode: 'MN',
    stateName: 'Minnesota',
    flightNannyEst: 460,
    groundVipEst: 610,
    hubAirports: ['MSP', 'DLH'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  MS: {
    stateCode: 'MS',
    stateName: 'Mississippi',
    flightNannyEst: 400,
    groundVipEst: 480,
    hubAirports: ['JAN', 'GPT'],
    flightDurationEst: '1.5 - 2.0 hours in-cabin',
  },
  MO: {
    stateCode: 'MO',
    stateName: 'Missouri',
    flightNannyEst: 410,
    groundVipEst: 500,
    hubAirports: ['STL', 'MCI', 'SGF'],
    flightDurationEst: '2.0 - 2.5 hours in-cabin',
  },
  MT: {
    stateCode: 'MT',
    stateName: 'Montana',
    flightNannyEst: 505,
    groundVipEst: 690,
    hubAirports: ['BZN', 'BIL', 'MSO'],
    flightDurationEst: '4.0 - 4.5 hours in-cabin',
  },
  NE: {
    stateCode: 'NE',
    stateName: 'Nebraska',
    flightNannyEst: 425,
    groundVipEst: 530,
    hubAirports: ['OMA', 'LNK'],
    flightDurationEst: '2.0 - 2.5 hours in-cabin',
  },
  NV: {
    stateCode: 'NV',
    stateName: 'Nevada',
    flightNannyEst: 455,
    groundVipEst: 600,
    hubAirports: ['LAS', 'RNO'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
  NH: {
    stateCode: 'NH',
    stateName: 'New Hampshire',
    flightNannyEst: 515,
    groundVipEst: 720,
    hubAirports: ['MHT', 'BOS (Nearby Hub)'],
    flightDurationEst: '4.0 - 4.5 hours in-cabin',
  },
  NJ: {
    stateCode: 'NJ',
    stateName: 'New Jersey',
    flightNannyEst: 490,
    groundVipEst: 680,
    hubAirports: ['EWR', 'TTN', 'ACY'],
    flightDurationEst: '3.5 - 4.0 hours in-cabin',
  },
  NM: {
    stateCode: 'NM',
    stateName: 'New Mexico',
    flightNannyEst: 385,
    groundVipEst: 450,
    hubAirports: ['ABQ', 'SAF'],
    flightDurationEst: '1.5 - 2.0 hours in-cabin',
  },
  NY: {
    stateCode: 'NY',
    stateName: 'New York',
    flightNannyEst: 495,
    groundVipEst: 690,
    hubAirports: ['JFK', 'LGA', 'EWR', 'BUF'],
    flightDurationEst: '3.5 - 4.0 hours in-cabin',
  },
  NC: {
    stateCode: 'NC',
    stateName: 'North Carolina',
    flightNannyEst: 450,
    groundVipEst: 590,
    hubAirports: ['CLT', 'RDU'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  ND: {
    stateCode: 'ND',
    stateName: 'North Dakota',
    flightNannyEst: 485,
    groundVipEst: 660,
    hubAirports: ['FAR', 'BIS'],
    flightDurationEst: '3.5 - 4.0 hours in-cabin',
  },
  OH: {
    stateCode: 'OH',
    stateName: 'Ohio (Branch Facility)',
    flightNannyEst: 430,
    groundVipEst: 480,
    hubAirports: ['CMH', 'CLE', 'CVG'],
    flightDurationEst: '2.5 hours (or Estate VIP Pickup: $150 - $250)',
  },
  OK: {
    stateCode: 'OK',
    stateName: 'Oklahoma',
    flightNannyEst: 360,
    groundVipEst: 410,
    hubAirports: ['OKC', 'TUL'],
    flightDurationEst: '1.0 - 1.5 hours in-cabin',
  },
  OR: {
    stateCode: 'OR',
    stateName: 'Oregon',
    flightNannyEst: 510,
    groundVipEst: 710,
    hubAirports: ['PDX', 'EUG'],
    flightDurationEst: '4.0 - 4.5 hours in-cabin',
  },
  PA: {
    stateCode: 'PA',
    stateName: 'Pennsylvania',
    flightNannyEst: 475,
    groundVipEst: 640,
    hubAirports: ['PHL', 'PIT', 'MDT'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
  RI: {
    stateCode: 'RI',
    stateName: 'Rhode Island',
    flightNannyEst: 505,
    groundVipEst: 700,
    hubAirports: ['PVD', 'BOS (Nearby Hub)'],
    flightDurationEst: '4.0 hours in-cabin',
  },
  SC: {
    stateCode: 'SC',
    stateName: 'South Carolina',
    flightNannyEst: 445,
    groundVipEst: 580,
    hubAirports: ['CHS', 'GSP', 'CAE'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  SD: {
    stateCode: 'SD',
    stateName: 'South Dakota',
    flightNannyEst: 470,
    groundVipEst: 620,
    hubAirports: ['FSD', 'RAP'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
  TN: {
    stateCode: 'TN',
    stateName: 'Tennessee',
    flightNannyEst: 415,
    groundVipEst: 510,
    hubAirports: ['BNA', 'MEM', 'TYS'],
    flightDurationEst: '2.0 - 2.5 hours in-cabin',
  },
  TX: {
    stateCode: 'TX',
    stateName: 'Texas (Home State)',
    flightNannyEst: 350,
    groundVipEst: 395,
    hubAirports: ['AUS (Estate VIP Pickup)', 'SAT', 'DFW', 'IAH'],
    flightDurationEst: '1.0 - 2.0 hours (or Estate VIP Pickup: $150 - $250)',
  },
  UT: {
    stateCode: 'UT',
    stateName: 'Utah',
    flightNannyEst: 445,
    groundVipEst: 590,
    hubAirports: ['SLC', 'PVU'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  VT: {
    stateCode: 'VT',
    stateName: 'Vermont',
    flightNannyEst: 520,
    groundVipEst: 730,
    hubAirports: ['BTV'],
    flightDurationEst: '4.0 - 4.5 hours in-cabin',
  },
  VA: {
    stateCode: 'VA',
    stateName: 'Virginia',
    flightNannyEst: 465,
    groundVipEst: 620,
    hubAirports: ['RIC', 'ORF', 'IAD'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
  WA: {
    stateCode: 'WA',
    stateName: 'Washington',
    flightNannyEst: 510,
    groundVipEst: 720,
    hubAirports: ['SEA', 'GEG'],
    flightDurationEst: '4.5 - 5.0 hours in-cabin',
  },
  WV: {
    stateCode: 'WV',
    stateName: 'West Virginia',
    flightNannyEst: 460,
    groundVipEst: 600,
    hubAirports: ['CRW', 'PIT (Nearby Hub)'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
  WI: {
    stateCode: 'WI',
    stateName: 'Wisconsin',
    flightNannyEst: 455,
    groundVipEst: 590,
    hubAirports: ['MKE', 'MSN'],
    flightDurationEst: '2.5 - 3.0 hours in-cabin',
  },
  WY: {
    stateCode: 'WY',
    stateName: 'Wyoming',
    flightNannyEst: 475,
    groundVipEst: 620,
    hubAirports: ['JAC', 'CYS', 'DEN (Nearby Hub)'],
    flightDurationEst: '3.0 - 3.5 hours in-cabin',
  },
};
