export interface FaqItem {
  id: string;
  questionSi: string;
  questionEn: string;
  answerSi: string;
  answerEn: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'consultation-modes',
    questionSi: 'වාස්තු උපදේශන සේවා ලබාගත හැකි ආකාර මොනවාද?',
    questionEn: 'What consultation formats are available?',
    answerSi:
      'මහරගම Vaastu Centre කාර්යාලයේදී, Zoom/WhatsApp හරහා Online මගින්, හෝ ඔබේ ඉඩමට/නිවසට පැමිණ (Site Visit) උපදේශන ලබාගත හැකිය.',
    answerEn:
      'Consultations are available in person at our Maharagama Vaastu Centre, online via Zoom/WhatsApp, or as an on-site visit to your property.',
  },
  {
    id: 'site-visit-charges',
    questionSi: 'ස්ථානීය පරීක්ෂාවන් (Site Visit) සඳහා අමතර ගාස්තු අදාළ වේද?',
    questionEn: 'Are additional charges applied for on-site visits?',
    answerSi:
      'ඔව්. ස්ථානීය පරීක්ෂාවක් අවශ්‍ය වන විට දුර ප්‍රමාණය සහ ස්ථානය අනුව අමතර Site Visit ගාස්තුවක් එකතු වේ. වර්ග අඩි 2,000 ට වැඩි නිවාස සඳහා ගාස්තු ස්ථානය අනුව සාකච්ඡා කර තීරණය කෙරේ.',
    answerEn:
      'Yes. When an on-site visit is required, an additional site visit charge applies depending on distance and location. Fees for homes over 2,000 sq.ft are discussed based on location.',
  },
  {
    id: 'delivery-fees',
    questionSi: 'පොත් සහ වාස්තු මාලිමාව සඳහා කුරියර් ගාස්තු කොපමණද?',
    questionEn: 'What are the courier delivery charges for books and the compass?',
    answerSi:
      'රු. 5,000 ට අඩු භෞතික ඇණවුම් සඳහා දිවයින පුරා කුරියර් ගාස්තුව රු. 450 කි. රු. 5,000 හෝ ඊට වැඩි ඇණවුම් සඳහා කුරියර් ගාස්තු නොමිලේ. මහරගම කාර්යාලයෙන් අතින් ලබාගැනීමටද (Office Pickup) හැකිය.',
    answerEn:
      'Islandwide courier delivery is LKR 450 for physical orders under LKR 5,000, and free for orders of LKR 5,000 or more. Office pickup at Maharagama is also available.',
  },
  {
    id: 'payment-methods',
    questionSi: 'ගෙවීම් සිදු කරන්නේ කෙසේද?',
    questionEn: 'How do payments and order confirmations work?',
    answerSi:
      'Seylan Bank (මහරගම ශාඛාව) වෙත බැංකු තැන්පතු මගින් හෝ මහරගම කාර්යාලයේදී ගෙවීම් කළ හැකිය. ඔබ එවන WhatsApp පණිවිඩය ඇණවුම් ඉල්ලීමක් වන අතර, ගෙවීම් රිසිට්පත තහවුරු කිරීමෙන් පසු ඇණවුම ස්ථිර කෙරේ.',
    answerEn:
      'You can pay via bank deposit/transfer to our Seylan Bank (Maharagama) account or pay at our Maharagama office. Submitting via WhatsApp sends an inquiry, and your order is confirmed once payment is verified.',
  },
  {
    id: 'plan-formats',
    questionSi: 'සැලසුම් පරීක්ෂාව සඳහා එවිය යුතු ගොනු වර්ග මොනවාද?',
    questionEn: 'What floor plan formats are accepted for review?',
    answerSi:
      'PDF, CAD හෝ පැහැදිලි ඡායාරූප (JPG/PNG) ලෙස ඔබේ නිවාස සැලසුම WhatsApp හරහා යොමු කළ හැකිය.',
    answerEn:
      'You can share your proposed or existing floor plan as a PDF, CAD file, or clear image (JPG/PNG) via WhatsApp.',
  },
];
