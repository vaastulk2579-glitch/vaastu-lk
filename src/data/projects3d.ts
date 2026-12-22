export type ProjectGroupId =
  | 'exterior'
  | 'morenthuduwa'
  | 'amila'
  | 'chanaka'
  | 'pradeep'
  | 'wimalarathna'
  | 'asha'
  | 'deepa';

export interface ProjectGroupMeta {
  id: ProjectGroupId;
  labelSi: string;
  labelEn: string;
}

export interface ProjectItem {
  id: string;
  group: ProjectGroupId;
  image: string;
  titleSi: string;
  titleEn: string;
  tagSi: string;
  tagEn: string;
}

export const PROJECT_GROUPS: ProjectGroupMeta[] = [
  { id: 'exterior', labelSi: '3D පෙනුම', labelEn: '3D Exterior Views' },
  { id: 'morenthuduwa', labelSi: 'මොරොන්තුඩුව ලක්දිනු', labelEn: 'Morenthuduwa Lakdinu' },
  { id: 'amila', labelSi: 'අමිල මහතා', labelEn: 'Mr. Amila' },
  { id: 'chanaka', labelSi: 'චානක මහතා', labelEn: 'Mr. Chanaka' },
  { id: 'pradeep', labelSi: 'ප්‍රදීප් මහතා', labelEn: 'Mr. Pradeep' },
  { id: 'wimalarathna', labelSi: 'W.A. විමලරත්න මහතා', labelEn: 'Mr. W.A. Wimalarathna' },
  { id: 'asha', labelSi: 'ආශා මහත්මිය', labelEn: 'Mrs. Asha' },
  { id: 'deepa', labelSi: 'දීපා මහත්මිය', labelEn: 'Mrs. Deepa' },
];

export const PROJECTS_3D: ProjectItem[] = [
  // 3D Exterior Views (14)
  {
    id: 'ext-aus-1',
    group: 'exterior',
    image: '/projects/3d/3d-images/AUS 1 1.jpg',
    titleSi: 'ඕස්ට්‍රේලියානු නිවාස 3D සැලසුම 01',
    titleEn: 'Australia Residence 3D Design 01',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-aus-2',
    group: 'exterior',
    image: '/projects/3d/3d-images/AUS 2.jpg',
    titleSi: 'ඕස්ට්‍රේලියානු නිවාස 3D සැලසුම 02',
    titleEn: 'Australia Residence 3D Design 02',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-aus-3',
    group: 'exterior',
    image: '/projects/3d/3d-images/AUS 3.jpg',
    titleSi: 'ඕස්ට්‍රේලියානු නිවාස 3D සැලසුම 03',
    titleEn: 'Australia Residence 3D Design 03',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-bomiriya',
    group: 'exterior',
    image: '/projects/3d/3d-images/Bomiriya Sandamali.jpg',
    titleSi: 'බෝමිරිය සඳමාලි මහත්මියගේ නිවස',
    titleEn: 'Bomiriya Mrs. Sandamali Residence',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-onuri',
    group: 'exterior',
    image: '/projects/3d/3d-images/Miss. Onuri.jpg',
    titleSi: 'ඔනුරි මෙනවියගේ නිවස',
    titleEn: 'Miss. Onuri Residence',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-vipula',
    group: 'exterior',
    image: '/projects/3d/3d-images/Mr. Vipula.jpg',
    titleSi: 'විපුල මහතාගේ නිවස',
    titleEn: 'Mr. Vipula Residence',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-asoka',
    group: 'exterior',
    image: '/projects/3d/3d-images/Mr.Asoka Mawaramandiya.jpg',
    titleSi: 'මාවරමණ්ඩිය අශෝක මහතාගේ නිවස',
    titleEn: 'Mr. Asoka Residence (Mawaramandiya)',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-chandana',
    group: 'exterior',
    image: '/projects/3d/3d-images/Mr.Chandana Gampaha.jpg',
    titleSi: 'ගම්පහ චන්දන මහතාගේ නිවස',
    titleEn: 'Mr. Chandana Residence (Gampaha)',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-fonseka',
    group: 'exterior',
    image: '/projects/3d/3d-images/Mr.Fonseka Galanigama.jpg',
    titleSi: 'ගලනිගම ෆොන්සේකා මහතාගේ නිවස',
    titleEn: 'Mr. Fonseka Residence (Galanigama)',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-indika',
    group: 'exterior',
    image: '/projects/3d/3d-images/Mr.Indika Chilaw.jpg',
    titleSi: 'හලාවත ඉන්දික මහතාගේ නිවස',
    titleEn: 'Mr. Indika Residence (Chilaw)',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-sujith',
    group: 'exterior',
    image: '/projects/3d/3d-images/Mr.Sujith.jpg',
    titleSi: 'සුජිත් මහතාගේ නිවස',
    titleEn: 'Mr. Sujith Residence',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-udesh',
    group: 'exterior',
    image: '/projects/3d/3d-images/Mr.Udesh.jpg',
    titleSi: 'උදේෂ් මහතාගේ නිවස',
    titleEn: 'Mr. Udesh Residence',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-gauri',
    group: 'exterior',
    image: '/projects/3d/3d-images/Mrs.Gauri Gonaduwa.jpg',
    titleSi: 'ගෝනදූව ගෞරි මහත්මියගේ නිවස',
    titleEn: 'Mrs. Gauri Residence (Gonaduwa)',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'ext-ishani',
    group: 'exterior',
    image: '/projects/3d/3d-images/Siddamulla Ishani.jpg',
    titleSi: 'සිද්ධමුල්ල ඉෂානි මහත්මියගේ නිවස',
    titleEn: 'Mrs. Ishani Residence (Siddamulla)',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },

  // Morenthuduwa Lakdinu (4)
  {
    id: 'mor-front',
    group: 'morenthuduwa',
    image: '/projects/3d/morenthuduwa-lakdinu/FRONT ELEVATION 1.jpg',
    titleSi: 'මොරොන්තුඩුව ලක්දිනු නිවස — ඉදිරිපස පෙනුම',
    titleEn: 'Morenthuduwa Lakdinu — Front Elevation',
    tagSi: '3D Front Elevation',
    tagEn: '3D Front Elevation',
  },
  {
    id: 'mor-ground',
    group: 'morenthuduwa',
    image: '/projects/3d/morenthuduwa-lakdinu/GROUND FLOOR.jpg',
    titleSi: 'මොරොන්තුඩුව ලක්දිනු නිවස — බිම් මහල',
    titleEn: 'Morenthuduwa Lakdinu — Ground Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'mor-first',
    group: 'morenthuduwa',
    image: '/projects/3d/morenthuduwa-lakdinu/FIRST FLOOR.jpg',
    titleSi: 'මොරොන්තුඩුව ලක්දිනු නිවස — පළමු මහල',
    titleEn: 'Morenthuduwa Lakdinu — First Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'mor-roof',
    group: 'morenthuduwa',
    image: '/projects/3d/morenthuduwa-lakdinu/ROOF TERRACE.jpg',
    titleSi: 'මොරොන්තුඩුව ලක්දිනු නිවස — Roof Terrace',
    titleEn: 'Morenthuduwa Lakdinu — Roof Terrace',
    tagSi: '3D Roof Terrace',
    tagEn: '3D Roof Terrace',
  },

  // Mr. Amila (4)
  {
    id: 'amila-ext',
    group: 'amila',
    image: '/projects/3d/mr-amila/Mr.Amila.jpg',
    titleSi: 'අමිල මහතාගේ නිවස — 3D පෙනුම',
    titleEn: 'Mr. Amila Residence — 3D Exterior',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'amila-ground',
    group: 'amila',
    image: '/projects/3d/mr-amila/1 Ground Floor.jpg',
    titleSi: 'අමිල මහතාගේ නිවස — බිම් මහල',
    titleEn: 'Mr. Amila Residence — Ground Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'amila-first',
    group: 'amila',
    image: '/projects/3d/mr-amila/2 First  Floor.jpg',
    titleSi: 'අමිල මහතාගේ නිවස — පළමු මහල',
    titleEn: 'Mr. Amila Residence — First Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'amila-terrace',
    group: 'amila',
    image: '/projects/3d/mr-amila/3 Terrace.jpg',
    titleSi: 'අමිල මහතාගේ නිවස — Terrace',
    titleEn: 'Mr. Amila Residence — Terrace',
    tagSi: '3D Terrace Plan',
    tagEn: '3D Terrace Plan',
  },

  // Mr. Chanaka (3)
  {
    id: 'chanaka-ext',
    group: 'chanaka',
    image: '/projects/3d/mr-chanaka/Mr. Chanaka 1.jpg',
    titleSi: 'චානක මහතාගේ නිවස — 3D පෙනුම',
    titleEn: 'Mr. Chanaka Residence — 3D Exterior',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'chanaka-ground',
    group: 'chanaka',
    image: '/projects/3d/mr-chanaka/1 Ground floor.jpg',
    titleSi: 'චානක මහතාගේ නිවස — බිම් මහල',
    titleEn: 'Mr. Chanaka Residence — Ground Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'chanaka-first',
    group: 'chanaka',
    image: '/projects/3d/mr-chanaka/2 First floor.jpg',
    titleSi: 'චානක මහතාගේ නිවස — පළමු මහල',
    titleEn: 'Mr. Chanaka Residence — First Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },

  // Mr. Pradeep (4)
  {
    id: 'pradeep-ext',
    group: 'pradeep',
    image: '/projects/3d/mr-pradeep/Mr.Padeep.jpg',
    titleSi: 'ප්‍රදීප් මහතාගේ නිවස — 3D පෙනුම',
    titleEn: 'Mr. Pradeep Residence — 3D Exterior',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'pradeep-ground',
    group: 'pradeep',
    image: '/projects/3d/mr-pradeep/1 Ground Floor.jpg',
    titleSi: 'ප්‍රදීප් මහතාගේ නිවස — බිම් මහල',
    titleEn: 'Mr. Pradeep Residence — Ground Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'pradeep-first',
    group: 'pradeep',
    image: '/projects/3d/mr-pradeep/2 First Floor.jpg',
    titleSi: 'ප්‍රදීප් මහතාගේ නිවස — පළමු මහල',
    titleEn: 'Mr. Pradeep Residence — First Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'pradeep-terrace',
    group: 'pradeep',
    image: '/projects/3d/mr-pradeep/3 Terrace.jpg',
    titleSi: 'ප්‍රදීප් මහතාගේ නිවස — Terrace',
    titleEn: 'Mr. Pradeep Residence — Terrace',
    tagSi: '3D Terrace Plan',
    tagEn: '3D Terrace Plan',
  },

  // Mr. W.A. Wimalarathna (4)
  {
    id: 'wim-ext',
    group: 'wimalarathna',
    image: '/projects/3d/mr-wimalarathna/Mr.Wimalasiri.jpg',
    titleSi: 'W.A. විමලරත්න මහතාගේ නිවස — 3D පෙනුම',
    titleEn: 'Mr. W.A. Wimalarathna — 3D Exterior',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'wim-ground',
    group: 'wimalarathna',
    image: '/projects/3d/mr-wimalarathna/1 Ground Floor.jpg',
    titleSi: 'W.A. විමලරත්න මහතාගේ නිවස — බිම් මහල',
    titleEn: 'Mr. W.A. Wimalarathna — Ground Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'wim-first',
    group: 'wimalarathna',
    image: '/projects/3d/mr-wimalarathna/2 First Floor 2.jpg',
    titleSi: 'W.A. විමලරත්න මහතාගේ නිවස — පළමු මහල',
    titleEn: 'Mr. W.A. Wimalarathna — First Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'wim-terrace',
    group: 'wimalarathna',
    image: '/projects/3d/mr-wimalarathna/3 Terrace.jpg',
    titleSi: 'W.A. විමලරත්න මහතාගේ නිවස — Terrace',
    titleEn: 'Mr. W.A. Wimalarathna — Terrace',
    tagSi: '3D Terrace Plan',
    tagEn: '3D Terrace Plan',
  },

  // Mrs. Asha (3)
  {
    id: 'asha-ext',
    group: 'asha',
    image: '/projects/3d/mrs-asha/Mrs.Asha.jpg',
    titleSi: 'ආශා මහත්මියගේ නිවස — 3D පෙනුම',
    titleEn: 'Mrs. Asha Residence — 3D Exterior',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'asha-ground',
    group: 'asha',
    image: '/projects/3d/mrs-asha/1 Ground floor.jpg',
    titleSi: 'ආශා මහත්මියගේ නිවස — බිම් මහල',
    titleEn: 'Mrs. Asha Residence — Ground Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'asha-first',
    group: 'asha',
    image: '/projects/3d/mrs-asha/2 First Floor.jpg',
    titleSi: 'ආශා මහත්මියගේ නිවස — පළමු මහල',
    titleEn: 'Mrs. Asha Residence — First Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },

  // Mrs. Deepa (4)
  {
    id: 'deepa-ext',
    group: 'deepa',
    image: '/projects/3d/mrs-deepa/Mrs Deepa.jpg',
    titleSi: 'දීපා මහත්මියගේ නිවස — 3D පෙනුම',
    titleEn: 'Mrs. Deepa Residence — 3D Exterior',
    tagSi: '3D Exterior Design',
    tagEn: '3D Exterior Design',
  },
  {
    id: 'deepa-ground',
    group: 'deepa',
    image: '/projects/3d/mrs-deepa/1 Ground Floor.jpg',
    titleSi: 'දීපා මහත්මියගේ නිවස — බිම් මහල',
    titleEn: 'Mrs. Deepa Residence — Ground Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'deepa-first',
    group: 'deepa',
    image: '/projects/3d/mrs-deepa/2 First Floor.jpg',
    titleSi: 'දීපා මහත්මියගේ නිවස — පළමු මහල',
    titleEn: 'Mrs. Deepa Residence — First Floor',
    tagSi: '3D Floor Plan',
    tagEn: '3D Floor Plan',
  },
  {
    id: 'deepa-terrace',
    group: 'deepa',
    image: '/projects/3d/mrs-deepa/3 Terrace.jpg',
    titleSi: 'දීපා මහත්මියගේ නිවස — Terrace',
    titleEn: 'Mrs. Deepa Residence — Terrace',
    tagSi: '3D Terrace Plan',
    tagEn: '3D Terrace Plan',
  },
];
