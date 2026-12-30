export type VarietyCategory = 'Hibrida' | 'Manis' | 'Pulut' | 'Komposit';

export const HERO_CORN_IMAGE = '/src/assets/images/hero_corn_field_1798611609936.jpg';

export const CATEGORY_IMAGES: Record<VarietyCategory, string> = {
  Hibrida: '/src/assets/images/variety_hybrid_corn_1798611610330.jpg',
  Manis: '/src/assets/images/variety_sweet_corn_1798611609599.jpg',
  Pulut: '/src/assets/images/variety_waxy_corn_1798611611253.jpg',
  Komposit: '/src/assets/images/variety_composite_corn_1798611611517.jpg',
};

export type CriterionKey =
  | 'ketinggian'
  | 'curahHujan'
  | 'jenisTanah'
  | 'phTanah'
  | 'suhu'
  | 'irigasi'
  | 'tujuanTanam';

export interface ConditionOption {
  code: string;
  label: string;
  detail: string;
}

export interface CriterionGroup {
  key: CriterionKey;
  title: string;
  description: string;
  options: ConditionOption[];
}

export const CRITERIA_GROUPS: CriterionGroup[] = [
  {
    key: 'ketinggian',
    title: 'Ketinggian Lahan',
    description: 'Elevasi lokasi tanam di atas permukaan laut (mdpl).',
    options: [
      { code: 'G01', label: 'Dataran rendah (< 400 mdpl)', detail: 'Pesisir, lembah, atau hamparan luas' },
      { code: 'G02', label: 'Dataran menengah (400–800 mdpl)', detail: 'Perbukitan landai dan kaki gunung' },
      { code: 'G03', label: 'Dataran tinggi (> 800 mdpl)', detail: 'Kawasan pegunungan bersuhu sejuk' },
    ],
  },
  {
    key: 'curahHujan',
    title: 'Curah Hujan Tahunan',
    description: 'Rata-rata intensitas hujan selama musim tanam.',
    options: [
      { code: 'G04', label: 'Rendah (< 800 mm/thn)', detail: 'Wilayah beriklim kering atau tadah hujan' },
      { code: 'G05', label: 'Sedang (800–1.500 mm/thn)', detail: 'Ideal untuk sebagian besar varietas jagung' },
      { code: 'G06', label: 'Tinggi (> 1.500 mm/thn)', detail: 'Lahan basah dengan risiko penyakit bulai' },
    ],
  },
  {
    key: 'jenisTanah',
    title: 'Jenis Tanah',
    description: 'Karakteristik tekstur dan kesuburan media tanam.',
    options: [
      { code: 'G07', label: 'Aluvial / Lempung subur', detail: 'Gembur, menahan air dan hara dengan baik' },
      { code: 'G08', label: 'Andosol / Vulkanik', detail: 'Kaya bahan organik di area lereng gunung' },
      { code: 'G09', label: 'Regosol / Berpasir', detail: 'Porositas tinggi, cepat kering saat kemarau' },
      { code: 'G10', label: 'Liat / Podsolik masam', detail: 'Drainase agak lambat dan cenderung asam' },
    ],
  },
  {
    key: 'phTanah',
    title: 'pH Tanah',
    description: 'Tingkat keasaman tanah hasil pengukuran atau perkiraan.',
    options: [
      { code: 'G11', label: 'Asam (< 5,5)', detail: 'Memerlukan pengapuran dolomit dan varietas toleran' },
      { code: 'G12', label: 'Netral / Ideal (5,5–7,0)', detail: 'Penyerapan unsur hara NPK paling optimal' },
      { code: 'G13', label: 'Basa (> 7,0)', detail: 'Umumnya di tanah kapur atau kering beralkali' },
    ],
  },
  {
    key: 'suhu',
    title: 'Suhu Udara Rata-rata',
    description: 'Temperatur harian pada area penanaman.',
    options: [
      { code: 'G14', label: 'Sejuk (18–22 °C)', detail: 'Umur panen biasanya sedikit lebih panjang' },
      { code: 'G15', label: 'Optimal (23–28 °C)', detail: 'Mendukung pertumbuhan vegetatif dan pengisian biji' },
      { code: 'G16', label: 'Panas (> 28 °C)', detail: 'Penguapan tinggi, perlu ketahanan cekaman panas' },
    ],
  },
  {
    key: 'irigasi',
    title: 'Ketersediaan Air & Irigasi',
    description: 'Sumber pengairan utama selama satu siklus tanam.',
    options: [
      { code: 'G17', label: 'Tadah hujan', detail: 'Bergantung penuh pada jadwal turun hujan' },
      { code: 'G18', label: 'Semi-irigasi', detail: 'Pengairan tersedia pada fase kritis tanam dan berbunga' },
      { code: 'G19', label: 'Irigasi teknis penuh', detail: 'Suplai air terkontrol sepanjang musim tanam' },
    ],
  },
  {
    key: 'tujuanTanam',
    title: 'Tujuan Budidaya',
    description: 'Target hasil panen atau orientasi pasar utama Anda.',
    options: [
      { code: 'G20', label: 'Pipil kering / pakan ternak', detail: 'Fokus rendemen dan bobot hasil tinggi' },
      { code: 'G21', label: 'Konsumsi segar / jagung manis', detail: 'Rasa manis, tongkol seragam, panen muda' },
      { code: 'G22', label: 'Pangan lokal / olahan ketan', detail: 'Tekstur pulen, aroma khas, pasar tradisional' },
      { code: 'G23', label: 'Bibit mandiri / tahan kering', detail: 'Dapat ditanam ulang di lahan marjinal' },
    ],
  },
];

export type ConfidenceLevel = 1 | 0.8 | 0.6;

export const CONFIDENCE_OPTIONS: { value: ConfidenceLevel; label: string }[] = [
  { value: 1, label: 'Sangat Yakin (1,0)' },
  { value: 0.8, label: 'Yakin (0,8)' },
  { value: 0.6, label: 'Cukup Yakin (0,6)' },
];

export interface ExpertRule {
  code: string;
  weight: number; // Expert Certainty Factor (0..1)
  reason: string;
}

export interface CornVariety {
  id: string;
  name: string;
  category: VarietyCategory;
  image: string;
  summary: string;
  yieldPotential: string;
  harvestDays: string;
  elevationRange: string;
  diseaseResistance: string;
  spacing: string;
  fertilizerGuide: string;
  waterNeeds: string;
  originNote: string;
  rules: ExpertRule[];
}

export const CORN_VARIETIES: CornVariety[] = [
  {
    id: 'bisi-18',
    name: 'BISI-18',
    category: 'Hibrida',
    image: CATEGORY_IMAGES.Hibrida,
    summary: 'Varietas hibrida populer berdaya hasil tinggi dengan tongkol besar, pengisian biji penuh hingga ujung, dan batang kokoh tahan rebah.',
    yieldPotential: '12,0 ton/ha pipil kering',
    harvestDays: '100–105 HST',
    elevationRange: '0–800 mdpl',
    diseaseResistance: 'Tahan karat daun & bercak daun',
    spacing: '75 × 20 cm (1 biji/lubang)',
    fertilizerGuide: 'NPK 300 kg/ha dasar + Urea 250 kg/ha bertahap (21 & 42 HST)',
    waterNeeds: 'Sedang hingga tinggi, irigasi teratur saat berbunga',
    originNote: 'Standar utama petani jagung pipil dataran rendah hingga menengah.',
    rules: [
      { code: 'G01', weight: 0.82, reason: 'Beradaptasi sangat baik di dataran rendah (< 400 mdpl).' },
      { code: 'G02', weight: 0.72, reason: 'Tetap produktif stabil di dataran menengah (400–800 mdpl).' },
      { code: 'G05', weight: 0.84, reason: 'Curah hujan sedang mengoptimalkan penyerbukan dan pengisian tongkol.' },
      { code: 'G07', weight: 0.85, reason: 'Tanah aluvial/lempung subur memaksimalkan potensi rendemen biji.' },
      { code: 'G12', weight: 0.82, reason: 'pH tanah netral (5,5–7,0) menjamin penyerapan hara NPK penuh.' },
      { code: 'G15', weight: 0.8, reason: 'Suhu optimal 23–28 °C mempercepat pengisian biji bernas.' },
      { code: 'G19', weight: 0.84, reason: 'Irigasi teknis penuh mendukung hasil pipil di atas 10 ton/ha.' },
      { code: 'G18', weight: 0.65, reason: 'Masih layak pada semi-irigasi dengan manajemen air fase kritis.' },
      { code: 'G20', weight: 0.92, reason: 'Dirancang khusus untuk produksi pipil kering dan pakan ternak.' },
    ],
  },
  {
    id: 'pionir-p32',
    name: 'Pioneer P32 (Singa)',
    category: 'Hibrida',
    image: CATEGORY_IMAGES.Hibrida,
    summary: 'Hibrida tangguh dengan adaptasi luas pada lahan bercurah hujan sedang hingga tinggi serta ketahanan kuat terhadap penyakit bulai.',
    yieldPotential: '13,4 ton/ha pipil kering',
    harvestDays: '105–110 HST',
    elevationRange: '0–1.000 mdpl',
    diseaseResistance: 'Sangat tahan bulai & busuk batang',
    spacing: '70 × 20 cm (1 biji/lubang)',
    fertilizerGuide: 'NPK 350 kg/ha + Urea 300 kg/ha dalam 2 kali aplikasi susulan',
    waterNeeds: 'Sedang hingga tinggi, drainase baik',
    originNote: 'Pilihan unggul di sentra produksi jagung intensif dengan risiko bulai.',
    rules: [
      { code: 'G01', weight: 0.78, reason: 'Tumbuh optimal pada lahan dataran rendah berdrainase lancar.' },
      { code: 'G02', weight: 0.86, reason: 'Keunggulan adaptasi paling tinggi pada dataran menengah.' },
      { code: 'G03', weight: 0.55, reason: 'Masih dapat ditanam di dataran tinggi bawah dengan umur panen lebih panjang.' },
      { code: 'G06', weight: 0.86, reason: 'Tahan penyakit bulai sehingga aman pada curah hujan tinggi.' },
      { code: 'G05', weight: 0.76, reason: 'Curah hujan sedang tetap memberi pertumbuhan tongkol merata.' },
      { code: 'G08', weight: 0.82, reason: 'Sangat responsif di tanah vulkanik/andosol kaya bahan organik.' },
      { code: 'G07', weight: 0.78, reason: 'Respons pupuk tinggi pada tanah aluvial subur.' },
      { code: 'G12', weight: 0.82, reason: 'Ideal pada kondisi pH netral.' },
      { code: 'G15', weight: 0.8, reason: 'Fase berbunga optimal pada suhu 23–28 °C.' },
      { code: 'G19', weight: 0.85, reason: 'Potensi panen maksimal tercapai dengan irigasi teknis penuh.' },
      { code: 'G20', weight: 0.92, reason: 'Sangat unggul untuk panen pipil kering skala komersial.' },
    ],
  },
  {
    id: 'nk-212',
    name: 'NK-212 (Perkasa)',
    category: 'Hibrida',
    image: CATEGORY_IMAGES.Hibrida,
    summary: 'Jagung hibrida tahan kekeringan dan suhu panas dengan perakaran kuat serta tongkol rapat yang tahan serangan hama.',
    yieldPotential: '11,2 ton/ha pipil kering',
    harvestDays: '95–100 HST',
    elevationRange: '0–700 mdpl',
    diseaseResistance: 'Tahan cekaman kekeringan & hawar daun',
    spacing: '75 × 20 cm (1 biji/lubang)',
    fertilizerGuide: 'NPK 250 kg/ha + Urea 200 kg/ha + pupuk organik dasar',
    waterNeeds: 'Rendah hingga sedang',
    originNote: 'Dikenal stabil di lahan kering, tadah hujan, dan tanah berpasir.',
    rules: [
      { code: 'G01', weight: 0.85, reason: 'Sangat adaptif di dataran rendah bersuhu hangat.' },
      { code: 'G04', weight: 0.86, reason: 'Toleran pada curah hujan rendah (< 800 mm/thn).' },
      { code: 'G05', weight: 0.7, reason: 'Memberi hasil stabil saat curah hujan sedang.' },
      { code: 'G09', weight: 0.85, reason: 'Perakaran dalam cocok untuk tanah regosol/berpasir.' },
      { code: 'G13', weight: 0.76, reason: 'Relatif tahan pada lahan ber-pH agak basa (> 7,0).' },
      { code: 'G12', weight: 0.65, reason: 'Tetap tumbuh baik di tanah netral.' },
      { code: 'G16', weight: 0.88, reason: 'Ketahanan tinggi terhadap suhu panas di atas 28 °C.' },
      { code: 'G17', weight: 0.8, reason: 'Sesuai untuk pola tanam tadah hujan.' },
      { code: 'G18', weight: 0.84, reason: 'Optimal dengan sistem semi-irigasi pada masa pembungaan.' },
      { code: 'G20', weight: 0.88, reason: 'Menghasilkan pipil kering keras berbobot baik.' },
    ],
  },
  {
    id: 'nasa-29',
    name: 'NASA 29',
    category: 'Hibrida',
    image: CATEGORY_IMAGES.Hibrida,
    summary: 'Hibrida unggul nasional hasil pemuliaan Balitsereal dengan karakteristik tongkol dua (prolifik) dan toleransi baik pada lahan agak masam.',
    yieldPotential: '13,7 ton/ha pipil kering',
    harvestDays: '100–105 HST',
    elevationRange: '0–800 mdpl',
    diseaseResistance: 'Tahan karat daun, busuk pelepah & agak tahan bulai',
    spacing: '75 × 20 cm (1 biji/lubang)',
    fertilizerGuide: 'NPK 300 kg/ha + Urea 250 kg/ha + dolomit 1 ton/ha bila pH < 5,5',
    waterNeeds: 'Sedang, tahan fluktuasi kelembapan',
    originNote: 'Dilepas oleh Kementerian Pertanian RI (Balitsereal Maros).',
    rules: [
      { code: 'G02', weight: 0.84, reason: 'Karakter tongkol ganda stabil pada dataran menengah.' },
      { code: 'G01', weight: 0.74, reason: 'Berkinerja baik di dataran rendah subur.' },
      { code: 'G05', weight: 0.8, reason: 'Curah hujan sedang menjaga penyerbukan kedua tongkol.' },
      { code: 'G06', weight: 0.68, reason: 'Toleransi cukup baik di area curah hujan tinggi.' },
      { code: 'G10', weight: 0.84, reason: 'Adaptasi baik pada tanah liat/podsolik merah kuning.' },
      { code: 'G11', weight: 0.82, reason: 'Lebih toleran dibanding hibrida umum pada pH asam (< 5,5).' },
      { code: 'G15', weight: 0.78, reason: 'Tumbuh optimal di kisaran suhu 23–28 °C.' },
      { code: 'G18', weight: 0.78, reason: 'Cocok dengan pola semi-irigasi terencana.' },
      { code: 'G20', weight: 0.9, reason: 'Potensi panen pipil kering sangat tinggi.' },
    ],
  },
  {
    id: 'bonanza-f1',
    name: 'Bonanza F1',
    category: 'Manis',
    image: CATEGORY_IMAGES.Manis,
    summary: 'Jagung manis hibrida unggulan dengan rasa sangat manis (brix tinggi), biji kuning mengkilap, dan ukuran tongkol seragam untuk pasar segar.',
    yieldPotential: '14–16 ton/ha tongkol berkelobot',
    harvestDays: '70–75 HST',
    elevationRange: '0–800 mdpl',
    diseaseResistance: 'Tahan karat daun & busuk daun',
    spacing: '70 × 25 cm (1 biji/lubang)',
    fertilizerGuide: 'Pupuk kandang 10 ton/ha + NPK 300 kg/ha + Urea 150 kg/ha',
    waterNeeds: 'Tinggi dan konsisten untuk menjaga kemanisan biji',
    originNote: 'Favorit petani hortikultura dengan perputaran panen cepat.',
    rules: [
      { code: 'G01', weight: 0.8, reason: 'Sangat baik di dataran rendah dengan sinar matahari penuh.' },
      { code: 'G02', weight: 0.76, reason: 'Di dataran menengah menghasilkan biji renyah dan manis.' },
      { code: 'G05', weight: 0.82, reason: 'Curah hujan sedang mencegah busuk tongkol saat panen muda.' },
      { code: 'G07', weight: 0.88, reason: 'Tanah aluvial/lempung gembur mengoptimalkan ukuran tongkol.' },
      { code: 'G08', weight: 0.78, reason: 'Sangat cocok di tanah vulkanik yang kaya bahan organik.' },
      { code: 'G12', weight: 0.86, reason: 'pH tanah netral sangat penting untuk pembentukan kadar gula.' },
      { code: 'G15', weight: 0.84, reason: 'Suhu 23–28 °C menghasilkan rasio kemanisan optimal.' },
      { code: 'G19', weight: 0.88, reason: 'Irigasi teknis penuh wajib agar biji tidak mengkerut.' },
      { code: 'G21', weight: 0.96, reason: 'Varietas utama untuk tujuan konsumsi segar dan jagung manis.' },
    ],
  },
  {
    id: 'talenta',
    name: 'Talenta',
    category: 'Manis',
    image: CATEGORY_IMAGES.Manis,
    summary: 'Varietas jagung manis berumur genjah yang sangat adaptif di dataran tinggi bersuhu sejuk dengan tekstur biji lembut dan aroma segar.',
    yieldPotential: '13–15 ton/ha tongkol segar',
    harvestDays: '68–74 HST',
    elevationRange: '400–1.200 mdpl',
    diseaseResistance: 'Toleran hawar daun & embun bulu ringan',
    spacing: '70 × 25 cm (1 biji/lubang)',
    fertilizerGuide: 'Pupuk organik 12 ton/ha + NPK 250 kg/ha + KCl susulan',
    waterNeeds: 'Sedang hingga tinggi, tidak tergenang',
    originNote: 'Direkomendasikan untuk agrowisata dan pasar sayur dataran tinggi.',
    rules: [
      { code: 'G03', weight: 0.9, reason: 'Keunggulan utama pada dataran tinggi (> 800 mdpl).' },
      { code: 'G02', weight: 0.78, reason: 'Tetap seragam di dataran menengah.' },
      { code: 'G06', weight: 0.74, reason: 'Cukup baik menghadapi curah hujan tinggi di lereng gunung.' },
      { code: 'G05', weight: 0.72, reason: 'Cocok pada pola hujan sedang.' },
      { code: 'G08', weight: 0.9, reason: 'Tanah andosol/vulkanik adalah media tumbuh terbaik.' },
      { code: 'G12', weight: 0.82, reason: 'Memerlukan pH netral agar pertumbuhan akar sehat.' },
      { code: 'G14', weight: 0.9, reason: 'Suhu sejuk 18–22 °C mempertahankan kadar gula alami biji.' },
      { code: 'G19', weight: 0.8, reason: 'Irigasi teratur menjaga mutu panen segar.' },
      { code: 'G18', weight: 0.72, reason: 'Masih baik pada sistem semi-irigasi dataran tinggi.' },
      { code: 'G21', weight: 0.94, reason: 'Sangat sesuai untuk panen jagung manis konsumsi segar.' },
    ],
  },
  {
    id: 'pulut-uri',
    name: 'Pulut URI 1',
    category: 'Pulut',
    image: CATEGORY_IMAGES.Pulut,
    summary: 'Jagung ketan (pulut) unggul dengan biji putih mengkilap bertekstur sangat pulen, gurih, dan tahan simpan untuk pangan lokal tradisional.',
    yieldPotential: '7,0–8,5 ton/ha pipil atau 11 ton tongkol muda',
    harvestDays: '65–70 HST (rebus) / 88 HST (kering)',
    elevationRange: '0–900 mdpl',
    diseaseResistance: 'Agak tahan bulai & karat daun',
    spacing: '75 × 20 cm (1 biji/lubang)',
    fertilizerGuide: 'Pupuk kandang 5 ton/ha + NPK 200 kg/ha + Urea 150 kg/ha',
    waterNeeds: 'Sedang, toleran hujan sedang hingga rendah',
    originNote: 'Dilepas Balitsereal untuk melestarikan pangan lokal bernilai ekonomi tinggi.',
    rules: [
      { code: 'G01', weight: 0.78, reason: 'Tumbuh optimal di dataran rendah.' },
      { code: 'G02', weight: 0.82, reason: 'Menghasilkan aroma pulen kuat di dataran menengah.' },
      { code: 'G03', weight: 0.58, reason: 'Dapat ditanam di dataran tinggi bawah.' },
      { code: 'G05', weight: 0.8, reason: 'Curah hujan sedang ideal untuk fase pengisian amilopektin.' },
      { code: 'G04', weight: 0.65, reason: 'Cukup tangguh pada wilayah hujan agak rendah.' },
      { code: 'G07', weight: 0.8, reason: 'Subur di tanah aluvial/lempung.' },
      { code: 'G08', weight: 0.76, reason: 'Adaptif di tanah vulkanik gembur.' },
      { code: 'G12', weight: 0.78, reason: 'Optimal di pH netral 5,5–7,0.' },
      { code: 'G15', weight: 0.78, reason: 'Suhu hangat optimal mendukung panen cepat 65 HST.' },
      { code: 'G18', weight: 0.8, reason: 'Tidak menuntut irigasi penuh sepanjang musim.' },
      { code: 'G17', weight: 0.68, reason: 'Masih dapat dibudidayakan di lahan tadah hujan.' },
      { code: 'G22', weight: 0.96, reason: 'Pilihan utama untuk pangan lokal dan olahan jagung ketan.' },
    ],
  },
  {
    id: 'sukmaraga',
    name: 'Sukmaraga',
    category: 'Komposit',
    image: CATEGORY_IMAGES.Komposit,
    summary: 'Jagung bersari bebas (komposit) unggul yang toleran terhadap tanah masam serta dapat digunakan kembali sebagai benih mandiri hingga beberapa musim.',
    yieldPotential: '8,5 ton/ha pipil kering',
    harvestDays: '105 HST',
    elevationRange: '0–800 mdpl',
    diseaseResistance: 'Sangat tahan keracunan Al (tanah masam) & penyakit bulai',
    spacing: '75 × 20 cm (1 biji/lubang)',
    fertilizerGuide: 'NPK 200 kg/ha + Urea 150 kg/ha + kompos lokal',
    waterNeeds: 'Rendah hingga sedang',
    originNote: 'Andalan petani lahan masam dan pengembangan benih mandiri desa.',
    rules: [
      { code: 'G01', weight: 0.76, reason: 'Cocok pada lahan bukaan baru dataran rendah.' },
      { code: 'G02', weight: 0.78, reason: 'Stabil pada perbukitan dataran menengah.' },
      { code: 'G06', weight: 0.78, reason: 'Tahan kelembapan dan hujan tinggi pada tanah podsolik.' },
      { code: 'G05', weight: 0.74, reason: 'Tumbuh baik di curah hujan sedang.' },
      { code: 'G10', weight: 0.92, reason: 'Sangat unggul pada tanah liat/podsolik masam.' },
      { code: 'G11', weight: 0.94, reason: 'Dirancang khusus toleran pH asam (< 5,5).' },
      { code: 'G15', weight: 0.74, reason: 'Pertumbuhan konsisten pada suhu 23–28 °C.' },
      { code: 'G17', weight: 0.82, reason: 'Handal pada pola tanam tadah hujan.' },
      { code: 'G18', weight: 0.72, reason: 'Lebih baik lagi bila ditunjang semi-irigasi.' },
      { code: 'G23', weight: 0.94, reason: 'Benih komposit dapat diseleksi dan ditanam ulang secara mandiri.' },
    ],
  },
  {
    id: 'lamuru',
    name: 'Lamuru',
    category: 'Komposit',
    image: CATEGORY_IMAGES.Komposit,
    summary: 'Varietas jagung komposit tangguh khusus lahan kering bercurah hujan rendah dan tanah berkapur atau berpasir.',
    yieldPotential: '7,6 ton/ha pipil kering',
    harvestDays: '95 HST',
    elevationRange: '0–600 mdpl',
    diseaseResistance: 'Sangat tahan kekeringan & cekaman panas',
    spacing: '75 × 20 cm (1 biji/lubang)',
    fertilizerGuide: 'NPK 200 kg/ha + Urea 150 kg/ha sebelum hujan turun',
    waterNeeds: 'Sangat rendah (hemat air)',
    originNote: 'Pilihan utama wilayah kering seperti Gunungkidul, NTT, dan Madura.',
    rules: [
      { code: 'G01', weight: 0.84, reason: 'Sangat sesuai untuk dataran rendah beriklim kering.' },
      { code: 'G04', weight: 0.94, reason: 'Toleransi terbaik pada curah hujan rendah (< 800 mm/thn).' },
      { code: 'G09', weight: 0.88, reason: 'Optimal di tanah regosol/berpasir berporositas tinggi.' },
      { code: 'G13', weight: 0.9, reason: 'Toleran sangat baik terhadap pH tanah basa (> 7,0).' },
      { code: 'G16', weight: 0.92, reason: 'Tahan suhu panas (> 28 °C) tanpa penurunan drastis jumlah biji.' },
      { code: 'G17', weight: 0.92, reason: 'Dirancang khusus untuk lahan tadah hujan.' },
      { code: 'G23', weight: 0.92, reason: 'Memudahkan kemandirian benih petani di lahan kering.' },
      { code: 'G20', weight: 0.62, reason: 'Menghasilkan pipil oranye cerah bergizi untuk pakan.' },
    ],
  },
];

export interface DiagnosisSelections {
  ketinggian: string;
  curahHujan: string;
  jenisTanah: string;
  phTanah: string;
  suhu: string;
  irigasi: string;
  tujuanTanam: string;
}

export interface MatchedRuleDetail {
  code: string;
  label: string;
  criterionTitle: string;
  expertWeight: number;
  userWeight: number;
  cfPartial: number;
  reason: string;
}

export interface DiagnosisResultItem {
  variety: CornVariety;
  cfScore: number; // 0..100 integer percentage
  matchedCount: number;
  totalInputs: number;
  matchedRules: MatchedRuleDetail[];
  unmatchedCriteria: string[];
}

export function getOptionByCode(code: string): { option: ConditionOption; group: CriterionGroup } | null {
  for (const group of CRITERIA_GROUPS) {
    const found = group.options.find((opt) => opt.code === code);
    if (found) return { option: found, group };
  }
  return null;
}

/**
 * Forward Chaining + Certainty Factor (CF) Combination Engine
 * CF(H,E) = CF(E) * CF(H)
 * CF_combine = CF1 + CF2 * (1 - CF1)
 */
export function runCornDiagnosis(
  selections: DiagnosisSelections,
  confidenceWeights: Record<CriterionKey, ConfidenceLevel>
): DiagnosisResultItem[] {
  const entries = Object.entries(selections) as [CriterionKey, string][];
  const activeEntries = entries.filter(([, code]) => Boolean(code));
  const totalInputs = activeEntries.length;

  if (totalInputs === 0) return [];

  const results: DiagnosisResultItem[] = CORN_VARIETIES.map((variety) => {
    let combinedCf = 0;
    const matchedRules: MatchedRuleDetail[] = [];
    const unmatchedCriteria: string[] = [];

    for (const [criterionKey, selectedCode] of activeEntries) {
      const rule = variety.rules.find((r) => r.code === selectedCode);
      const optionInfo = getOptionByCode(selectedCode);

      if (rule && optionInfo) {
        const userWeight = confidenceWeights[criterionKey] ?? 1;
        const cfPartial = rule.weight * userWeight;
        // Scale down slightly per partial match to preserve crisp ranking differentiation
        combinedCf = combinedCf + cfPartial * 0.42 * (1 - combinedCf);
        matchedRules.push({
          code: selectedCode,
          label: optionInfo.option.label,
          criterionTitle: optionInfo.group.title,
          expertWeight: rule.weight,
          userWeight,
          cfPartial,
          reason: rule.reason,
        });
      } else if (optionInfo) {
        unmatchedCriteria.push(optionInfo.group.title);
      }
    }

    // Coverage balance ensures varieties matching tujuanTanam & more criteria rank accurately
    const coverageRatio = matchedRules.length / totalInputs;
    const adjusted = Math.min(0.99, combinedCf * (0.65 + 0.35 * coverageRatio));
    const cfScore = Math.round(adjusted * 100);

    return {
      variety,
      cfScore,
      matchedCount: matchedRules.length,
      totalInputs,
      matchedRules,
      unmatchedCriteria,
    };
  });

  return results.sort((a, b) => {
    if (b.cfScore !== a.cfScore) return b.cfScore - a.cfScore;
    return b.matchedCount - a.matchedCount;
  });
}

export interface DiagnosisSummaryMap {
  ketinggian: string;
  curahHujan: string;
  jenisTanah: string;
  phTanah: string;
  suhu: string;
  irigasi: string;
  tujuanTanam: string;
}

export interface DiagnosisRecord {
  id: string;
  ownerId: string;
  lahanName: string;
  topVarietyId: string;
  topVarietyName: string;
  topCategory: VarietyCategory;
  confidenceScore: number;
  inputSummary: DiagnosisSummaryMap;
  selectedGejala: string[];
  notes: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export function buildInputSummary(selections: DiagnosisSelections): DiagnosisSummaryMap {
  const safeLabel = (code: string, maxLen: number) => {
    const info = getOptionByCode(code);
    return (info?.option.label ?? code).slice(0, maxLen);
  };
  return {
    ketinggian: safeLabel(selections.ketinggian, 60),
    curahHujan: safeLabel(selections.curahHujan, 60),
    jenisTanah: safeLabel(selections.jenisTanah, 60),
    phTanah: safeLabel(selections.phTanah, 60),
    suhu: safeLabel(selections.suhu, 60),
    irigasi: safeLabel(selections.irigasi, 60),
    tujuanTanam: safeLabel(selections.tujuanTanam, 80),
  };
}
