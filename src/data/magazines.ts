export interface MagazineItem {
  id: string;
  issueNumber: string;
  titleSi: string;
  titleEn: string;
  subtitleSi: string;
  subtitleEn: string;
  pdfUrl: string;
  coverUrl?: string;
  isCustom?: boolean;
  createdAt?: string;
}

export const BUILTIN_MAGAZINES: MagazineItem[] = [
  {
    id: 'mag-01',
    issueNumber: '01',
    titleSi: 'වාස්තු සඟරාව — කලාපය 01',
    titleEn: 'Vaastu Magazine — Issue 01',
    subtitleSi: 'නිවාස සැලසුම් සහ වාස්තු විද්‍යා මූලධර්ම',
    subtitleEn: 'House Planning & Vaastu Principles',
    pdfUrl: '/magazines/magazine-01.pdf',
    coverUrl: '/magazines/covers/magazine-01.jpg',
  },
  {
    id: 'mag-02',
    issueNumber: '02',
    titleSi: 'වාස්තු සඟරාව — කලාපය 02',
    titleEn: 'Vaastu Magazine — Issue 02',
    subtitleSi: 'ගෘහ පිණ්ඩ, දිශා සහ නවීන නිවාස',
    subtitleEn: 'Griha Pinda, Directions & Modern Homes',
    pdfUrl: '/magazines/magazine-02.pdf',
    coverUrl: '/magazines/covers/magazine-02.jpg',
  },
  {
    id: 'mag-03',
    issueNumber: '03',
    titleSi: 'වාස්තු සඟරාව — කලාපය 03',
    titleEn: 'Vaastu Magazine — Issue 03',
    subtitleSi: 'ඉඩම් තෝරාගැනීම සහ වාස්තු පිළියම්',
    subtitleEn: 'Land Selection & Practical Vaastu Remedies',
    pdfUrl: '/magazines/magazine-03.pdf',
    coverUrl: '/magazines/covers/magazine-03.jpg',
  },
  {
    id: 'mag-04',
    issueNumber: '04',
    titleSi: 'වාස්තු සඟරාව — කලාපය 04',
    titleEn: 'Vaastu Magazine — Issue 04',
    subtitleSi: '2025 විශේෂ කලාපය — 3D සැලසුම් හා උපදෙස්',
    subtitleEn: '2025 Special Edition — 3D Plans & Insights',
    pdfUrl: '/magazines/magazine-04.pdf',
    coverUrl: '/magazines/covers/magazine-04.jpg',
  },
  {
    id: 'mag-05',
    issueNumber: '05',
    titleSi: 'වාස්තු සඟරාව — කලාපය 05',
    titleEn: 'Vaastu Magazine — Issue 05',
    subtitleSi: 'නවීන ශ්‍රී ලාංකික ගෘහ නිර්මාණ ශිල්පය',
    subtitleEn: 'Contemporary Sri Lankan Architecture',
    pdfUrl: '/magazines/magazine-05.pdf',
    coverUrl: '/magazines/covers/magazine-05.jpg',
  },
];
