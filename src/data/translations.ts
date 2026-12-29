export type Language = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'mr';

export interface LanguageOption {
  code: Language;
  nativeLabel: string;
  englishName: string;
  speechLang: string;
  voiceMatch: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishName: 'English', speechLang: 'en-IN', voiceMatch: 'english' },
  { code: 'te', nativeLabel: 'తెలుగు', englishName: 'Telugu', speechLang: 'te-IN', voiceMatch: 'telugu' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishName: 'Hindi', speechLang: 'hi-IN', voiceMatch: 'hindi' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishName: 'Tamil', speechLang: 'ta-IN', voiceMatch: 'tamil' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', englishName: 'Kannada', speechLang: 'kn-IN', voiceMatch: 'kannada' },
  { code: 'mr', nativeLabel: 'मराठी', englishName: 'Marathi', speechLang: 'mr-IN', voiceMatch: 'marathi' },
];

export interface SiteContent {
  nav: {
    home: string;
    products: string;
    about: string;
    growingGuide: string;
    delivery: string;
    contact: string;
    whatsapp: string;
    orderWhatsapp: string;
    openMenu: string;
    closeMenu: string;
  };
  audio: {
    listen: string;
    stop: string;
    unsupported: string;
    noVoice: string;
  };
  hero: {
    locationLine: string;
    title: string;
    description: string;
    orderWhatsapp: string;
    viewProducts: string;
    statSaplingsLabel: string;
    statSaplingsValue: string;
    statSeedsLabel: string;
    statSeedsValue: string;
    statPhoneLabel: string;
    whatsappMessage: string;
    speakText: string;
  };
  products: {
    heading: string;
    subtitle: string;
    transportNote: string;
    saplings: {
      title: string;
      price: string;
      unit: string;
      points: string[];
      button: string;
      imageAlt: string;
      whatsappMessage: string;
      speakText: string;
    };
    seeds: {
      title: string;
      price: string;
      unit: string;
      points: string[];
      button: string;
      imageAlt: string;
      whatsappMessage: string;
      speakText: string;
    };
  };
  about: {
    heading: string;
    paragraph1: string;
    paragraph2: string;
    whyHeading: string;
    highlights: string[];
    locations: {
      title: string;
      detail: string;
    }[];
    sheetButton: string;
    sheetTitle: string;
    sheetClose: string;
    sheetAlt: string;
    imageAlt: string;
    speakText: string;
  };
  growingGuide: {
    heading: string;
    subtitle: string;
    saplingsTitle: string;
    saplingsSteps: string[];
    saplingsSpeakText: string;
    seedsTitle: string;
    seedsSteps: string[];
    seedsSpeakText: string;
  };
  delivery: {
    heading: string;
    description: string;
    tableItem: string;
    tableArea: string;
    tableDetails: string;
    rows: {
      item: string;
      area: string;
      details: string;
    }[];
    note: string;
    button: string;
    whatsappMessage: string;
    speakText: string;
  };
  contact: {
    heading: string;
    description: string;
    orderWhatsapp: string;
    callNow: string;
    whatsappPhoneLabel: string;
    emailLabel: string;
    locationsLabel: string;
    whatsappMessage: string;
    speakText: string;
  };
  footer: {
    locationLine: string;
    rights: string;
  };
  floatingWhatsappLabel: string;
}

export const TRANSLATIONS: Record<Language, SiteContent> = {
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      about: 'About Us',
      growingGuide: 'Growing Guide',
      delivery: 'Delivery',
      contact: 'Contact',
      whatsapp: 'WhatsApp Us',
      orderWhatsapp: 'Order on WhatsApp',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    audio: {
      listen: 'Play',
      stop: 'Stop',
      unsupported: 'Audio reading is not supported in this browser.',
      noVoice: 'No English voice found on this device. Please check your device speech settings.',
    },
    hero: {
      locationLine: 'Kurchapalli · Raghunathpally · Station Ghanpur · Telangana',
      title: 'African Blackwood Saplings & Seeds',
      description:
        'Shegola Nursery grows strong African Blackwood (Dalbergia melanoxylon) saplings and supplies imported-quality seeds from Telangana. Contact us on WhatsApp to check stock and order.',
      orderWhatsapp: 'Order on WhatsApp',
      viewProducts: 'View Products',
      statSaplingsLabel: 'Saplings',
      statSaplingsValue: 'Starting at ₹300 / plant',
      statSeedsLabel: 'Imported Seeds',
      statSeedsValue: '₹50 / gram',
      statPhoneLabel: 'WhatsApp & Call',
      whatsappMessage:
        'Hello Shegola Nursery, I would like to order African Blackwood saplings or seeds.',
      speakText:
        'Shegola Nursery. African Blackwood Saplings and Seeds. Shegola Nursery grows strong African Blackwood saplings and supplies imported-quality seeds from Telangana. Contact us on WhatsApp to check stock and order. Saplings starting at 300 rupees per plant. Imported seeds at 50 rupees per gram.',
    },
    products: {
      heading: 'Our Products',
      subtitle:
        'Message us on WhatsApp with the quantity you need and your city to confirm stock and delivery.',
      transportNote: 'Transportation charges are extra and depend on location.',
      saplings: {
        title: 'African Blackwood Saplings',
        price: 'From ₹300',
        unit: '/ plant',
        points: [
          'Standard height is approximately 1.5 feet.',
          'Taller plants are available. Prices vary for taller plants.',
          'Grown in sturdy polybags, ready for planting.',
        ],
        button: 'Enquire for Saplings',
        imageAlt: 'African Blackwood sapling in a black nursery polybag',
        whatsappMessage:
          'Hello Shegola Nursery, I would like to enquire about African Blackwood saplings. Please share available heights, pricing, and delivery details.',
        speakText:
          'African Blackwood Saplings, starting from 300 rupees per plant. Standard height is approximately 1.5 feet. Taller plants are available, and prices vary for taller plants. Grown in sturdy polybags, ready for planting. Transportation charges are extra and depend on location.',
      },
      seeds: {
        title: 'African Blackwood Seeds',
        price: '₹50',
        unit: '/ gram',
        points: [
          'Imported seed quality.',
          'Minimum order quantity: 500 grams.',
          'Good for nurseries and farms growing seedlings.',
        ],
        button: 'Enquire for Seeds',
        imageAlt: 'Imported dried African Blackwood seeds',
        whatsappMessage:
          'Hello Shegola Nursery, I would like to enquire about imported African Blackwood seeds (₹50 per gram). Please share availability and delivery details.',
        speakText:
          'African Blackwood Seeds, 50 rupees per gram. Imported seed quality. Minimum order quantity is 500 grams. Good for nurseries and farms growing seedlings. Transportation charges are extra and depend on location.',
      },
    },
    about: {
      heading: 'About Us',
      paragraph1:
        'Shegola Nursery grows healthy African Blackwood saplings and supplies imported-quality seeds for farmers, landowners, and plant lovers. Our plants are raised carefully to suit Telangana’s climate.',
      paragraph2:
        'All orders are taken directly on WhatsApp, phone, or email. Just tell us how many saplings or grams of seeds you need and your delivery location.',
      whyHeading: 'Why Grow African Blackwood?',
      highlights: [
        'Grows well on farm, garden, and farmhouse boundaries.',
        'Can be planted as a host plant with Red Sandalwood and Sandalwood.',
        'Needs less water. Watering twice a week is enough in the first 2 years.',
        'Suitable for red soils, rocky/murram soils, and sandy soils.',
        'Animals like cows, goats, and monkeys usually do not eat it.',
        'Takes about 20 to 25 years to grow fully in Telangana soils.',
      ],
      locations: [
        {
          title: 'Kurchapalli & Raghunathpally',
          detail: 'Kurchapalli (Village), Raghunathpally (Mandal), Jangaon District – 506252, Telangana',
        },
        {
          title: 'Station Ghanpur',
          detail: 'Station Ghanpur, Jangaon / Warangal District, Telangana',
        },
      ],
      sheetButton: 'View Nursery Details Sheet',
      sheetTitle: 'Shegola Nursery Details',
      sheetClose: 'Close details sheet',
      sheetAlt: 'Shegola Nursery details sheet with African Blackwood benefits and contact number',
      imageAlt: 'Rows of young African Blackwood saplings at Shegola Nursery',
      speakText:
        'About Us. Shegola Nursery grows healthy African Blackwood saplings and supplies imported-quality seeds for farmers, landowners, and plant lovers. Our plants are raised carefully to suit Telangana climate. Why grow African Blackwood? Grows well on farm, garden, and farmhouse boundaries. Can be planted as a host plant with Red Sandalwood and Sandalwood. Needs less water; watering twice a week is enough in the first 2 years. Suitable for red soils, rocky or murram soils, and sandy soils. Animals like cows, goats, and monkeys usually do not eat it. Takes about 20 to 25 years to grow fully in Telangana soils.',
    },
    growingGuide: {
      heading: 'Growing Guide',
      subtitle: 'Simple steps to plant and care for African Blackwood saplings and seeds.',
      saplingsTitle: 'Planting Saplings',
      saplingsSteps: [
        'Pick a sunny spot with soil that drains water well.',
        'Dig a 2 × 2 feet pit for each sapling.',
        'Remove the polybag carefully and keep the roots intact.',
        'Water moderately after planting and avoid waterlogging.',
        'Water about twice a week during the first 2 years.',
      ],
      saplingsSpeakText:
        'Planting Saplings. Step 1: Pick a sunny spot with soil that drains water well. Step 2: Dig a 2 by 2 feet pit for each sapling. Step 3: Remove the polybag carefully and keep the roots intact. Step 4: Water moderately after planting and avoid waterlogging. Step 5: Water about twice a week during the first 2 years.',
      seedsTitle: 'Starting from Seeds',
      seedsSteps: [
        'Use a light cocopeat potting mix in nursery trays or polybags.',
        'Keep the trays in a warm, bright place.',
        'Keep the cocopeat lightly moist while seeds sprout.',
        'Avoid heavy watering or standing water.',
        'Move seedlings once roots are strong and stems grow firm.',
      ],
      seedsSpeakText:
        'Starting from Seeds. Step 1: Use a light cocopeat potting mix in nursery trays or polybags. Step 2: Keep the trays in a warm, bright place. Step 3: Keep the cocopeat lightly moist while seeds sprout. Step 4: Avoid heavy watering or standing water. Step 5: Move seedlings once roots are strong and stems grow firm.',
    },
    delivery: {
      heading: 'Delivery Information',
      description:
        'Delivery is available to different locations. Transportation charges depend on the destination and delivery requirements. Contact us for details.',
      tableItem: 'Item',
      tableArea: 'Area',
      tableDetails: 'Dispatch & Transport',
      rows: [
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
      ],
      note: 'Send your city or pin code and order quantity on WhatsApp so we can share the transport details before you confirm.',
      button: 'Ask Delivery Charges',
      whatsappMessage:
        'Hello Shegola Nursery, I would like to know the delivery details and transport charges for my location.',
      speakText:
        'Delivery Information. Delivery is available to different locations. Transportation charges depend on the destination and delivery requirements. Contact us for details.',
    },
    contact: {
      heading: 'Contact Us',
      description:
        'Message us directly on WhatsApp, call us, or send an email to check stock, prices for taller plants, and delivery details.',
      orderWhatsapp: 'Order on WhatsApp',
      callNow: 'Call Now',
      whatsappPhoneLabel: 'WhatsApp & Phone',
      emailLabel: 'Email',
      locationsLabel: 'Locations',
      whatsappMessage:
        'Hello Shegola Nursery, I would like to ask about African Blackwood saplings and seeds.',
      speakText:
        'Contact Shegola Nursery. Message us directly on WhatsApp, call us, or send an email to check stock, prices for taller plants, and delivery details. Phone and WhatsApp number is 9 6 7 6 2 3 2 7 0 0.',
    },
    footer: {
      locationLine: 'Kurchapalli · Raghunathpally · Station Ghanpur, Telangana',
      rights: 'All rights reserved.',
    },
    floatingWhatsappLabel: 'Message Shegola Nursery on WhatsApp',
  },
  te: {
    nav: {
      home: 'హోమ్',
      products: 'ఉత్పత్తులు',
      about: 'మా గురించి',
      growingGuide: 'పెంపకం విధానం',
      delivery: 'డెలివరీ',
      contact: 'సంప్రదించండి',
      whatsapp: 'వాట్సాప్ చేయండి',
      orderWhatsapp: 'వాట్సాప్‌లో ఆర్డర్ చేయండి',
      openMenu: 'మెనూ తెరవండి',
      closeMenu: 'మెనూ మూయండి',
    },
    audio: {
      listen: 'వినండి',
      stop: 'ఆపండి',
      unsupported: 'ఈ బ్రౌజర్‌లో ఆడియో చదవడం సపోర్ట్ చేయడం లేదు.',
      noVoice: 'ఈ పరికరంలో తెలుగు వాయిస్ లేదు. దయచేసి సెట్టింగ్స్‌లో తెలుగు వాయిస్ ఇన్‌స్టాల్ చేయండి.',
    },
    hero: {
      locationLine: 'కుర్చపల్లి · రఘునాథపల్లి · స్టేషన్ ఘన్‌పూర్ · తెలంగాణ',
      title: 'ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు మరియు విత్తనాలు',
      description:
        'షెగోలా నర్సరీ తెలంగాణలో నాణ్యమైన ఆఫ్రికన్ బ్లాక్‌వుడ్ (Dalbergia melanoxylon) మొక్కలను పెంచుతుంది మరియు దిగుమతి నాణ్యత గల విత్తనాలను అందిస్తుంది. స్టాక్ మరియు ఆర్డర్ కోసం వాట్సాప్‌లో సంప్రదించండి.',
      orderWhatsapp: 'వాట్సాప్‌లో ఆర్డర్ చేయండి',
      viewProducts: 'ఉత్పత్తులు చూడండి',
      statSaplingsLabel: 'మొక్కలు',
      statSaplingsValue: 'మొక్కకు ₹300 నుండి ప్రారంభం',
      statSeedsLabel: 'దిగుమతి విత్తనాలు',
      statSeedsValue: 'గ్రాముకు ₹50',
      statPhoneLabel: 'వాట్సాప్ & కాల్',
      whatsappMessage:
        'నమస్కారం షెగోలా నర్సరీ, నేను ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు లేదా విత్తనాలను ఆర్డర్ చేయాలనుకుంటున్నాను.',
      speakText:
        'షెగోలా నర్సరీ. ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు మరియు విత్తనాలు. షెగోలా నర్సరీ తెలంగాణలో నాణ్యమైన ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలను పెంచుతుంది మరియు దిగుమతి నాణ్యత గల విత్తనాలను అందిస్తుంది. మొక్కల ధర 300 రూపాయల నుండి ప్రారంభం. విత్తనాలు గ్రాముకు 50 రూపాయలు.',
    },
    products: {
      heading: 'మా ఉత్పత్తులు',
      subtitle:
        'స్టాక్ మరియు డెలివరీ వివరాలు తెలుసుకోవడానికి మీకు కావలసిన సంఖ్య మరియు ఊరి పేరును వాట్సాప్‌లో పంపండి.',
      transportNote: 'రవాణా ఛార్జీలు అదనంగా ఉంటాయి, మీ ప్రదేశాన్ని బట్టి మారుతాయి.',
      saplings: {
        title: 'ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు',
        price: '₹300 నుండి',
        unit: '/ మొక్క',
        points: [
          'సాధారణ ఎత్తు సుమారు 1.5 అడుగులు ఉంటుంది.',
          'పెద్ద ఎత్తు గల మొక్కలు కూడా అందుబాటులో ఉన్నాయి. ఎత్తును బట్టి ధర మారుతుంది.',
          'బలమైన పాలీబ్యాగులలో నాటడానికి సిద్ధంగా ఉంటాయి.',
        ],
        button: 'మొక్కల కోసం సంప్రదించండి',
        imageAlt: 'నల్ల పాలీబ్యాగ్‌లో ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్క',
        whatsappMessage:
          'నమస్కారం షెగోలా నర్సరీ, నాకు ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కల గురించి వివరాలు కావాలి. దయచేసి ఎత్తులు, ధరలు మరియు డెలివరీ వివరాలు చెప్పండి.',
        speakText:
          'ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు, మొక్కకు 300 రూపాయల నుండి ప్రారంభం. సాధారణ ఎత్తు సుమారు 1.5 అడుగులు. పెద్ద ఎత్తు గల మొక్కలు కూడా అందుబాటులో ఉన్నాయి, ఎత్తును బట్టి ధర మారుతుంది.',
      },
      seeds: {
        title: 'ఆఫ్రికన్ బ్లాక్‌వుడ్ విత్తనాలు',
        price: '₹50',
        unit: '/ గ్రాము',
        points: [
          'దిగుమతి నాణ్యత గల విత్తనాలు.',
          'కనీస ఆర్డర్: 500 గ్రాములు.',
          'మొక్కలు పెంచే నర్సరీలు మరియు రైతులకు అనుకూలం.',
        ],
        button: 'విత్తనాల కోసం సంప్రదించండి',
        imageAlt: 'దిగుమతి చేసిన ఆఫ్రికన్ బ్లాక్‌వుడ్ విత్తనాలు',
        whatsappMessage:
          'నమస్కారం షెగోలా నర్సరీ, నాకు దిగుమతి ఆఫ్రికన్ బ్లాక్‌వుడ్ విత్తనాలు (గ్రాముకు ₹50) గురించి వివరాలు కావాలి. దయచేసి స్టాక్ మరియు డెలివరీ వివరాలు చెప్పండి.',
        speakText:
          'ఆఫ్రికన్ బ్లాక్‌వుడ్ విత్తనాలు, గ్రాముకు 50 రూపాయలు. దిగుమతి నాణ్యత గల విత్తనాలు. కనీస ఆర్డర్ 500 గ్రాములు.',
      },
    },
    about: {
      heading: 'మా గురించి',
      paragraph1:
        'షెగోలా నర్సరీ రైతులు, భూ యజమానులు మరియు మొక్కల ప్రేమికుల కోసం ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలను పెంచుతుంది మరియు దిగుమతి నాణ్యత గల విత్తనాలను అందిస్తుంది. మా మొక్కలను తెలంగాణ వాతావరణానికి అనుగుణంగా జాగ్రత్తగా పెంచుతాము.',
      paragraph2:
        'అన్ని ఆర్డర్లు నేరుగా వాట్సాప్, ఫోన్ లేదా ఇమెయిల్ ద్వారా తీసుకుంటాము. మీకు కావలసిన మొక్కల సంఖ్య లేదా విత్తనాల బరువు మరియు డెలివరీ ప్రదేశాన్ని మాకు తెలియజేయండి.',
      whyHeading: 'ఆఫ్రికన్ బ్లాక్‌వుడ్ ఎందుకు పెంచాలి?',
      highlights: [
        'పొలం, తోట మరియు ఫామ్‌హౌస్ సరిహద్దుల్లో పెంచడానికి చాలా అనుకూలం.',
        'ఎర్రచందనం మరియు చందనం తోటల్లో హోస్ట్ మొక్కగా కూడా నాటవచ్చు.',
        'నీరు తక్కువ అవసరం. మొదటి 2 సంవత్సరాలలో వారానికి రెండుసార్లు నీరు పోస్తే సరిపోతుంది.',
        'ఎర్ర నేలలు, రాతి లేదా మొరం నేలలు మరియు ఇసుక నేలలకు కూడా అనుకూలం.',
        'ఆవులు, మేకలు మరియు కోతుల వంటి జంతువులు సాధారణంగా దీనిని తినవు.',
        'తెలంగాణ నేలల్లో పూర్తిగా పెరగడానికి సుమారు 20 నుండి 25 సంవత్సరాలు పడుతుంది.',
      ],
      locations: [
        {
          title: 'కుర్చపల్లి & రఘునాథపల్లి',
          detail: 'కుర్చపల్లి (గ్రామం), రఘునాథపల్లి (మండలం), జనగాం జిల్లా – 506252, తెలంగాణ',
        },
        {
          title: 'స్టేషన్ ఘన్‌పూర్',
          detail: 'స్టేషన్ ఘన్‌పూర్, జనగాం / వరంగల్ జిల్లా, తెలంగాణ',
        },
      ],
      sheetButton: 'నర్సరీ వివరాల పత్రం చూడండి',
      sheetTitle: 'షెగోలా నర్సరీ వివరాలు',
      sheetClose: 'వివరాల పత్రం మూయండి',
      sheetAlt: 'ఆఫ్రికన్ బ్లాక్‌వుడ్ ప్రయోజనాలు మరియు సంప్రదింపు నంబర్‌తో షెగోలా నర్సరీ వివరాల పత్రం',
      imageAlt: 'షెగోలా నర్సరీలో పెరుగుతున్న ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు',
      speakText:
        'మా గురించి. షెగోలా నర్సరీ రైతులు మరియు మొక్కల ప్రేమికుల కోసం ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలను పెంచుతుంది మరియు దిగుమతి విత్తనాలను అందిస్తుంది. పొలం సరిహద్దుల్లో పెంచడానికి అనుకూలం. నీరు తక్కువ అవసరం. ఎర్ర, రాతి మరియు ఇసుక నేలల్లో పెరుగుతుంది. ఆవులు, మేకలు మరియు కోతులు దీనిని తినవు.',
    },
    growingGuide: {
      heading: 'పెంపకం విధానం',
      subtitle: 'ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు మరియు విత్తనాలను నాటడానికి సులభమైన దశలు.',
      saplingsTitle: 'మొక్కలు నాటే విధానం',
      saplingsSteps: [
        'బాగా ఎండ తగిలే మరియు నీరు నిలవని ప్రదేశాన్ని ఎంచుకోండి.',
        'ప్రతి మొక్కకు 2 × 2 అడుగుల గుంత తీయండి.',
        'వేర్లు దెబ్బతినకుండా పాలీబ్యాగ్‌ను జాగ్రత్తగా తొలగించి నాటండి.',
        'నాటిన వెంటనే తగినంత నీరు పోయండి, నీరు నిలవకుండా చూడండి.',
        'మొదటి 2 సంవత్సరాలలో వారానికి రెండుసార్లు నీరు పోయండి.',
      ],
      saplingsSpeakText:
        'మొక్కలు నాటే విధానం. ఒకటి: బాగా ఎండ తగిలే, నీరు నిలవని ప్రదేశాన్ని ఎంచుకోండి. రెండు: 2 బై 2 అడుగుల గుంత తీయండి. మూడు: వేర్లు దెబ్బతినకుండా పాలీబ్యాగ్ తీసి నాటండి. నాలుగు: నాటిన వెంటనే తగినంత నీరు పోయండి. ఐదు: మొదటి 2 సంవత్సరాలు వారానికి రెండుసార్లు నీరు పోయండి.',
      seedsTitle: 'విత్తనాల నుండి పెంచే విధానం',
      seedsSteps: [
        'నర్సరీ ట్రేలు లేదా పాలీబ్యాగులలో తేలికపాటి కోకోపీట్ మిశ్రమాన్ని వాడండి.',
        'ట్రేలను వెచ్చగా, వెలుతురు బాగా ఉండే చోట ఉంచండి.',
        'విత్తనాలు మొలకెత్తే వరకు కోకోపీట్ తేలికగా తడిగా ఉండేలా చూడండి.',
        'ఎక్కువ నీరు పోయడం లేదా నీరు నిలవడం నివారించండి.',
        'వేర్లు బలపడి, కాండం గట్టిపడిన తర్వాత మొక్కలను మార్చండి.',
      ],
      seedsSpeakText:
        'విత్తనాల నుండి పెంచే విధానం. ఒకటి: కోకోపీట్ మిశ్రమాన్ని వాడండి. రెండు: వెచ్చగా, వెలుతురు ఉన్న చోట ఉంచండి. మూడు: తేలికగా తడిగా ఉండేలా చూడండి. నాలుగు: నీరు నిలవకుండా చూడండి. ఐదు: వేర్లు బలపడిన తర్వాత మొక్కలను మార్చండి.',
    },
    delivery: {
      heading: 'డెలివరీ సమాచారం',
      description:
        'వివిధ ప్రదేశాలకు డెలివరీ సౌకర్యం ఉంది. రవాణా ఛార్జీలు గమ్యస్థానం మరియు డెలివరీ అవసరాలపై ఆధారపడి ఉంటాయి. వివరాల కోసం మమ్మల్ని సంప్రదించండి.',
      tableItem: 'వస్తువు',
      tableArea: 'ప్రాంతం',
      tableDetails: 'పంపించే విధానం & రవాణా',
      rows: [
        {
          item: 'ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు',
          area: 'తెలంగాణ & ఇతర రాష్ట్రాలు',
          details: 'నర్సరీ పాలీబ్యాగులలో జాగ్రత్తగా ప్యాక్ చేస్తాము. సంఖ్య మరియు ప్రదేశాన్ని బట్టి రవాణా ఏర్పాటు చేస్తాము.',
        },
        {
          item: 'ఆఫ్రికన్ బ్లాక్‌వుడ్ విత్తనాలు',
          area: 'భారతదేశం అంతటా',
          details: 'కనీస ఆర్డర్: 500 గ్రాములు. మీ డెలివరీ ప్రదేశాన్ని బట్టి పంపిస్తాము.',
        },
      ],
      note: 'ఆర్డర్ ఖరారు చేసే ముందు రవాణా వివరాలు తెలుసుకోవడానికి మీ ఊరు లేదా పిన్‌కోడ్ మరియు పరిమాణాన్ని వాట్సాప్‌లో పంపండి.',
      button: 'డెలివరీ ఛార్జీలు అడగండి',
      whatsappMessage:
        'నమస్కారం షెగోలా నర్సరీ, మా ప్రదేశానికి డెలివరీ వివరాలు మరియు రవాణా ఛార్జీలు తెలియజేయండి.',
      speakText:
        'డెలివరీ సమాచారం. వివిధ ప్రదేశాలకు డెలివరీ సౌకర్యం ఉంది. రవాణా ఛార్జీలు గమ్యస్థానం మరియు డెలివరీ అవసరాలపై ఆధారపడి ఉంటాయి. వివరాల కోసం మమ్మల్ని సంప్రదించండి.',
    },
    contact: {
      heading: 'సంప్రదించండి',
      description:
        'స్టాక్, పెద్ద మొక్కల ధరలు మరియు డెలివరీ వివరాల కోసం నేరుగా వాట్సాప్ చేయండి, కాల్ చేయండి లేదా ఇమెయిల్ పంపండి.',
      orderWhatsapp: 'వాట్సాప్‌లో ఆర్డర్ చేయండి',
      callNow: 'ఇప్పుడే కాల్ చేయండి',
      whatsappPhoneLabel: 'వాట్సాప్ & ఫోన్',
      emailLabel: 'ఇమెయిల్',
      locationsLabel: 'నర్సరీ చిరునామాలు',
      whatsappMessage:
        'నమస్కారం షెగోలా నర్సరీ, నాకు ఆఫ్రికన్ బ్లాక్‌వుడ్ మొక్కలు మరియు విత్తనాల గురించి తెలుసుకోవాలి.',
      speakText:
        'సంప్రదించండి. మా ఫోన్ మరియు వాట్సాప్ నంబర్ 9 6 7 6 2 3 2 7 0 0.',
    },
    footer: {
      locationLine: 'కుర్చపల్లి · రఘునాథపల్లి · స్టేషన్ ఘన్‌పూర్, తెలంగాణ',
      rights: 'అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.',
    },
    floatingWhatsappLabel: 'షెగోలా నర్సరీకి వాట్సాప్ మెసేజ్ చేయండి',
  },
  hi: {
    nav: {
      home: 'होम',
      products: 'उत्पाद',
      about: 'हमारे बारे में',
      growingGuide: 'उगाने की विधि',
      delivery: 'डिलीवरी',
      contact: 'संपर्क करें',
      whatsapp: 'व्हाट्सएप करें',
      orderWhatsapp: 'व्हाट्सएप पर ऑर्डर करें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    audio: {
      listen: 'सुनें',
      stop: 'रोकें',
      unsupported: 'इस ब्राउज़र में ऑडियो पढ़ने की सुविधा उपलब्ध नहीं है।',
      noVoice: 'इस डिवाइस पर हिन्दी वॉइस उपलब्ध नहीं है। कृपया डिवाइस सेटिंग्स में हिन्दी वॉइस जोड़ें।',
    },
    hero: {
      locationLine: 'कुरचापल्ली · रघुनाथपल्ली · स्टेशन घनपुर · तेलंगाना',
      title: 'अफ्रीकन ब्लैकवुड पौधे और बीज',
      description:
        'शेगोला नर्सरी तेलंगाना में मजबूत अफ्रीकन ब्लैकवुड (Dalbergia melanoxylon) के पौधे तैयार करती है और आयातित गुणवत्ता के बीज उपलब्ध कराती है। स्टॉक और ऑर्डर के लिए व्हाट्सएप पर संपर्क करें।',
      orderWhatsapp: 'व्हाट्सएप पर ऑर्डर करें',
      viewProducts: 'उत्पाद देखें',
      statSaplingsLabel: 'पौधे',
      statSaplingsValue: '₹300 / पौधे से शुरू',
      statSeedsLabel: 'आयातित बीज',
      statSeedsValue: '₹50 / ग्राम',
      statPhoneLabel: 'व्हाट्सएप और कॉल',
      whatsappMessage:
        'नमस्ते शेगोला नर्सरी, मैं अफ्रीकन ब्लैकवुड के पौधे या बीज ऑर्डर करना चाहता हूँ।',
      speakText:
        'शेगोला नर्सरी। अफ्रीकन ब्लैकवुड पौधे और बीज। शेगोला नर्सरी तेलंगाना में मजबूत अफ्रीकन ब्लैकवुड के पौधे तैयार करती है और आयातित गुणवत्ता के बीज उपलब्ध कराती है। पौधे 300 रुपये प्रति पौधे से शुरू। आयातित बीज 50 रुपये प्रति ग्राम।',
    },
    products: {
      heading: 'हमारे उत्पाद',
      subtitle:
        'स्टॉक और डिलीवरी की जानकारी के लिए अपनी जरूरत की मात्रा और शहर का नाम व्हाट्सएप पर भेजें।',
      transportNote: 'परिवहन शुल्क अलग से होगा और जगह के अनुसार तय होगा।',
      saplings: {
        title: 'अफ्रीकन ब्लैकवुड पौधे',
        price: '₹300 से',
        unit: '/ पौधा',
        points: [
          'सामान्य ऊँचाई लगभग 1.5 फीट होती है।',
          'बड़े पौधे भी उपलब्ध हैं। ऊँचाई के अनुसार कीमत बदलती है।',
          'मजबूत पॉलीबैग में लगाने के लिए तैयार।',
        ],
        button: 'पौधों के लिए पूछें',
        imageAlt: 'काले नर्सरी पॉलीबैग में अफ्रीकन ब्लैकवुड का पौधा',
        whatsappMessage:
          'नमस्ते शेगोला नर्सरी, मुझे अफ्रीकन ब्लैकवुड पौधों की जानकारी चाहिए। कृपया ऊँचाई, कीमत और डिलीवरी विवरण बताएं।',
        speakText:
          'अफ्रीकन ब्लैकवुड पौधे, 300 रुपये प्रति पौधे से शुरू। सामान्य ऊँचाई लगभग 1.5 फीट होती है। बड़े पौधे भी उपलब्ध हैं और ऊँचाई के अनुसार कीमत बदलती है। मजबूत पॉलीबैग में लगाने के लिए तैयार।',
      },
      seeds: {
        title: 'अफ्रीकन ब्लैकवुड बीज',
        price: '₹50',
        unit: '/ ग्राम',
        points: [
          'आयातित गुणवत्ता के बीज।',
          'न्यूनतम ऑर्डर मात्रा: 500 ग्राम।',
          'पौधे तैयार करने वाली नर्सरी और किसानों के लिए उपयोगी।',
        ],
        button: 'बीजों के लिए पूछें',
        imageAlt: 'आयातित सूखे अफ्रीकन ब्लैकवुड बीज',
        whatsappMessage:
          'नमस्ते शेगोला नर्सरी, मुझे आयातित अफ्रीकन ब्लैकवुड बीज (₹50 प्रति ग्राम) के बारे में जानकारी चाहिए। कृपया उपलब्धता और डिलीवरी विवरण बताएं।',
        speakText:
          'अफ्रीकन ब्लैकवुड बीज, 50 रुपये प्रति ग्राम। आयातित गुणवत्ता के बीज। न्यूनतम ऑर्डर मात्रा 500 ग्राम है।',
      },
    },
    about: {
      heading: 'हमारे बारे में',
      paragraph1:
        'शेगोला नर्सरी किसानों, ज़मीन मालिकों और पौध प्रेमियों के लिए अफ्रीकन ब्लैकवुड के पौधे उगाती है और आयातित गुणवत्ता के बीज उपलब्ध कराती है। हमारे पौधे तेलंगाना के मौसम के अनुसार तैयार किए जाते हैं।',
      paragraph2:
        'सभी ऑर्डर सीधे व्हाट्सएप, फोन या ईमेल द्वारा लिए जाते हैं। बस बताएं कि आपको कितने पौधे या कितने ग्राम बीज चाहिए और डिलीवरी कहाँ करनी है।',
      whyHeading: 'अफ्रीकन ब्लैकवुड क्यों लगाएं?',
      highlights: [
        'खेत, बगीचे और फार्महाउस की मेड़ (बाउंड्री) पर लगाने के लिए उपयुक्त।',
        'लाल चंदन और चंदन के बागानों में होस्ट पौधे के रूप में लगाया जा सकता है।',
        'कम पानी की जरूरत। पहले 2 साल हफ्ते में दो बार पानी काफी है।',
        'लाल मिट्टी, पथरीली या मुरम मिट्टी और रेतीली मिट्टी के लिए उपयुक्त।',
        'गाय, बकरी और बंदर जैसे जानवर आमतौर पर इसे नहीं खाते।',
        'तेलंगाना की मिट्टी में पूरी तरह बढ़ने में लगभग 20 से 25 साल लगते हैं।',
      ],
      locations: [
        {
          title: 'कुरचापल्ली और रघुनाथपल्ली',
          detail: 'कुरचापल्ली (गांव), रघुनाथपल्ली (मंडल), जनगांव जिला – 506252, तेलंगाना',
        },
        {
          title: 'स्टेशन घनपुर',
          detail: 'स्टेशन घनपुर, जनगांव / वारंगल जिला, तेलंगाना',
        },
      ],
      sheetButton: 'नर्सरी जानकारी पत्र देखें',
      sheetTitle: 'शेगोला नर्सरी विवरण',
      sheetClose: 'विवरण बंद करें',
      sheetAlt: 'अफ्रीकन ब्लैकवुड के लाभ और संपर्क नंबर के साथ शेगोला नर्सरी जानकारी पत्र',
      imageAlt: 'शेगोला नर्सरी में उग रहे अफ्रीकन ब्लैकवुड के पौधे',
      speakText:
        'हमारे बारे में। शेगोला नर्सरी किसानों और पौध प्रेमियों के लिए अफ्रीकन ब्लैकवुड के पौधे उगाती है और आयातित बीज देती है। यह खेत की मेड़ के लिए उपयुक्त है, कम पानी में बढ़ता है, और लाल, पथरीली व रेतीली मिट्टी में आसानी से लगता है। जानवर आमतौर पर इसे नहीं खाते।',
    },
    growingGuide: {
      heading: 'उगाने की विधि',
      subtitle: 'अफ्रीकन ब्लैकवुड के पौधे और बीज लगाने के आसान तरीके।',
      saplingsTitle: 'पौधे लगाने का तरीका',
      saplingsSteps: [
        'धूप वाली और अच्छी जल-निकासी वाली जगह चुनें।',
        'हर पौधे के लिए 2 × 2 फीट का गड्ढा खोदें।',
        'जड़ों को नुकसान पहुँचाए बिना पॉलीबैग सावधानी से हटाकर लगाएं।',
        'लगाने के बाद हल्का पानी दें और पानी भरने न दें।',
        'पहले 2 साल हफ्ते में लगभग दो बार पानी दें।',
      ],
      saplingsSpeakText:
        'पौधे लगाने का तरीका। एक: धूप वाली और पानी न रुकने वाली जगह चुनें। दो: 2 बाई 2 फीट का गड्ढा खोदें। तीन: जड़ों को सुरक्षित रखते हुए पॉलीबैग हटाएं। चार: लगाने के बाद हल्का पानी दें। पाँच: पहले 2 साल हफ्ते में दो बार पानी दें।',
      seedsTitle: 'बीजों से उगाने का तरीका',
      seedsSteps: [
        'नर्सरी ट्रे या पॉलीबैग में हल्का कोकोपीट मिश्रण इस्तेमाल करें।',
        'ट्रे को गर्म और उजली जगह पर रखें।',
        'बीज अंकुरित होने तक कोकोपीट को हल्का नम रखें।',
        'अधिक पानी देने या पानी जमा होने से बचें।',
        'जड़ें मजबूत होने और तना सख्त होने पर पौधों को स्थानांतरित करें।',
      ],
      seedsSpeakText:
        'बीजों से उगाने का तरीका। एक: हल्का कोकोपीट मिश्रण उपयोग करें। दो: गर्म और उजली जगह पर रखें। तीन: कोकोपीट को हल्का नम रखें। चार: पानी जमा न होने दें। पाँच: जड़ें मजबूत होने पर पौधों को बदलें।',
    },
    delivery: {
      heading: 'डिलीवरी की जानकारी',
      description:
        'विभिन्न स्थानों पर डिलीवरी उपलब्ध है। परिवहन शुल्क गंतव्य और डिलीवरी आवश्यकताओं के अनुसार तय होता है। जानकारी के लिए संपर्क करें।',
      tableItem: 'वस्तु',
      tableArea: 'क्षेत्र',
      tableDetails: 'पैकिंग और परिवहन',
      rows: [
        {
          item: 'अफ्रीकन ब्लैकवुड पौधे',
          area: 'तेलंगाना और अन्य राज्य',
          details: 'नर्सरी पॉलीबैग में सावधानी से पैक। मात्रा और जगह के अनुसार परिवहन की व्यवस्था।',
        },
        {
          item: 'अफ्रीकन ब्लैकवुड बीज',
          area: 'पूरे भारत में',
          details: 'न्यूनतम ऑर्डर: 500 ग्राम। आपके डिलीवरी स्थान के अनुसार भेजने की व्यवस्था।',
        },
      ],
      note: 'ऑर्डर पक्का करने से पहले परिवहन जानकारी जानने के लिए अपना शहर या पिन कोड और मात्रा व्हाट्सएप पर भेजें।',
      button: 'डिलीवरी शुल्क पूछें',
      whatsappMessage:
        'नमस्ते शेगोला नर्सरी, कृपया मेरे स्थान के लिए डिलीवरी और परिवहन शुल्क बताएं।',
      speakText:
        'डिलीवरी की जानकारी। विभिन्न स्थानों पर डिलीवरी उपलब्ध है। परिवहन शुल्क गंतव्य और डिलीवरी आवश्यकताओं के अनुसार तय होता है। जानकारी के लिए संपर्क करें।',
    },
    contact: {
      heading: 'संपर्क करें',
      description:
        'स्टॉक, बड़े पौधों की कीमत और डिलीवरी जानकारी के लिए सीधे व्हाट्सएप करें, कॉल करें या ईमेल भेजें।',
      orderWhatsapp: 'व्हाट्सएप पर ऑर्डर करें',
      callNow: 'अभी कॉल करें',
      whatsappPhoneLabel: 'व्हाट्सएप और फोन',
      emailLabel: 'ईमेल',
      locationsLabel: 'नर्सरी स्थान',
      whatsappMessage:
        'नमस्ते शेगोला नर्सरी, मुझे अफ्रीकन ब्लैकवुड पौधों और बीजों के बारे में पूछना है।',
      speakText:
        'संपर्क करें। हमारा फोन और व्हाट्सएप नंबर 9 6 7 6 2 3 2 7 0 0 है।',
    },
    footer: {
      locationLine: 'कुरचापल्ली · रघुनाथपल्ली · स्टेशन घनपुर, तेलंगाना',
      rights: 'सर्वाधिकार सुरक्षित।',
    },
    floatingWhatsappLabel: 'शेगोला नर्सरी को व्हाट्सएप संदेश भेजें',
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      products: 'பொருட்கள்',
      about: 'எங்களை பற்றி',
      growingGuide: 'வளர்ப்பு முறை',
      delivery: 'டெலிவரி',
      contact: 'தொடர்புக்கு',
      whatsapp: 'வாட்ஸ்அப்',
      orderWhatsapp: 'வாட்ஸ்அப்பில் ஆர்டர் செய்யவும்',
      openMenu: 'மெனு திறக்கவும்',
      closeMenu: 'மெனு மூடவும்',
    },
    audio: {
      listen: 'கேட்கவும்',
      stop: 'நிறுத்து',
      unsupported: 'இந்த உலாவியில் ஆடியோ வாசிப்பு ஆதரிக்கப்படவில்லை.',
      noVoice: 'இந்த சாதனத்தில் தமிழ் குரல் இல்லை. அமைப்புகளில் தமிழ் குரலைச் சேர்க்கவும்.',
    },
    hero: {
      locationLine: 'குர்ச்சப்பள்ளி · ரகுநாதபள்ளி · ஸ்டேஷன் கன்பூர் · தெலுங்கானா',
      title: 'ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகள் மற்றும் விதைகள்',
      description:
        'ஷெகோலா நர்சரி தெலுங்கானாவில் வலுவான ஆப்பிரிக்கன் பிளாக்வுட் (Dalbergia melanoxylon) மரக்கன்றுகளை வளர்க்கிறது மற்றும் இறக்குமதி தரமான விதைகளை வழங்குகிறது. கையிருப்பு மற்றும் ஆர்டருக்கு வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும்.',
      orderWhatsapp: 'வாட்ஸ்அப்பில் ஆர்டர் செய்யவும்',
      viewProducts: 'பொருட்களை பார்க்கவும்',
      statSaplingsLabel: 'மரக்கன்றுகள்',
      statSaplingsValue: 'செடிக்கு ₹300 முதல்',
      statSeedsLabel: 'இறக்குமதி விதைகள்',
      statSeedsValue: 'கிராமுக்கு ₹50',
      statPhoneLabel: 'வாட்ஸ்அப் & அழைப்பு',
      whatsappMessage:
        'வணக்கம் ஷெகோலா நர்சரி, நான் ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகள் அல்லது விதைகள் ஆர்டர் செய்ய விரும்புகிறேன்.',
      speakText:
        'ஷெகோலா நர்சரி. ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகள் மற்றும் விதைகள். மரக்கன்றுகள் ஒரு செடிக்கு 300 ரூபாய் முதல். இறக்குமதி விதைகள் ஒரு கிராமுக்கு 50 ரூபாய்.',
    },
    products: {
      heading: 'எங்கள் பொருட்கள்',
      subtitle: 'கையிருப்பு மற்றும் டெலிவரி விவரங்களுக்கு தேவையான எண்ணிக்கையையும் ஊரையும் வாட்ஸ்அப்பில் அனுப்பவும்.',
      transportNote: 'போக்குவரத்து கட்டணம் தனியாக இடத்தைப் பொறுத்து இருக்கும்.',
      saplings: {
        title: 'ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகள்',
        price: '₹300 முதல்',
        unit: '/ செடி',
        points: [
          'சாதாரண உயரம் சுமார் 1.5 அடி.',
          'உயரமான செடிகளும் கிடைக்கும். உயரத்தைப் பொறுத்து விலை மாறும்.',
          'உறுதியான பாலிபேக்குகளில் நடத் தயாராக உள்ளது.',
        ],
        button: 'மரக்கன்றுகளுக்கு கேட்கவும்',
        imageAlt: 'கருப்பு நர்சரி பாலிபேக்கில் ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்று',
        whatsappMessage:
          'வணக்கம் ஷெகோலா நர்சரி, ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகளின் உயரம், விலை மற்றும் டெலிவரி விவரங்களைப் பகிரவும்.',
        speakText:
          'ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகள், ஒரு செடிக்கு 300 ரூபாய் முதல். சாதாரண உயரம் சுமார் 1.5 அடி. உயரமான செடிகளும் உள்ளன.',
      },
      seeds: {
        title: 'ஆப்பிரிக்கன் பிளாக்வுட் விதைகள்',
        price: '₹50',
        unit: '/ கிராம்',
        points: [
          'இறக்குமதி தரமான விதைகள்.',
          'குறைந்தபட்ச ஆர்டர்: 500 கிராம்.',
          'நாற்று வளர்க்கும் நர்சரிகள் மற்றும் விவசாயிகளுக்கு ஏற்றது.',
        ],
        button: 'விதைகளுக்கு கேட்கவும்',
        imageAlt: 'இறக்குமதி செய்யப்பட்ட ஆப்பிரிக்கன் பிளாக்வுட் விதைகள்',
        whatsappMessage:
          'வணக்கம் ஷெகோலா நர்சரி, இறக்குமதி ஆப்பிரிக்கன் பிளாக்வுட் விதைகள் (₹50 / கிராம்) பற்றிய விவரங்களைத் தரவும்.',
        speakText:
          'ஆப்பிரிக்கன் பிளாக்வுட் விதைகள், ஒரு கிராமுக்கு 50 ரூபாய். இறக்குமதி தரமான விதைகள். குறைந்தபட்ச ஆர்டர் 500 கிராம்.',
      },
    },
    about: {
      heading: 'எங்களை பற்றி',
      paragraph1:
        'ஷெகோலா நர்சரி விவசாயிகள், நில உரிமையாளர்கள் மற்றும் மர வளர்ப்பாளர்களுக்காக ஆப்பிரிக்கன் பிளாக்வுட் கன்றுகளை வளர்த்து, இறக்குமதி தரமான விதைகளை வழங்குகிறது.',
      paragraph2:
        'அனைத்து ஆர்டர்களும் நேரடியாக வாட்ஸ்அப், தொலைபேசி அல்லது மின்னஞ்சல் மூலம் பெறப்படுகின்றன.',
      whyHeading: 'ஆப்பிரிக்கன் பிளாக்வுட் ஏன் வளர்க்க வேண்டும்?',
      highlights: [
        'பண்ணை, தோட்டம் மற்றும் வீட்டு எல்லைகளில் நட ஏற்றது.',
        'செம்மரம் மற்றும் சந்தன மரங்களுடன் இணை மரமாக வளர்க்கலாம்.',
        'குறைந்த நீர் போதும். முதல் 2 ஆண்டுகளுக்கு வாரத்திற்கு இருமுறை நீர் ஊற்றினால் போதும்.',
        'செம்மண், பாறை/முரம் மண் மற்றும் மணல் மண்ணிலும் வளரும்.',
        'மாடு, ஆடு மற்றும் குரங்குகள் பொதுவாக இதைத் தின்னாது.',
        'தெலுங்கானா மண்ணில் முழுமையாக வளர 20 முதல் 25 ஆண்டுகள் ஆகும்.',
      ],
      locations: [
        {
          title: 'குர்ச்சப்பள்ளி & ரகுநாதபள்ளி',
          detail: 'குர்ச்சப்பள்ளி (கிராமம்), ரகுநாதபள்ளி (மண்டலம்), ஜனகாம் மாவட்டம் – 506252, தெலுங்கானா',
        },
        {
          title: 'ஸ்டேஷன் கன்பூர்',
          detail: 'ஸ்டேஷன் கன்பூர், ஜனகாம் / வாரங்கல் மாவட்டம், தெலுங்கானா',
        },
      ],
      sheetButton: 'நர்சரி விவரத் தாளைப் பார்க்கவும்',
      sheetTitle: 'ஷெகோலா நர்சரி விவரங்கள்',
      sheetClose: 'மூடவும்',
      sheetAlt: 'ஷெகோலா நர்சரி விவரத் தாள்',
      imageAlt: 'ஷெகோலா நர்சரியில் உள்ள ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகள்',
      speakText:
        'எங்களை பற்றி. ஷெகோலா நர்சரி தெலுங்கானாவில் ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகள் மற்றும் இறக்குமதி விதைகளை வழங்குகிறது. குறைந்த நீரில் வளரும், எல்லைகளில் நட ஏற்றது.',
    },
    growingGuide: {
      heading: 'வளர்ப்பு முறை',
      subtitle: 'மரக்கன்றுகள் மற்றும் விதைகளை வளர்க்க எளிய வழிகள்.',
      saplingsTitle: 'மரக்கன்று நடுதல்',
      saplingsSteps: [
        'நல்ல சூரிய ஒளி மற்றும் நீர் வடியும் இடத்தைத் தேர்ந்தெடுக்கவும்.',
        'ஒவ்வொரு கன்றுக்கும் 2 × 2 அடி குழி எடுக்கவும்.',
        'வேர்கள் சேதமடையாமல் பாலிபேக்கை நீக்கி நடவும்.',
        'நட்ட பின் மிதமாக நீர் ஊற்றவும்; நீர் தேங்க விட வேண்டாம்.',
        'முதல் 2 ஆண்டுகளுக்கு வாரத்திற்கு இருமுறை நீர் ஊற்றவும்.',
      ],
      saplingsSpeakText:
        'மரக்கன்று நடுதல். ஒன்று: சூரிய ஒளி உள்ள, நீர் வடியும் இடத்தைத் தேர்ந்தெடுக்கவும். இரண்டு: 2 க்கு 2 அடி குழி எடுக்கவும். மூன்று: பாலிபேக்கை நீக்கி நடவும். நான்கு: மிதமாக நீர் ஊற்றவும். ஐந்து: முதல் 2 ஆண்டுகள் வாரம் இருமுறை நீர் ஊற்றவும்.',
      seedsTitle: 'விதைகளிலிருந்து வளர்த்தல்',
      seedsSteps: [
        'நர்சரி தட்டுகள் அல்லது பாலிபேக்குகளில் லேசான கோகோபீட் கலவையைப் பயன்படுத்தவும்.',
        'தட்டுகளை வெதுவெதுப்பான, வெளிச்சமான இடத்தில் வைக்கவும்.',
        'விதைகள் முளைக்கும் வரை லேசான ஈரப்பதத்தை பராமரிக்கவும்.',
        'அதிக நீர் ஊற்றுவதைத் தவிர்க்கவும்.',
        'வேர்கள் வலுப்பெற்ற பின் நாற்றுகளை மாற்றவும்.',
      ],
      seedsSpeakText:
        'விதைகளிலிருந்து வளர்த்தல். ஒன்று: கோகோபீட் கலவையைப் பயன்படுத்தவும். இரண்டு: வெளிச்சமான இடத்தில் வைக்கவும். மூன்று: லேசான ஈரப்பதத்தை வைத்திருக்கவும். நான்கு: அதிக நீர் ஊற்ற வேண்டாம். ஐந்து: வேர்கள் வலுப்பெற்ற பின் மாற்றவும்.',
    },
    delivery: {
      heading: 'டெலிவரி தகவல்',
      description:
        'பல்வேறு இடங்களுக்கு டெலிவரி வசதி உள்ளது. போக்குவரத்து கட்டணம் இடம் மற்றும் டெலிவரி தேவைகளைப் பொறுத்தது. விவரங்களுக்கு எங்களை தொடர்பு கொள்ளவும்.',
      tableItem: 'பொருள்',
      tableArea: 'பகுதி',
      tableDetails: 'அனுப்புதல் & போக்குவரத்து',
      rows: [
        {
          item: 'ஆப்பிரிக்கன் பிளாக்வுட் மரக்கன்றுகள்',
          area: 'தெலுங்கானா & பிற மாநிலங்கள்',
          details: 'நர்சரி பாலிபேக்குகளில் பாதுகாப்பாக பேக் செய்து அனுப்பப்படும்.',
        },
        {
          item: 'ஆப்பிரிக்கன் பிளாக்வுட் விதைகள்',
          area: 'இந்தியா முழுவதும்',
          details: 'குறைந்தபட்ச ஆர்டர்: 500 கிராம். இடத்தைப் பொறுத்து அனுப்பப்படும்.',
        },
      ],
      note: 'போக்குவரத்து விவரங்களை அறிய உங்கள் ஊர் அல்லது பின்கோடு மற்றும் அளவை வாட்ஸ்அப்பில் அனுப்பவும்.',
      button: 'டெலிவரி கட்டணம் கேட்கவும்',
      whatsappMessage: 'வணக்கம் ஷெகோலா நர்சரி, எனது இடத்திற்கான டெலிவரி கட்டணத்தை தெரிவிக்கவும்.',
      speakText:
        'டெலிவரி தகவல். பல்வேறு இடங்களுக்கு டெலிவரி வசதி உள்ளது. போக்குவரத்து கட்டணம் இடம் மற்றும் டெலிவரி தேவைகளைப் பொறுத்தது.',
    },
    contact: {
      heading: 'தொடர்புக்கு',
      description:
        'கையிருப்பு, விலை மற்றும் டெலிவரி விவரங்களுக்கு வாட்ஸ்அப் செய்யவும், அழைக்கவும் அல்லது மின்னஞ்சல் அனுப்பவும்.',
      orderWhatsapp: 'வாட்ஸ்அப்பில் ஆர்டர் செய்யவும்',
      callNow: 'இப்போதே அழைக்கவும்',
      whatsappPhoneLabel: 'வாட்ஸ்அப் & தொலைபேசி',
      emailLabel: 'மின்னஞ்சல்',
      locationsLabel: 'இடங்கள்',
      whatsappMessage: 'வணக்கம் ஷெகோலா நர்சரி, ஆப்பிரிக்கன் பிளாக்வுட் பற்றி கேட்க விரும்புகிறேன்.',
      speakText: 'தொடர்பு எண் 9 6 7 6 2 3 2 7 0 0.',
    },
    footer: {
      locationLine: 'குர்ச்சப்பள்ளி · ரகுநாதபள்ளி · ஸ்டேஷன் கன்பூர், தெலுங்கானா',
      rights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
    floatingWhatsappLabel: 'ஷெகோலா நர்சரிக்கு வாட்ஸ்அப் செய்யவும்',
  },
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      products: 'ಉತ್ಪನ್ನಗಳು',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      growingGuide: 'ಬೆಳೆಯುವ ವಿಧಾನ',
      delivery: 'ಡೆಲಿವರಿ',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      whatsapp: 'ವಾಟ್ಸಾಪ್',
      orderWhatsapp: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ',
      openMenu: 'ಮೆನು ತೆರೆಯಿರಿ',
      closeMenu: 'ಮೆನು ಮುಚ್ಚಿ',
    },
    audio: {
      listen: 'ಕೇಳಿ',
      stop: 'ನಿಲ್ಲಿಸಿ',
      unsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಆಡಿಯೋ ಓದುವ ಸೌಲಭ್ಯ ಇಲ್ಲ.',
      noVoice: 'ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಸೇರಿಸಿ.',
    },
    hero: {
      locationLine: 'ಕುರ್ಚಪಲ್ಲಿ · ರಘುನಾಥಪಲ್ಲಿ · ಸ್ಟೇಷನ್ ಘನ್‌ಪುರ್ · ತೆಲಂಗಾಣ',
      title: 'ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳು ಮತ್ತು ಬೀಜಗಳು',
      description:
        'ಶೆಗೋಲಾ ನರ್ಸರಿಯು ತೆಲಂಗಾಣದಲ್ಲಿ ಬಲವಾದ ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ (Dalbergia melanoxylon) ಸಸಿಗಳನ್ನು ಬೆಳೆಸುತ್ತದೆ ಮತ್ತು ಆಮದು ಗುಣಮಟ್ಟದ ಬೀಜಗಳನ್ನು ಪೂರೈಸುತ್ತದೆ. ಸ್ಟಾಕ್ ಮತ್ತು ಆರ್ಡರ್‌ಗಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ.',
      orderWhatsapp: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ',
      viewProducts: 'ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ',
      statSaplingsLabel: 'ಸಸಿಗಳು',
      statSaplingsValue: 'ಸಸಿಗೆ ₹300 ರಿಂದ',
      statSeedsLabel: 'ಆಮದು ಬೀಜಗಳು',
      statSeedsValue: 'ಗ್ರಾಂಗೆ ₹50',
      statPhoneLabel: 'ವಾಟ್ಸಾಪ್ ಮತ್ತು ಕರೆ',
      whatsappMessage:
        'ನಮಸ್ಕಾರ ಶೆಗೋಲಾ ನರ್ಸರಿ, ನನಗೆ ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳು ಅಥವಾ ಬೀಜಗಳು ಬೇಕಾಗಿದೆ.',
      speakText:
        'ಶೆಗೋಲಾ ನರ್ಸರಿ. ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳು ಮತ್ತು ಬೀಜಗಳು. ಸಸಿಗಳು ಒಂದು ಸಸಿಗೆ 300 ರೂಪಾಯಿಯಿಂದ ಪ್ರಾರಂಭ. ಬೀಜಗಳು ಒಂದು ಗ್ರಾಂಗೆ 50 ರೂಪಾಯಿ.',
    },
    products: {
      heading: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳು',
      subtitle: 'ಸ್ಟಾಕ್ ಮತ್ತು ಡೆಲಿವರಿ ವಿವರಗಳಿಗೆ ಬೇಕಾದ ಸಂಖ್ಯೆ ಮತ್ತು ಊರನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ.',
      transportNote: 'ಸಾರಿಗೆ ಶುಲ್ಕ ಪ್ರತ್ಯೇಕವಾಗಿದ್ದು ಸ್ಥಳದ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ.',
      saplings: {
        title: 'ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳು',
        price: '₹300 ರಿಂದ',
        unit: '/ ಸಸಿ',
        points: [
          'ಸಾಮಾನ್ಯ ಎತ್ತರ ಸುಮಾರು 1.5 ಅಡಿ.',
          'ಎತ್ತರದ ಸಸಿಗಳು ಲಭ್ಯವಿವೆ. ಎತ್ತರಕ್ಕೆ ತಕ್ಕಂತೆ ಬೆಲೆ ಬದಲಾಗುತ್ತದೆ.',
          'ನೆಡಲು ಸಿದ್ಧವಿರುವ ಗಟ್ಟಿಯಾದ ಪಾಲಿಬ್ಯಾಗ್‌ಗಳಲ್ಲಿ ಬೆಳೆಸಲಾಗಿದೆ.',
        ],
        button: 'ಸಸಿಗಳಿಗಾಗಿ ಕೇಳಿ',
        imageAlt: 'ಕಪ್ಪು ಪಾಲಿಬ್ಯಾಗ್‌ನಲ್ಲಿ ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿ',
        whatsappMessage:
          'ನಮಸ್ಕಾರ ಶೆಗೋಲಾ ನರ್ಸರಿ, ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳ ಬೆಲೆ ಮತ್ತು ಡೆಲಿವರಿ ವಿವರ ತಿಳಿಸಿ.',
        speakText:
          'ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳು, 300 ರೂಪಾಯಿಯಿಂದ ಪ್ರಾರಂಭ. ಸಾಮಾನ್ಯ ಎತ್ತರ 1.5 ಅಡಿ. ಎತ್ತರದ ಸಸಿಗಳು ಕೂಡ ಲಭ್ಯವಿವೆ.',
      },
      seeds: {
        title: 'ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಬೀಜಗಳು',
        price: '₹50',
        unit: '/ ಗ್ರಾಂ',
        points: [
          'ಆಮದು ಗುಣಮಟ್ಟದ ಬೀಜಗಳು.',
          'ಕನಿಷ್ಠ ಆರ್ಡರ್: 500 ಗ್ರಾಂ.',
          'ನರ್ಸರಿಗಳು ಮತ್ತು ರೈತರಿಗೆ ಉತ್ತಮ.',
        ],
        button: 'ಬೀಜಗಳಿಗಾಗಿ ಕೇಳಿ',
        imageAlt: 'ಆಮದು ಮಾಡಿದ ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಬೀಜಗಳು',
        whatsappMessage:
          'ನಮಸ್ಕಾರ ಶೆಗೋಲಾ ನರ್ಸರಿ, ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಬೀಜಗಳ (₹50 / ಗ್ರಾಂ) ವಿವರ ತಿಳಿಸಿ.',
        speakText:
          'ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಬೀಜಗಳು, ಗ್ರಾಂಗೆ 50 ರೂಪಾಯಿ. ಕನಿಷ್ಠ ಆರ್ಡರ್ 500 ಗ್ರಾಂ.',
      },
    },
    about: {
      heading: 'ನಮ್ಮ ಬಗ್ಗೆ',
      paragraph1:
        'ಶೆಗೋಲಾ ನರ್ಸರಿಯು ರೈತರು ಮತ್ತು ಸಸಿ ಪ್ರೇಮಿಗಳಿಗಾಗಿ ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳನ್ನು ಬೆಳೆಸಿ ಆಮದು ಗುಣಮಟ್ಟದ ಬೀಜಗಳನ್ನು ನೀಡುತ್ತದೆ.',
      paragraph2:
        'ಎಲ್ಲಾ ಆರ್ಡರ್‌ಗಳನ್ನು ನೇರವಾಗಿ ವಾಟ್ಸಾಪ್, ಫೋನ್ ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಪಡೆಯಲಾಗುತ್ತದೆ.',
      whyHeading: 'ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಏಕೆ ಬೆಳೆಸಬೇಕು?',
      highlights: [
        'ಹೊಲ, ತೋಟ ಮತ್ತು ಫಾರ್ಮ್‌ಹೌಸ್ ಗಡಿಗಳಲ್ಲಿ ನೆಡಲು ಸೂಕ್ತ.',
        'ರಕ್ತಚಂದನ ಮತ್ತು ಶ್ರೀಗಂಧದ ಜೊತೆ ಹೋಸ್ಟ್ ಸಸಿಯಾಗಿ ಬೆಳೆಸಬಹುದು.',
        'ಕಡಿಮೆ ನೀರು ಸಾಕು. ಮೊದಲ 2 ವರ್ಷ ವಾರಕ್ಕೆ ಎರಡು ಬಾರಿ ನೀರು ಸಾಕು.',
        'ಕೆಂಪು ಮಣ್ಣು, ಕಲ್ಲು/ಮುರಂ ಮಣ್ಣು ಮತ್ತು ಮರಳು ಮಣ್ಣಿಗೂ ಸೂಕ್ತ.',
        'ಹಸು, ಮೇಕೆ ಮತ್ತು ಕೋತಿಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಇದನ್ನು ತಿನ್ನುವುದಿಲ್ಲ.',
        'ತೆಲಂಗಾಣ ಮಣ್ಣಿನಲ್ಲಿ ಸಂಪೂರ್ಣ ಬೆಳೆಯಲು ಸುಮಾರು 20 ರಿಂದ 25 ವರ್ಷ ಬೇಕು.',
      ],
      locations: [
        {
          title: 'ಕುರ್ಚಪಲ್ಲಿ & ರಘುನಾಥಪಲ್ಲಿ',
          detail: 'ಕುರ್ಚಪಲ್ಲಿ (ಗ್ರಾಮ), ರಘುನಾಥಪಲ್ಲಿ (ಮಂಡಲ), ಜನಗಾಂ ಜಿಲ್ಲೆ – 506252, ತೆಲಂಗಾಣ',
        },
        {
          title: 'ಸ್ಟೇಷನ್ ಘನ್‌ಪುರ್',
          detail: 'ಸ್ಟೇಷನ್ ಘನ್‌ಪುರ್, ಜನಗಾಂ / ವಾರಂಗಲ್ ಜಿಲ್ಲೆ, ತೆಲಂಗಾಣ',
        },
      ],
      sheetButton: 'ನರ್ಸರಿ ವಿವರ ಪತ್ರ ನೋಡಿ',
      sheetTitle: 'ಶೆಗೋಲಾ ನರ್ಸರಿ ವಿವರಗಳು',
      sheetClose: 'ಮುಚ್ಚಿ',
      sheetAlt: 'ಶೆಗೋಲಾ ನರ್ಸರಿ ವಿವರ ಪತ್ರ',
      imageAlt: 'ಶೆಗೋಲಾ ನರ್ಸರಿಯಲ್ಲಿನ ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳು',
      speakText:
        'ನಮ್ಮ ಬಗ್ಗೆ. ಶೆಗೋಲಾ ನರ್ಸರಿಯು ತೆಲಂಗಾಣದಲ್ಲಿ ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳು ಮತ್ತು ಆಮದು ಬೀಜಗಳನ್ನು ನೀಡುತ್ತದೆ. ಕಡಿಮೆ ನೀರಿನಲ್ಲಿ ಬೆಳೆಯುತ್ತದೆ ಮತ್ತು ಹೊಲದ ಗಡಿಗಳಲ್ಲಿ ನೆಡಲು ಉತ್ತಮ.',
    },
    growingGuide: {
      heading: 'ಬೆಳೆಯುವ ವಿಧಾನ',
      subtitle: 'ಸಸಿಗಳು ಮತ್ತು ಬೀಜಗಳನ್ನು ಬೆಳೆಸಲು ಸರಳ ಹಂತಗಳು.',
      saplingsTitle: 'ಸಸಿಗಳನ್ನು ನೆಡುವ ವಿಧಾನ',
      saplingsSteps: [
        'ಉತ್ತಮ ಬಿಸಿಲು ಇರುವ ಮತ್ತು ನೀರು ನಿಲ್ಲದ ಜಾಗ ಆರಿಸಿ.',
        'ಪ್ರತಿ ಸಸಿಗೆ 2 × 2 ಅಡಿ ಗುಂಡಿ ತೆಗೆಯಿರಿ.',
        'ಬೇರುಗಳಿಗೆ ಹಾನಿಯಾಗದಂತೆ ಪಾಲಿಬ್ಯಾಗ್ ತೆಗೆದು ನೆಡಿ.',
        'ನೆಟ್ಟ ನಂತರ ಮಿತವಾಗಿ ನೀರು ಹಾಕಿ, ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿ.',
        'ಮೊದಲ 2 ವರ್ಷ ವಾರಕ್ಕೆ ಎರಡು ಬಾರಿ ನೀರು ಹಾಕಿ.',
      ],
      saplingsSpeakText:
        'ಸಸಿಗಳನ್ನು ನೆಡುವ ವಿಧಾನ. ಒಂದು: ಬಿಸಿಲು ಇರುವ, ನೀರು ನಿಲ್ಲದ ಜಾಗ ಆರಿಸಿ. ಎರಡು: 2 ಬೈ 2 ಅಡಿ ಗುಂಡಿ ತೆಗೆಯಿರಿ. ಮೂರು: ಪಾಲಿಬ್ಯಾಗ್ ತೆಗೆದು ನೆಡಿ. ನಾಲ್ಕು: ಮಿತವಾಗಿ ನೀರು ಹಾಕಿ. ಐದು: ವಾರಕ್ಕೆ ಎರಡು ಬಾರಿ ನೀರು ಹಾಕಿ.',
      seedsTitle: 'ಬೀಜಗಳಿಂದ ಬೆಳೆಸುವ ವಿಧಾನ',
      seedsSteps: [
        'ನರ್ಸರಿ ಟ್ರೇ ಅಥವಾ ಪಾಲಿಬ್ಯಾಗ್‌ನಲ್ಲಿ ಕೋಕೋಪೀಟ್ ಮಿಶ್ರಣ ಬಳಸಿ.',
        'ಟ್ರೇಗಳನ್ನು ಬೆಚ್ಚಗಿನ, ಬೆಳಕಿರುವ ಜಾಗದಲ್ಲಿ ಇಡಿ.',
        'ಬೀಜ ಮೊಳಕೆಯೊಡೆಯುವವರೆಗೆ ಸ್ವಲ್ಪ ತೇವ ಇರಲಿ.',
        'ಅತಿಯಾಗಿ ನೀರು ಹಾಕುವುದನ್ನು ತಪ್ಪಿಸಿ.',
        'ಬೇರುಗಳು ಬಲವಾದ ಮೇಲೆ ಸಸಿಗಳನ್ನು ಬದಲಾಯಿಸಿ.',
      ],
      seedsSpeakText:
        'ಬೀಜಗಳಿಂದ ಬೆಳೆಸುವ ವಿಧಾನ. ಒಂದು: ಕೋಕೋಪೀಟ್ ಮಿಶ್ರಣ ಬಳಸಿ. ಎರಡು: ಬೆಳಕಿರುವ ಜಾಗದಲ್ಲಿ ಇಡಿ. ಮೂರು: ಸ್ವಲ್ಪ ತೇವ ಇರಲಿ. ನಾಲ್ಕು: ಅತಿಯಾಗಿ ನೀರು ಹಾಕಬೇಡಿ. ಐದು: ಬೇರುಗಳು ಬಲವಾದ ಮೇಲೆ ಸಸಿಗಳನ್ನು ಬದಲಾಯಿಸಿ.',
    },
    delivery: {
      heading: 'ಡೆಲಿವರಿ ಮಾಹಿತಿ',
      description:
        'ವಿವಿಧ ಸ್ಥಳಗಳಿಗೆ ಡೆಲಿವರಿ ಲಭ್ಯವಿದೆ. ಸಾರಿಗೆ ಶುಲ್ಕಗಳು ಸ್ಥಳ ಮತ್ತು ಡೆಲಿವರಿ ಅಗತ್ಯಗಳ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತವೆ. ವಿವರಗಳಿಗಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      tableItem: 'ವಸ್ತು',
      tableArea: 'ಪ್ರದೇಶ',
      tableDetails: 'ರವಾನೆ ಮತ್ತು ಸಾರಿಗೆ',
      rows: [
        {
          item: 'ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಸಸಿಗಳು',
          area: 'ತೆಲಂಗಾಣ ಮತ್ತು ಹೊರ ರಾಜ್ಯಗಳು',
          details: 'ಪಾಲಿಬ್ಯಾಗ್‌ಗಳಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಪ್ಯಾಕ್ ಮಾಡಿ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
        },
        {
          item: 'ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಬೀಜಗಳು',
          area: 'ಭಾರತದಾದ್ಯಂತ',
          details: 'ಕನಿಷ್ಠ ಆರ್ಡರ್: 500 ಗ್ರಾಂ. ಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ ರವಾನೆ.',
        },
      ],
      note: 'ಸಾರಿಗೆ ವಿವರ ತಿಳಿಯಲು ನಿಮ್ಮ ಊರು ಅಥವಾ ಪಿನ್ ಕೋಡ್ ಮತ್ತು ಪ್ರಮಾಣವನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ.',
      button: 'ಡೆಲಿವರಿ ಶುಲ್ಕ ಕೇಳಿ',
      whatsappMessage: 'ನಮಸ್ಕಾರ ಶೆಗೋಲಾ ನರ್ಸರಿ, ನನ್ನ ಸ್ಥಳಕ್ಕೆ ಡೆಲಿವರಿ ಶುಲ್ಕ ತಿಳಿಸಿ.',
      speakText:
        'ಡೆಲಿವರಿ ಮಾಹಿತಿ. ವಿವಿಧ ಸ್ಥಳಗಳಿಗೆ ಡೆಲಿವರಿ ಲಭ್ಯವಿದೆ. ಸಾರಿಗೆ ಶುಲ್ಕಗಳು ಸ್ಥಳ ಮತ್ತು ಅಗತ್ಯಗಳ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತವೆ.',
    },
    contact: {
      heading: 'ಸಂಪರ್ಕಿಸಿ',
      description: 'ಸ್ಟಾಕ್, ಬೆಲೆ ಮತ್ತು ಡೆಲಿವರಿ ವಿವರಗಳಿಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ, ಕರೆ ಮಾಡಿ ಅಥವಾ ಇಮೇಲ್ ಕಳುಹಿಸಿ.',
      orderWhatsapp: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ',
      callNow: 'ಈಗಲೇ ಕರೆ ಮಾಡಿ',
      whatsappPhoneLabel: 'ವಾಟ್ಸಾಪ್ ಮತ್ತು ಫೋನ್',
      emailLabel: 'ಇಮೇಲ್',
      locationsLabel: 'ಸ್ಥಳಗಳು',
      whatsappMessage: 'ನಮಸ್ಕಾರ ಶೆಗೋಲಾ ನರ್ಸರಿ, ಆಫ್ರಿಕನ್ ಬ್ಲ್ಯಾಕ್‌ವುಡ್ ಬಗ್ಗೆ ವಿಚಾರಿಸಬೇಕು.',
      speakText: 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆ 9 6 7 6 2 3 2 7 0 0.',
    },
    footer: {
      locationLine: 'ಕುರ್ಚಪಲ್ಲಿ · ರಘುನಾಥಪಲ್ಲಿ · ಸ್ಟೇಷನ್ ಘನ್‌ಪುರ್, ತೆಲಂಗಾಣ',
      rights: 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    },
    floatingWhatsappLabel: 'ಶೆಗೋಲಾ ನರ್ಸರಿಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
  },
  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      products: 'उत्पादने',
      about: 'आमच्याबद्दल',
      growingGuide: 'लागवड माहिती',
      delivery: 'डिलिव्हरी',
      contact: 'संपर्क',
      whatsapp: 'व्हॉट्सॲप',
      orderWhatsapp: 'व्हॉट्सॲपवर ऑर्डर करा',
      openMenu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
    },
    audio: {
      listen: 'ऐका',
      stop: 'थांबवा',
      unsupported: 'या ब्राउझरमध्ये ऑडिओ वाचण्याची सुविधा नाही.',
      noVoice: 'या उपकरणात मराठी आवाज उपलब्ध नाही. कृपया सेटिंग्जमध्ये मराठी आवाज जोडा.',
    },
    hero: {
      locationLine: 'कुरचापल्ली · रघुनाथपल्ली · स्टेशन घनपूर · तेलंगणा',
      title: 'आफ्रिकन ब्लॅकवुड रोपे आणि बियाणे',
      description:
        'शेगोला नर्सरी तेलंगणामध्ये मजबूत आफ्रिकन ब्लॅकवुड (Dalbergia melanoxylon) रोपे तयार करते आणि आयात केलेल्या दर्जेदार बियाण्यांचा पुरवठा करते. स्टॉक आणि ऑर्डरसाठी व्हॉट्सॲपवर संपर्क साधा.',
      orderWhatsapp: 'व्हॉट्सॲपवर ऑर्डर करा',
      viewProducts: 'उत्पादने पहा',
      statSaplingsLabel: 'रोपे',
      statSaplingsValue: '₹300 / रोप पासून',
      statSeedsLabel: 'आयात बियाणे',
      statSeedsValue: '₹50 / ग्रॅम',
      statPhoneLabel: 'व्हॉट्सॲप आणि कॉल',
      whatsappMessage:
        'नमस्कार शेगोला नर्सरी, मला आफ्रिकन ब्लॅकवुडची रोपे किंवा बियाणे ऑर्डर करायची आहेत.',
      speakText:
        'शेगोला नर्सरी. आफ्रिकन ब्लॅकवुड रोपे आणि बियाणे. रोपे 300 रुपये प्रति रोप पासून सुरू. आयात बियाणे 50 रुपये प्रति ग्रॅम.',
    },
    products: {
      heading: 'आमची उत्पादने',
      subtitle: 'स्टॉक आणि डिलिव्हरीसाठी आवश्यक प्रमाण व गावाचे नाव व्हॉट्सॲपवर पाठवा.',
      transportNote: 'वाहतूक खर्च वेगळा असून ठिकाणानुसार ठरतो.',
      saplings: {
        title: 'आफ्रिकन ब्लॅकवुड रोपे',
        price: '₹300 पासून',
        unit: '/ रोप',
        points: [
          'साधारण उंची अंदाजे 1.5 फूट.',
          'उंच रोपे उपलब्ध आहेत. उंचीनुसार किंमत बदलते.',
          'मजबूत पॉलिबॅगमध्ये लागवडीसाठी तयार.',
        ],
        button: 'रोपांसाठी संपर्क करा',
        imageAlt: 'काळ्या पॉलिबॅगमधील आफ्रिकन ब्लॅकवुड रोप',
        whatsappMessage:
          'नमस्कार शेगोला नर्सरी, कृपया आफ्रिकन ब्लॅकवुड रोपांची उंची, किंमत आणि डिलिव्हरी माहिती द्या.',
        speakText:
          'आफ्रिकन ब्लॅकवुड रोपे, 300 रुपये प्रति रोप पासून. साधारण उंची 1.5 फूट. उंच रोपेही उपलब्ध आहेत.',
      },
      seeds: {
        title: 'आफ्रिकन ब्लॅकवुड बियाणे',
        price: '₹50',
        unit: '/ ग्रॅम',
        points: [
          'आयात केलेल्या दर्जेदार बियाणे.',
          'किमान ऑर्डर: 500 ग्रॅम.',
          'नर्सरी आणि शेतकऱ्यांसाठी उपयुक्त.',
        ],
        button: 'बियाणांसाठी संपर्क करा',
        imageAlt: 'आयात केलेले आफ्रिकन ब्लॅकवुड बियाणे',
        whatsappMessage:
          'नमस्कार शेगोला नर्सरी, आफ्रिकन ब्लॅकवुड बियाणे (₹50 / ग्रॅम) बद्दल माहिती द्या.',
        speakText:
          'आफ्रिकन ब्लॅकवुड बियाणे, 50 रुपये प्रति ग्रॅम. किमान ऑर्डर 500 ग्रॅम.',
      },
    },
    about: {
      heading: 'आमच्याबद्दल',
      paragraph1:
        'शेगोला नर्सरी शेतकरी व वृक्षप्रेमींसाठी आफ्रिकन ब्लॅकवुडची रोपे तयार करते आणि आयात केलेल्या दर्जेदार बियाण्यांचा पुरवठा करते.',
      paragraph2:
        'सर्व ऑर्डर थेट व्हॉट्सॲप, फोन किंवा ईमेलद्वारे घेतल्या जातात.',
      whyHeading: 'आफ्रिकन ब्लॅकवुड का लावावे?',
      highlights: [
        'शेत, बाग आणि फार्महाऊसच्या बांधावर लावण्यासाठी उत्तम.',
        'रक्तचंदन आणि चंदन बागेत होस्ट झाड म्हणून लावता येते.',
        'कमी पाणी लागते. पहिल्या 2 वर्षांत आठवड्यातून दोनदा पाणी पुरेसे.',
        'तांबडी, मुरमाड आणि वालुकामय जमिनीतही वाढते.',
        'गायी, शेळ्या आणि माकडे साधारणपणे हे झाड खात नाहीत.',
        'तेलंगणाच्या जमिनीत पूर्ण वाढण्यासाठी 20 ते 25 वर्षे लागतात.',
      ],
      locations: [
        {
          title: 'कुरचापल्ली आणि रघुनाथपल्ली',
          detail: 'कुरचापल्ली (गाव), रघुनाथपल्ली (मंडळ), जनगाव जिल्हा – 506252, तेलंगणा',
        },
        {
          title: 'स्टेशन घनपूर',
          detail: 'स्टेशन घनपूर, जनगाव / वारंगळ जिल्हा, तेलंगणा',
        },
      ],
      sheetButton: 'नर्सरी माहिती पत्रक पहा',
      sheetTitle: 'शेगोला नर्सरी माहिती',
      sheetClose: 'बंद करा',
      sheetAlt: 'शेगोला नर्सरी माहिती पत्रक',
      imageAlt: 'शेगोला नर्सरीतील आफ्रिकन ब्लॅकवुडची रोपे',
      speakText:
        'आमच्याबद्दल. शेगोला नर्सरी तेलंगणामध्ये आफ्रिकन ब्लॅकवुड रोपे आणि आयात बियाणे पुरवते. कमी पाण्यात वाढते आणि बांधावर लावण्यासाठी उत्तम.',
    },
    growingGuide: {
      heading: 'लागवड माहिती',
      subtitle: 'रोपे आणि बियाणे लावण्यासाठी सोप्या पायऱ्या.',
      saplingsTitle: 'रोपे लावण्याची पद्धत',
      saplingsSteps: [
        'चांगले ऊन असलेली आणि पाण्याचा निचरा होणारी जागा निवडा.',
        'प्रत्येक रोपासाठी 2 × 2 फुटांचा खड्डा घ्या.',
        'मुळांना धक्का न लावता पॉलिबॅग काढून रोप लावा.',
        'लागवडीनंतर मध्यम पाणी द्या, पाणी साचू देऊ नका.',
        'पहिल्या 2 वर्षांत आठवड्यातून दोनदा पाणी द्या.',
      ],
      saplingsSpeakText:
        'रोपे लावण्याची पद्धत. एक: ऊन असलेली जागा निवडा. दोन: 2 बाय 2 फुटांचा खड्डा घ्या. तीन: पॉलिबॅग काढून रोप लावा. चार: मध्यम पाणी द्या. पाच: आठवड्यातून दोनदा पाणी द्या.',
      seedsTitle: 'बियाणांपासून वाढवण्याची पद्धत',
      seedsSteps: [
        'नर्सरी ट्रे किंवा पॉलिबॅगमध्ये हलके कोकोपीट मिश्रण वापरा.',
        'ट्रे उबदार आणि उजेडाच्या ठिकाणी ठेवा.',
        'बिया उगवेपर्यंत कोकोपीट थोडे ओलसर ठेवा.',
        'जास्त पाणी देणे टाळा.',
        'मुळे मजबूत झाल्यावर रोपे स्थलांतरित करा.',
      ],
      seedsSpeakText:
        'बियाणांपासून वाढवण्याची पद्धत. एक: कोकोपीट मिश्रण वापरा. दोन: उजेडाच्या ठिकाणी ठेवा. तीन: कोकोपीट थोडे ओलसर ठेवा. चार: जास्त पाणी देऊ नका. पाच: मुळे मजबूत झाल्यावर रोपे हलवा.',
    },
    delivery: {
      heading: 'डिलिव्हरी माहिती',
      description:
        'विविध ठिकाणी डिलिव्हरी उपलब्ध आहे. वाहतूक खर्च ठिकाण आणि डिलिव्हरी गरजेनुसार ठरतो. माहितीसाठी संपर्क साधा.',
      tableItem: 'वस्तू',
      tableArea: 'क्षेत्र',
      tableDetails: 'पॅकिंग आणि वाहतूक',
      rows: [
        {
          item: 'आफ्रिकन ब्लॅकवुड रोपे',
          area: 'तेलंगणा आणि इतर राज्ये',
          details: 'पॉलिबॅगमध्ये सुरक्षित पॅकिंग करून पाठवली जातात.',
        },
        {
          item: 'आफ्रिकन ब्लॅकवुड बियाणे',
          area: 'संपूर्ण भारत',
          details: 'किमान ऑर्डर: 500 ग्रॅम. ठिकाणानुसार पाठवण्याची सोय.',
        },
      ],
      note: 'वाहतूक खर्चासाठी तुमचे शहर किंवा पिनकोड आणि प्रमाण व्हॉट्सॲपवर पाठवा.',
      button: 'डिलिव्हरी खर्च विचारा',
      whatsappMessage: 'नमस्कार शेगोला नर्सरी, माझ्या ठिकाणासाठी डिलिव्हरी खर्च सांगा.',
      speakText:
        'डिलिव्हरी माहिती. विविध ठिकाणी डिलिव्हरी उपलब्ध आहे. वाहतूक खर्च ठिकाण आणि डिलिव्हरी गरजेनुसार ठरतो.',
    },
    contact: {
      heading: 'संपर्क',
      description: 'स्टॉक, किंमत आणि डिलिव्हरी माहितीसाठी व्हॉट्सॲप करा, कॉल करा किंवा ईमेल पाठवा.',
      orderWhatsapp: 'व्हॉट्सॲपवर ऑर्डर करा',
      callNow: 'आत्ता कॉल करा',
      whatsappPhoneLabel: 'व्हॉट्सॲप आणि फोन',
      emailLabel: 'ईमेल',
      locationsLabel: 'ठिकाणे',
      whatsappMessage: 'नमस्कार शेगोला नर्सरी, मला आफ्रिकन ब्लॅकवुडबद्दल विचारायचे आहे.',
      speakText: 'संपर्क क्रमांक 9 6 7 6 2 3 2 7 0 0.',
    },
    footer: {
      locationLine: 'कुरचापल्ली · रघुनाथपल्ली · स्टेशन घनपूर, तेलंगणा',
      rights: 'सर्व हक्क राखीव.',
    },
    floatingWhatsappLabel: 'शेगोला नर्सरीला व्हॉट्सॲप करा',
  },
};
