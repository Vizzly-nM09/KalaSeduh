import type { GlossaryCategory, GlossaryItem } from '@/types';

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Semua',
  'Istilah Seduh',
  'Ukuran Gilingan',
  'Konversi Takaran',
];

export const GLOSSARY_DATA: GlossaryItem[] = [
  {
    id: 'gls-01',
    term: 'Espresso',
    category: 'Istilah Seduh',
    definition:
      'Ekstraksi kopi pekat menggunakan mesin bertekanan tinggi (9 bar) selama 25–30 detik. Menjadi bahan dasar utama minuman seperti Latte, Cappuccino, dan Americano.',
  },
  {
    id: 'gls-02',
    term: 'Ristretto',
    category: 'Istilah Seduh',
    definition:
      'Ekstraksi espresso yang dihentikan lebih awal dengan volume air lebih sedikit (rasio 1:1 atau 1:1.5). Menghasilkan rasa kopi yang lebih tebal, manis, dan rendah rasa pahit.',
  },
  {
    id: 'gls-03',
    term: 'Blooming',
    category: 'Istilah Seduh',
    definition:
      'Tahap awal menyeduh kopi manual (V60/Kalita) dengan menuangkan sedikit air panas (sekitar 2x berat kopi) selama 30–45 detik untuk melepaskan gas CO2 agar ekstraksi lebih merata.',
  },
  {
    id: 'gls-04',
    term: 'Crema',
    category: 'Istilah Seduh',
    definition:
      'Lapisan busa keemasan yang mengapung di permukaan espresso segar. Terbentuk dari minyak alami kopi dan gas CO2 yang teremulsi oleh tekanan mesin.',
  },
  {
    id: 'gls-05',
    term: 'Fine (Gilingan Halus)',
    category: 'Ukuran Gilingan',
    definition:
      'Tekstur bubuk kopi sehalus garam dapur atau gula kastor. Umumnya digunakan untuk mesin espresso; Moka Pot biasanya memakai gilingan sedikit lebih kasar.',
  },
  {
    id: 'gls-06',
    term: 'Medium-Fine (Sedang-Halus)',
    category: 'Ukuran Gilingan',
    definition:
      'Sedikit lebih kasar dari garam halus, tetapi lebih halus dari gilingan medium. Ideal untuk V60 (1–2 porsi) dan Aeropress.',
  },
  {
    id: 'gls-07',
    term: 'Medium (Gilingan Sedang)',
    category: 'Ukuran Gilingan',
    definition:
      'Tekstur menyerupai pasir pantai. Ukuran yang umum untuk metode seduh kertas seperti V60, Kalita Wave, dan Chemex; rasio dan waktu seduh tetap perlu disesuaikan.',
  },
  {
    id: 'gls-08',
    term: 'Coarse (Gilingan Kasar)',
    category: 'Ukuran Gilingan',
    definition:
      'Tekstur kasar menyerupai garam laut atau merica tumbuk kasar. Digunakan untuk metode perendaman lama seperti French Press dan Cold Brew.',
  },
  {
    id: 'gls-09',
    term: 'Rasio 1:15 (Standar Seduh Manual)',
    category: 'Konversi Takaran',
    definition:
      'Perbandingan 1 gram bubuk kopi dengan 15 ml air seduhan. Contoh: jika memakai 15 gr kopi, maka total air yang dituang adalah 225 ml (15 x 15).',
  },
  {
    id: 'gls-10',
    term: '1 Shot vs Double Shot Espresso',
    category: 'Konversi Takaran',
    definition:
      '1 Single Shot setara dengan 18–20 ml cairan espresso, sedangkan 1 Double Shot (umum dipakai di kedai kopi) setara dengan 30–36 ml dari 18 gr bubuk kopi.',
  },
  {
    id: 'gls-11',
    term: '1 Pump Sirup',
    category: 'Konversi Takaran',
    definition:
      'Takaran standar botol sirup perasa (gula aren, vanila, karamel) yang umumnya setara dengan 7,5 ml hingga 10 ml per sekali tekan penuh.',
  },
];

