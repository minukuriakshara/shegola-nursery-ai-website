export const BUSINESS = {
  name: 'Shegola Nursery',
  phoneDisplay: '+91 9676232700',
  phoneDigits: '919676232700',
  telHref: 'tel:+919676232700',
  email: 'ramreddy.mwa@gmail.com',
  mailtoHref: 'mailto:ramreddy.mwa@gmail.com',
  locationsShort: 'Kurchapalli · Raghunathpally · Station Ghanpur',
  locationsList: [
    {
      title: 'Kurchapalli & Raghunathpally',
      detail: 'Kurchapalli (Village), Raghunathpally (Mandal), Jangaon District – 506252, Telangana',
    },
    {
      title: 'Station Ghanpur',
      detail: 'Station Ghanpur, Jangaon / Warangal District, Telangana',
    },
  ],
};

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.phoneDigits}?text=${encodeURIComponent(message)}`;
}

// Only the images uploaded by the user
export const IMAGES = {
  nurseryBeds: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_10.53.05_AM_d0dcac24.jpeg',
  saplingSpecimen: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_10.53.03_AM_c79065ea.jpeg',
  importedSeeds: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_10.55.44_AM_a558d34c.jpeg',
  nurserySheet: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_10.12.19_AM_24d275ac.jpeg',
};

export const KEY_HIGHLIGHTS = [
  'Grows well on farm, garden, and farmhouse boundaries.',
  'Can be planted as a host plant with Red Sandalwood and Sandalwood.',
  'Needs less water. Watering twice a week is enough in the first 2 years.',
  'Suitable for red soils, rocky/murram soils, and sandy soils.',
  'Animals like cows, goats, and monkeys usually do not eat it.',
  'Takes about 20 to 25 years to grow fully in Telangana soils.',
];

export const GROWING_GUIDE = {
  saplings: [
    'Pick a sunny spot with soil that drains water well.',
    'Dig a 2 × 2 feet pit for each sapling.',
    'Remove the polybag carefully and keep the roots intact.',
    'Water moderately after planting and avoid waterlogging.',
    'Water about twice a week during the first 2 years.',
  ],
  seeds: [
    'Use a light cocopeat potting mix in nursery trays or polybags.',
    'Keep the trays in a warm, bright place.',
    'Keep the cocopeat lightly moist while seeds sprout.',
    'Avoid heavy watering or standing water.',
    'Move seedlings once roots are strong and stems grow firm.',
  ],
};

export const DELIVERY_ROWS = [
  {
    item: 'African Blackwood Saplings',
    area: 'Telangana & Outside Telangana',
    details: 'Packed carefully in nursery polybags. Transport is arranged based on quantity and location.',
  },
  {
    item: 'African Blackwood Seeds',
    area: 'Across India',
    details: 'Minimum order: 500 grams. Dispatch is arranged based on your delivery location.',
  },
];
