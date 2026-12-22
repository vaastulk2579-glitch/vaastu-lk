export const SITE_CONFIG = {
  brandName: 'Vaastu.lk',
  brandTaglineSi: 'වාස්තු විද්‍යා උපදේශන, පර්යේෂණ හා අධ්‍යාපන ආයතනය',
  brandTaglineEn: 'Vaastu Planning Techniques & Research Institute',
  consultantNameSi: 'J. ගොඩකන්ද ආරච්චි (J. Godakanda Arachchi)',
  consultantNameEn: 'J. Godakanda Arachchi',
  domain: 'https://vaastu.lk',
  toolsUrl: 'https://vaastu.tools/si',
  contact: {
    // WhatsApp අංකය (9477... ආකෘතියෙන් - '+' හෝ හිස්තැන් නොමැතිව)
    whatsappNumber: '94777892057',
    phoneDisplay: '+94 77 789 2057',
    secondaryPhones: ['+94 77 789 2051', '+94 77 789 2017'],
    email: 'officevaastu@gmail.com',
    addressSi: 'Vaastu Centre, අංක 76/1, තුන්වන පටුමග, පිළියන්දල පාර, ගොඩිගමුව, මහරගම, ශ්‍රී ලංකාව.',
    addressEn: 'Vaastu Centre, No. 76/1, Third Lane, Piliyandala Road, Godigamuwa, Maharagama, Sri Lanka',
    youtubeUrl: 'https://www.youtube.com/@vaastulk',
    featuredYoutubeVideoId: 'gMslb_pqmz4',
    featuredYoutubeUrl: 'https://youtu.be/gMslb_pqmz4?si=pNq3Rb3mAjfaeb0M',
    facebookUrl: 'https://www.facebook.com/vaastulk',
    instagramUrl: 'https://www.instagram.com/jayathilakagodakandaarachchi/?hl=en',
    tiktokUrl: 'https://www.tiktok.com/@1956jga?lang=en',
    linkedinUrl: 'https://www.linkedin.com/in/j-godakanda-arachchi-ba5a54268/',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Vaastu+Centre,+No.+76%2F1,+Third+Lane,+Piliyandala+Road,+Godigamuwa,+Maharagama,+Sri+Lanka',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Vaastu+Centre,+No.+76%2F1,+Third+Lane,+Piliyandala+Road,+Godigamuwa,+Maharagama,+Sri+Lanka&output=embed',
  },
  bankAccounts: [
    {
      bankName: 'Seylan Bank',
      accountName: 'J.Godakanda Arachchi',
      accountNumber: '004013280125108',
      branch: 'Maharagama',
    },
  ],
  // Delivery / Shipping settings (පොත් තැපැල් හෝ කුරියර් ගාස්තු)
  deliveryFeeLkr: 450,
  freeDeliveryThresholdLkr: 5000,
} as const;

export interface VaastuToolLink {
  id: string;
  titleSi: string;
  titleEn: string;
  descriptionSi: string;
  descriptionEn: string;
  url: string;
  badgeSi: string;
  badgeEn: string;
}

export const VAASTU_TOOLS: VaastuToolLink[] = [
  {
    id: 'griha-pinda',
    titleSi: 'ගෘහ පිණ්ඩ ගණකය',
    titleEn: 'Griha Pinda Calculator',
    descriptionSi: 'නිවසේ දිග හා පළල අනුව නැකත, රාශිය, අය-වැය සහ පිණ්ඩ දෝෂ ක්ෂණිකව ගණනය කරන්න.',
    descriptionEn: 'Instantly calculate Nakshatra, Rashi, Aya-Vyaya, and Pinda measurements from floor dimensions.',
    url: 'https://vaastu.tools/si',
    badgeSi: 'ජනප්‍රියම ටූල් එක',
    badgeEn: 'Most Popular',
  },
  {
    id: 'vaastu-compass',
    titleSi: 'වාස්තු මාලිමාව',
    titleEn: 'Vaastu Compass',
    descriptionSi: 'ඔබේ දුරකථනය හරහා ඉඩමේ හෝ නිවසේ දිශාවන් සහ අෂ්ට දිශා කලාප නිවැරදිව හඳුනාගන්න.',
    descriptionEn: 'Accurately determine plot or house directions and the eight Vaastu zones using your device.',
    url: 'https://vaastu.tools/si',
    badgeSi: 'Digital Compass',
    badgeEn: 'Digital Compass',
  },
  {
    id: 'house-planner',
    titleSi: 'නිවාස සැලසුම් සහ ඇස්තමේන්තු',
    titleEn: 'House Planner & Estimators',
    descriptionSi: 'නවීන නිවාස සැලසුම් සඳහා වාස්තු උපදෙස් සහ ඉදිකිරීම් වියදම් ඇස්තමේන්තු ලබාගන්න.',
    descriptionEn: 'Get Vaastu-aligned house planning guidance and practical construction estimation utilities.',
    url: 'https://vaastu.tools/si',
    badgeSi: 'Planning Tools',
    badgeEn: 'Planning Tools',
  },
];
