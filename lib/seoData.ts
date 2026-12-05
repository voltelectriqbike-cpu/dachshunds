export interface CoatSiloPage {
  slug: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  kicker: string;
  intro: string;
  coatFilter?: 'Smooth' | 'Longhaired' | 'Wirehaired';
  colorKeywords?: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  relatedGuideSlugs: string[];
}

export interface GuideArticle {
  slug: string;
  category: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  readTime: string;
  updatedDate: string;
  intro: string;
  targetKeywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  ctaLinks: {
    label: string;
    href: string;
  }[];
}

export const COAT_SILO_PAGES: CoatSiloPage[] = [
  {
    slug: 'long-haired-dachshund',
    titleTag: 'Longhaired Dachshund Puppies for Sale | Mini & Standard',
    metaDescription:
      'Browse AKC longhaired mini dachshund puppies for sale. Silky coats, calm temperament, OFA & IVDD screened with 10-year health warranty & 50-state delivery.',
    h1: 'Longhaired & Mini Longhaired Dachshund Puppies for Sale',
    kicker: 'Silky Feathering · Gentle Companion Temperament',
    intro:
      'Loved by families searching for a fluffy dachshund or long haired mini doxie, longhaired Dachshunds combine a serene, affectionate personality with flowing feathering along the ears, chest, and tail. Every puppy in our program is AKC-registered and screened for PRA-cord1 and CDDY/IVDD.',
    coatFilter: 'Longhaired',
    sections: [
      {
        heading: 'Why Families Choose Miniature Longhaired Dachshund Puppies',
        body: 'Developed historically by crossing smooth Dachshunds with spaniel and setter lines, the long haired miniature dachshund (or fluffy wiener dog) is renowned for an even-tempered, cuddly disposition. They thrive equally well in family homes and quiet apartments.',
      },
      {
        heading: 'Grooming & Coat Care for Long-Haired Doxies',
        body: 'Longhaired dachshund grooming takes just 10 minutes twice a week with a gentle slicker brush and wide-tooth steel comb behind the ears and feathering. Moderate seasonal shedding stays low with balanced omega-rich nutrition.',
      },
    ],
    relatedGuideSlugs: [
      'dachshund-temperament-shedding-training',
      'dachshund-size-weight-lifespan-guide',
    ],
  },
  {
    slug: 'english-cream-dachshund',
    titleTag: 'English Cream Dachshund Puppies for Sale | UK Lineage',
    metaDescription:
      'Authentic UK-lineage English cream miniature dachshund puppies for sale. Shaded cream & blonde coats, IVDD screened, with 50-state flight nanny delivery.',
    h1: 'English Cream & Blonde Dachshund Puppies for Sale',
    kicker: 'Imported British Bloodlines · Rare Cream Pigmentation',
    intro:
      'Prized for soft champagne, golden blonde, and shaded cream coats, authentic English cream dachshund puppies descend from Champion UK kennel club lines. Our English cream mini dachshunds carry zero dilute dilution faults and feature rich dark eyes and velvety feathering.',
    coatFilter: 'Longhaired',
    colorKeywords: ['English Cream', 'Cream'],
    sections: [
      {
        heading: 'True UK English Cream vs. American Ee Cream',
        body: 'True English Cream miniature dachshund puppies are born darker and lighten gracefully into luminous cream or pale blonde as their adult coat matures, retaining deep dark pigmentation around the nose and eyes.',
      },
      {
        heading: 'Health Clearances & Temperament of Cream Longhaired Dachshunds',
        body: 'English cream long haired dachshunds are celebrated for calm, people-oriented devotion. Every dam and sire passes OFA cardiac, patella, CAER eye, and spinal CDDY screenings prior to pairing.',
      },
    ],
    relatedGuideSlugs: [
      'dachshund-puppy-cost-buying-guide',
      'dachshund-ivdd-health-care-accessories',
    ],
  },
  {
    slug: 'dapple-dachshund',
    titleTag: 'Dapple Dachshund Puppies for Sale | Silver & Chocolate',
    metaDescription:
      'Ethically bred silver dapple and chocolate dapple mini dachshund puppies for sale. Single-dapple only (never double dapple) with full genetic testing.',
    h1: 'Silver & Chocolate Dapple Dachshund Puppies for Sale',
    kicker: 'Artisanal Marbled Coats · Strictly Single-Dapple Genetics',
    intro:
      'Dapple dachshunds (often searched as merle dachshund, speckled wiener dog, or mini dotson dapple) showcase striking swirling silver, chocolate, or red marbling. At Royal Crown Dachshunds, we strictly pair one dapple parent with one solid non-dapple parent—never breeding double dapples—to protect sight and hearing.',
    colorKeywords: ['Dapple'],
    sections: [
      {
        heading: 'Ethical Single-Dapple Breeding Guarantee',
        body: 'Every dapple mini dachshund and long haired dapple miniature dachshund in our nursery is DNA verified for the merle/dapple locus (M allele) before pairing, eliminating double-dapple vision or hearing risks.',
      },
      {
        heading: 'Silver Dapple, Chocolate Dapple & Blue Dapple Varieties',
        body: 'From classic black-and-tan silver dapple puppies with occasional amber or partial blue eyes to warm chocolate dapple coats, our marbled companions receive Puppy Culture socialization from week three.',
      },
    ],
    relatedGuideSlugs: [
      'dachshund-ivdd-health-care-accessories',
      'dachshund-puppy-cost-buying-guide',
    ],
  },
  {
    slug: 'smooth-coat-dachshund',
    titleTag: 'Smooth Coat Dachshund Puppies for Sale | Red & Black/Tan',
    metaDescription:
      'Classic smooth coat mini dachshund puppies for sale in shaded red, black & tan, and chocolate. Low-maintenance coats, 10-year health warranty & USA delivery.',
    h1: 'Smooth Coat Dachshund Puppies for Sale',
    kicker: 'Classic Shorthaired Silhouette · Shaded Red & Black/Tan',
    intro:
      'The smooth haired dachshund—affectionately known as the classic American wiener dog or sausage dog—boasts a sleek, glossy coat that highlights athletic chest and topline conformation. Requiring minimal brushing, smooth coat mini dachshunds are timeless family companions.',
    coatFilter: 'Smooth',
    sections: [
      {
        heading: 'Clear Red, Shaded Red & Black-and-Tan Smooth Lines',
        body: 'Whether you prefer a bright clear red dachshund, mahogany shaded red, or traditional black and tan dachshund, our smooth coat lines maintain balanced proportions and confident, playful personalities.',
      },
      {
        heading: 'Easy Coat Maintenance for Busy Households',
        body: 'A quick weekly wipe with a soft hound glove keeps short haired dachshunds gleaming. Pair with a fitted step-in chest harness and low-incline sofa ramp for lifelong spinal comfort.',
      },
    ],
    relatedGuideSlugs: [
      'dachshund-size-weight-lifespan-guide',
      'dachshund-temperament-shedding-training',
    ],
  },
  {
    slug: 'wirehaired-dachshund',
    titleTag: 'Wirehaired Dachshund Puppies for Sale | Mini & Silky',
    metaDescription:
      'AKC wirehaired mini dachshund puppies for sale in wild boar, wheaten, and red. Expressive eyebrows & beards, low-shedding coats, and 50-state delivery.',
    h1: 'Miniature Wirehaired Dachshund Puppies for Sale',
    kicker: 'Distinguished Whiskers & Expressive Eyebrows · Wild Boar',
    intro:
      'Recognizable by jaunty beards, bushy eyebrows, and weather-resistant double coats, the wire haired dachshund blends terrier-like wit with classic hound loyalty. Our miniature and silky wirehaired dachshunds are low-shedding and thrive in active or urban households.',
    coatFilter: 'Wirehaired',
    sections: [
      {
        heading: 'Wild Boar, Wheaten & Silky Wirehaired Varieties',
        body: 'Wild boar wirehaired dachshunds display grizzled earthy banding over a dense undercoat, while softer silky wirehaired lines require simple hand-stripping or tidy scissor trims a few times each year.',
      },
      {
        heading: 'Clever Temperament & Enrichment Needs',
        body: 'Wirehaired dachshunds love nose-work games, puzzle feeders, and brisk walks. Early recall and crate training during Puppy Culture weeks helps them settle smoothly into family routines.',
      },
    ],
    relatedGuideSlugs: [
      'dachshund-temperament-shedding-training',
      'dachshund-pronunciation-origin-history',
    ],
  },
  {
    slug: 'piebald-dachshund',
    titleTag: 'Piebald & Brindle Dachshund Puppies for Sale | AKC',
    metaDescription:
      'Unique piebald, split-face, and brindle miniature dachshund puppies for sale. DNA-tested genetics, home-raised in Texas & Ohio, shipped nationwide.',
    h1: 'Piebald, Brindle & Split-Face Dachshund Puppies for Sale',
    kicker: 'Distinctive Patched Markings · Zero Double-Dapple Risk',
    intro:
      'Piebald dachshunds feature crisp white bases accented by symmetrical patches of red, black-and-tan, or chocolate—distinct genetically from merle or dapple patterns. Our piebald and brindle litters are DNA-screened and raised inside our family home.',
    colorKeywords: ['Piebald', 'Brindle'],
    sections: [
      {
        heading: 'Piebald vs. Dapple Genetics Explained',
        body: 'Because the piebald gene (S locus) operates independently from the dapple gene, ethically bred piebald wiener dogs carry zero double-dapple sensory risks while displaying bold, one-of-a-kind markings.',
      },
      {
        heading: 'Matching With Upcoming Piebald & Specialty Litters',
        body: 'Piebald and tiger-striped brindle markings appear selectively in planned breedings. Join our priority waitlist to reserve first or second pick on upcoming litters.',
      },
    ],
    relatedGuideSlugs: [
      'dachshund-puppy-cost-buying-guide',
      'dachshund-ivdd-health-care-accessories',
    ],
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'dachshund-pronunciation-origin-history',
    category: 'Breed History & Basics',
    titleTag: 'How to Pronounce Dachshund, Origin & Teckel History',
    metaDescription:
      'Learn how to pronounce and spell Dachshund, what Dachshund means in German, why sausage dogs were bred, and how they became beloved mini companions.',
    h1: 'How to Pronounce Dachshund: Meaning, Origin & Breed History',
    subtitle:
      'Everything behind the German badger hound (“Dackel” / “Teckel”), spelling tips, and why wiener dogs look the way they do.',
    readTime: '4 min read',
    updatedDate: 'December 2026',
    intro:
      'Whether you call them a doxie, wiener dog, sausage dog, or Teckel, the Dachshund is one of the most recognizable breeds on earth—and also one of the most frequently misspelled and mispronounced.',
    targetKeywords: [
      'how to pronounce dachshund',
      'how do you spell dachshund',
      'what were dachshunds bred for',
      'where did the dachshund come from',
      'what does dachshund mean',
      'dachshund teckel dog',
    ],
    sections: [
      {
        heading: 'How Do You Pronounce and Spell Dachshund?',
        paragraphs: [
          'The standard American English pronunciation is "DAKS-hund" (first syllable rhymes with "box", second rhymes with "book" or "hund") or "DASH-hund". In its native Germany, the breed is pronounced "DAKHS-hoont" and is affectionately called Dackel or Teckel.',
          'Common spelling searches include "daschund", "dachsund", "dotson", "dautson", or "doxin"—all referring to the official spelling: D-A-C-H-S-H-U-N-D.',
        ],
        bullets: [
          'Dachs = Badger in German',
          'Hund = Dog / Hound in German',
          'Literal translation: "Badger Dog"',
        ],
      },
      {
        heading: 'What Were Dachshunds Originally Bred For?',
        paragraphs: [
          'Developed in Germany over 300 years ago, standard Dachshunds (16–32 lbs) were bred to track scent trails and flush European badgers from underground dens. Their long, low chassis, broad paddle-like front paws, and deep chest gave them extraordinary stamina and courage underground.',
          'Later, breeders developed the Miniature Dachshund (8–11 lbs) and smaller European Rabbit Dachshund (Kaninchen) to hunt smaller burrow game—and today those keen minds and loyal hearts make unmatched family companions.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a wiener dog or sausage dog the same breed as a Dachshund?',
        answer:
          'Yes! "Wiener dog", "weenie dog", "sausage dog", and "doxie" are affectionate nicknames for the purebred Dachshund (German: Dackel or Teckel).',
      },
      {
        question: 'Where did the Dachshund originate?',
        answer:
          'Dachshunds originated in Germany between the 15th and 17th centuries, refined by German foresters into Smooth, Longhaired, and Wirehaired varieties recognized by the AKC in 1885.',
      },
    ],
    ctaLinks: [
      { label: 'Browse AKC Dachshund Puppies for Sale', href: '/puppies' },
      { label: 'Explore Smooth Coat Lineage', href: '/coats/smooth-coat-dachshund' },
    ],
  },
  {
    slug: 'dachshund-size-weight-lifespan-guide',
    category: 'Size & Lifespan',
    titleTag: 'Mini vs Standard Dachshund Size, Weight & Lifespan Guide',
    metaDescription:
      'Compare miniature vs standard dachshund size, adult weight chart, growth timeline, and average lifespan (12–16 years) to choose the right puppy.',
    h1: 'Miniature vs. Standard Dachshund: Size, Weight & Lifespan Guide',
    subtitle:
      'Adult weight expectations, when miniature dachshunds stop growing, and why ethical breeding supports a 12 to 16+ year lifespan.',
    readTime: '5 min read',
    updatedDate: 'December 2026',
    intro:
      'One of the first questions future owners ask is how big miniature dachshunds get compared to standard lines—and how long a well-bred wiener dog lives.',
    targetKeywords: [
      'mini vs standard dachshund',
      'how big do mini dachshunds get',
      'how long do dachshunds live',
      'how much should a miniature dachshund weigh',
      'when do mini dachshunds stop growing',
      'teacup dachshund',
    ],
    sections: [
      {
        heading: 'Miniature vs. Standard Dachshund Size Chart',
        paragraphs: [
          'The American Kennel Club (AKC) divides Dachshunds into two official size divisions weighed at 12 months of age: Miniature (11 pounds and under) and Standard (typically 16 to 32 pounds).',
          'Avoid breeders marketing unethically undersized "teacup" or "micro" dachshunds under 6 pounds, as extreme dwarfing compromises bone density and organ resilience. Healthy Miniature Dachshunds naturally mature between 8 and 11 pounds.',
        ],
        bullets: [
          'Miniature Dachshund: 8–11 lbs adult weight, ~5–6 inches tall at shoulder',
          'Tweenie (In-between): 12–15 lbs adult weight',
          'Standard Dachshund: 16–32 lbs adult weight, ~8–9 inches tall at shoulder',
        ],
      },
      {
        heading: 'When Do Mini Dachshunds Stop Growing & How Long Do They Live?',
        paragraphs: [
          'Most miniature dachshund puppies reach their near-adult height and length between 8 and 10 months of age, with chest depth and muscle filling out through 12 to 14 months.',
          'With genetic screening, clean teeth, lean body weight, and spinal protection, Dachshunds are among the longest-living dog breeds—averaging 12 to 16 years, with many healthy companions thriving to 17 or 18 years.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long do Miniature Dachshunds live?',
        answer:
          'Miniature Dachshunds typically live 12 to 16 years when bred from health-tested parents, kept at a lean weight, and protected from repetitive high-impact jumping.',
      },
      {
        question: 'How much should an adult Miniature Dachshund weigh?',
        answer:
          'According to the AKC breed standard, a Miniature Dachshund should weigh 11 pounds or under at maturity—most healthy adult Miniatures sit comfortably between 8.5 and 11 pounds.',
      },
    ],
    ctaLinks: [
      { label: 'Shop Miniature Dachshund Puppies', href: '/puppies?size=Miniature' },
      { label: 'Read Our IVDD & Spinal Care Guide', href: '/guides/dachshund-ivdd-health-care-accessories' },
    ],
  },
  {
    slug: 'dachshund-temperament-shedding-training',
    category: 'Training & Lifestyle',
    titleTag: 'Dachshund Temperament, Shedding & Potty Training Guide',
    metaDescription:
      'Are dachshunds hypoallergenic, good with kids, or hard to potty train? Honest breeder answers on shedding across all 3 coats and positive training.',
    h1: 'Dachshund Temperament, Shedding & Potty Training Tips',
    subtitle:
      'Coat-by-coat shedding breakdown, family & kid compatibility, and proven crate & potty training routines for clever hound minds.',
    readTime: '5 min read',
    updatedDate: 'December 2026',
    intro:
      'Dachshunds pack big-dog charisma into a portable lap companion. Understanding their hound instincts and coat differences makes first-year training joyful and predictable.',
    targetKeywords: [
      'do dachshunds shed',
      'are dachshunds hypoallergenic',
      'how to potty train a dachshund',
      'are dachshunds good with kids',
      'dachshund temperament',
    ],
    sections: [
      {
        heading: 'Do Dachshunds Shed & Are They Hypoallergenic?',
        paragraphs: [
          'No Dachshund coat is 100% hypoallergenic, as all dogs produce trace dander. However, all three coat varieties are light-to-moderate shedders compared to heavy double-coated breeds.',
          'Wirehaired Dachshunds shed the least (making them popular for mild-allergy homes), Smooth coats release short hairs cleanly with a weekly rubber brush, and Longhaired coats shed softly in feathery tufts that catch easily on a slicker brush before hitting furniture.',
        ],
      },
      {
        heading: 'How to Potty Train a Stubborn Miniature Dachshund',
        paragraphs: [
          'Dachshunds are highly intelligent scent hounds—which means they respond enthusiastically to high-value tiny freeze-dried liver rewards and warm, covered outdoor potty spots (especially in rain or cold weather).',
          'Because we begin Puppy Culture litterbox/turf training at 3.5 weeks, Royal Crown puppies arrive pre-conditioned to keep their sleeping crate clean and walk directly to grass or turf pads.',
        ],
        bullets: [
          'Take puppies out immediately upon waking, after meals, and after play.',
          'Reward within 2 seconds outdoors—never scold accidents indoors.',
          'Supervise gentle interactions with younger children so the puppy’s back is always supported.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are Miniature Dachshunds good apartment and family dogs?',
        answer:
          'Yes! Their compact 8–11 lb size fits apartments effortlessly, and moderate daily walks plus indoor scent games satisfy their energy while keeping them affectionate and calm indoors.',
      },
      {
        question: 'Which Dachshund coat sheds the least?',
        answer:
          'Wirehaired Dachshunds generally shed the least, followed by Longhaired coats (which require simple weekly brushing), and Smooth coats.',
      },
    ],
    ctaLinks: [
      { label: 'Explore Longhaired Mini Puppies', href: '/coats/long-haired-dachshund' },
      { label: 'See Our Adoption Enrichment Program', href: '/adoption' },
    ],
  },
  {
    slug: 'dachshund-ivdd-health-care-accessories',
    category: 'Health, IVDD & Gear',
    titleTag: 'Preventing IVDD in Dachshunds: Harnesses, Ramps & Diet',
    metaDescription:
      'What is IVDD in dachshunds and how do you prevent back injuries? Breeder checklist covering ramps, best harnesses, how to hold a doxie, and joint diet.',
    h1: 'Preventing IVDD in Dachshunds: Harnesses, Ramps & Lifting Guide',
    subtitle:
      'Protecting your Dachshund’s spine through genetic CDDY screening, ergonomic gear, proper two-hand lifting, and lean nutrition.',
    readTime: '6 min read',
    updatedDate: 'December 2026',
    intro:
      'Intervertebral Disc Disease (IVDD) is the primary orthopedic concern associated with elongated breeds. Thankfully, responsible genetic pairing paired with simple everyday habits dramatically reduces spinal strain.',
    targetKeywords: [
      'what is ivdd in dachshunds',
      'how to prevent ivdd in dachshunds',
      'how to hold a dachshund',
      'best dachshund harness',
      'dachshund stairs ramp',
      'best dog food for dachshunds',
    ],
    sections: [
      {
        heading: 'How Genetic Screening & Everyday Ramps Protect the Spine',
        paragraphs: [
          'Every Royal Crown parent undergoes DNA screening for CDDY/CDPA markers alongside orthopedic evaluation for strong toplines. At home, your #1 preventative tool is a wide, non-slip foam or carpeted dog ramp placed beside sofas and beds.',
          'Avoid tall open-step stairs where miniature paws can slip; gentle low-incline ramps encourage your puppy to glide up and down smoothly without compressing thoracic or lumbar discs.',
        ],
      },
      {
        heading: 'How to Hold a Dachshund & Choose the Best Harness & Food',
        paragraphs: [
          'Never lift a Dachshund under the front armpits alone. Slide one hand securely beneath the chest behind the front legs and your second hand underneath the hindquarters so the entire spine remains level and parallel to the floor.',
          'On walks, skip neck-collar leashes and select a soft, Y-front or step-in chest harness that distributes pressure across the sternum. Pair daily exercise with high-protein, joint-supportive nutrition (such as Royal Canin Dachshund formula or omega-3/chondroitin diets) to maintain a visible tucked waistline.',
        ],
        bullets: [
          'Essential Gear: Low-incline non-slip ramp + Y-front step-in harness',
          'Coat Grooming: Gentle slicker brush for longhaired ear feathering',
          'Body Condition: Keep ribs easily felt beneath a light coat—never overweight',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a harness or collar better for a Miniature Dachshund?',
        answer:
          'A properly fitted chest harness (Y-front or step-in) is strongly preferred over attaching a leash to a collar, as it prevents cervical spine pressure if your puppy pulls.',
      },
      {
        question: 'Are stairs bad for Dachshunds?',
        answer:
          'Repeatedly running up and down full-size human staircases or jumping off couches stresses spinal discs. Low-incline pet ramps and carrying your puppy on full flights protect their back.',
      },
    ],
    ctaLinks: [
      { label: 'Review Our 10-Year Genetic Warranty', href: '/about' },
      { label: 'View Health-Screened Puppies for Sale', href: '/puppies' },
    ],
  },
  {
    slug: 'dachshund-puppy-cost-buying-guide',
    category: 'Pricing & Buying Guide',
    titleTag: 'How Much Do Dachshund Puppies Cost? Ethical Breeder Guide',
    metaDescription:
      'How much is a miniature dachshund puppy in 2026–2027? Breakdown of AKC breeder pricing, English Cream/Dapple tiers, health tests, and avoiding scams.',
    h1: 'How Much Do Miniature Dachshund Puppies Cost? (Breeder Pricing Guide)',
    subtitle:
      'Understanding ethical AKC breeder pricing, what a $500 deposit includes, and why cheap unclassified listings carry hidden veterinary risks.',
    readTime: '4 min read',
    updatedDate: 'December 2026',
    intro:
      'Families comparing "how much are miniature dachshund puppies" often see dramatic price differences online. Knowing what drives ethical preservation pricing protects both your heart and your wallet.',
    targetKeywords: [
      'how much are dachshund puppies',
      'miniature dachshund price',
      'dachshund dog price',
      'price of wiener dogs',
      'reputable mini dachshund breeders',
      'akc registered dachshund breeders',
    ],
    sections: [
      {
        heading: 'Typical Cost of an AKC Miniature Dachshund Puppy',
        paragraphs: [
          'From a USDA-licensed, health-tested AKC preservation breeder in the United States, well-socialized Miniature Dachshund puppies typically range from $2,800 to $4,200 depending on pedigree, coat variety (Smooth, Wirehaired, or English Cream Longhaired), and genetics.',
          'Suspiciously cheap "$300 dachshund puppies" ads almost always signal backyard breeding without OFA/IVDD screening—or outright online deposit scams.',
        ],
        bullets: [
          'OFA Cardiac, Patella, CAER Eye & DNA Genetic Panels on both parents',
          '10-Year Written Hereditary & IVDD Warranty',
          'Age-appropriate vaccinations, ISO microchip & interstate vet certificate',
          'Optional In-Cabin Flight Nanny ($350–$740) or Estate VIP Pickup ($150–$250)',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why are English Cream and Single-Dapple Dachshunds priced slightly higher?',
        answer:
          'Authentic UK-lineage English Cream and DNA-verified single-dapple pairings involve imported champion pedigrees and additional coat-locus and genetic health testing to guarantee sound traits.',
      },
      {
        question: 'Should I adopt from a Dachshund rescue or buy from a breeder?',
        answer:
          'Regional rescues (such as Texas, Florida, Ohio, or Midwest Dachshund rescues) are wonderful for adult rehoming, while families seeking early socialization, documented 3-generation pedigrees, and a 10-year genetic warranty choose preservation breeders.',
      },
    ],
    ctaLinks: [
      { label: 'See Current Puppies & Pricing', href: '/puppies' },
      { label: 'Reserve a Puppy ($500 Deposit)', href: '/reserve' },
    ],
  },
];
