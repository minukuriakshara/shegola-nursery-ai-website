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
