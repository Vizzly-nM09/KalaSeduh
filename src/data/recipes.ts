import type { Recipe, RecipeCategory } from '@/types';

const KOPI_SUSU_GULA_AREN_IMAGE = require('../../assets/images/recipes/kopi-susu-gula-aren.jpg');
const V60_JAPANESE_ICED_IMAGE = require('../../assets/images/recipes/v60-japanese-iced.jpg');
const ICED_AMERICANO_IMAGE = require('../../assets/images/recipes/iced-americano-long-black.jpg');
const SPANISH_ICED_LATTE_IMAGE = require('../../assets/images/recipes/spanish-iced-latte.jpg');
const ORANGE_ESPRESSO_TONIC_IMAGE = require('../../assets/images/recipes/orange-espresso-tonic.jpg');

export const RECIPE_CATEGORIES: RecipeCategory[] = [
  'Semua',
  'Espresso Based',
  'Manual Brew',
  'Kopi Susu',
  'Signature',
];

export const RECIPES_DATA: Recipe[] = [
  {
    id: 'rec-01',
    title: 'Kopi Susu Gula Aren Klasik',
    category: 'Kopi Susu',
    flavorNotes: 'Creamy, manis karamel aren, bold',
    description:
      'Racikan kopi susu harian dengan keseimbangan rasa espresso yang pekat, susu full cream yang gurih, dan aroma gula aren legit.',
    image: KOPI_SUSU_GULA_AREN_IMAGE,
    specs: {
      coffeeWeight: '18 gr',
      temperature: 'Dingin',
      grindSize: 'Fine',
      totalVolume: '250 ml',
    },
    ingredients: [
      { name: 'Espresso (70% Arabica, 30% Robusta)', amount: '36 ml' },
      { name: 'Susu UHT Full Cream', amount: '120 ml' },
      { name: 'Sirup Gula Aren Cair', amount: '22 ml' },
      { name: 'Es Batu Kristal', amount: '90 gr' },
    ],
    steps: [
      'Tuang sirup gula aren ke dasar gelas saji ukuran 250–300 ml.',
      'Masukkan es batu kristal hingga mengisi sekitar 3/4 bagian gelas.',
      'Tuang susu UHT full cream secara perlahan di atas es batu.',
      'Ekstrak double shot espresso (36 ml), lalu tuang perlahan di bagian paling atas untuk menciptakan efek layer.',
      'Aduk merata sebelum diminum.',
    ],
  },
  {
    id: 'rec-02',
    title: 'V60 Japanese Iced Coffee',
    category: 'Manual Brew',
    flavorNotes: 'Segar, fruity, floral, clean finish',
    description:
      'Metode seduh manual langsung di atas es batu untuk mengunci aroma floral dan keasaman segar dari biji kopi single origin Arabika.',
    image: V60_JAPANESE_ICED_IMAGE,
    specs: {
      coffeeWeight: '15 gr',
      temperature: '92°C',
      grindSize: 'Medium-Fine',
      totalVolume: '225 ml',
    },
    ingredients: [
      { name: 'Biji Kopi Arabika (Washed/Natural)', amount: '15 gr' },
      { name: 'Air Panas (92°C)', amount: '135 ml' },
      { name: 'Es Batu Kristal (di Server)', amount: '90 gr' },
    ],
    steps: [
      'Bilas kertas filter V60 dengan air panas, buang air bilasannya, lalu masukkan 90 gr es batu ke dalam server.',
      'Masukkan 15 gr bubuk kopi gilingan medium-fine ke dripper dan ratakan permukaannya.',
      'Tuang 40 ml air panas untuk proses blooming selama 35 detik sambil diaduk perlahan (swirl).',
      'Lakukan tuangan kedua hingga total air mencapai 90 ml secara memutar dari tengah ke luar.',
      'Pada menit 1:15, lakukan tuangan terakhir hingga total air 135 ml dan tunggu hingga tetesan selesai.',
      'Goyangkan server hingga seluruh es meleleh dan suhu kopi dingin merata, lalu sajikan.',
    ],
  },
  {
    id: 'rec-03',
    title: 'Iced Long Black',
    category: 'Espresso Based',
    flavorNotes: 'Crisp, pahit bersih, aroma cokelat',
    description:
      'Minuman kopi hitam dingin tanpa gula dengan lapisan crema yang tetap terjaga karena espresso dituang di atas air dingin.',
    image: ICED_AMERICANO_IMAGE,
    specs: {
      coffeeWeight: '18 gr',
      temperature: 'Dingin',
      grindSize: 'Fine',
      totalVolume: '240 ml',
    },
    ingredients: [
      { name: 'Air Mineral Dingin', amount: '110 ml' },
      { name: 'Es Batu Kristal', amount: '95 gr' },
      { name: 'Espresso Double Shot', amount: '36 ml' },
    ],
    steps: [
      'Isi gelas dengan es batu kristal terlebih dahulu.',
      'Tuang air mineral dingin ke dalam gelas hingga menyisakan ruang sekitar 2 cm dari bibir gelas.',
      'Ekstrak 36 ml double shot espresso, lalu tuangkan perlahan tepat di atas permukaan air agar crema tidak pecah.',
    ],
  },
  {
    id: 'rec-04',
    title: 'Spanish Iced Latte',
    category: 'Kopi Susu',
    flavorNotes: 'Sweet, silky, milky, rich body',
    description:
      'Varian kopi susu ala Spanyol yang menggunakan campuran susu segar dan sedikit susu kental manis untuk tekstur yang lebih lembut.',
    image: SPANISH_ICED_LATTE_IMAGE,
    specs: {
      coffeeWeight: '18 gr',
      temperature: 'Dingin',
      grindSize: 'Fine',
      totalVolume: '250 ml',
    },
    ingredients: [
      { name: 'Espresso Double Shot', amount: '36 ml' },
      { name: 'Susu UHT Full Cream', amount: '110 ml' },
      { name: 'Susu Kental Manis Putih', amount: '15 ml' },
      { name: 'Es Batu Kristal', amount: '90 gr' },
    ],
    steps: [
      'Campurkan susu kental manis dengan espresso panas di dalam cangkir kecil, aduk hingga larut sempurna.',
      'Siapkan gelas saji berisi es batu kristal dan tuang susu UHT full cream.',
      'Tuangkan campuran espresso manis di atas susu dingin.',
    ],
  },
  {
    id: 'rec-05',
    title: 'Orange Espresso Tonic',
    category: 'Signature',
    flavorNotes: 'Citrusy, sparkling, segar, unik',
    description:
      'Perpaduan menyegarkan antara soda tonik, sari jeruk peras manis, dan sentuhan pahit aromatik dari espresso.',
    image: ORANGE_ESPRESSO_TONIC_IMAGE,
    specs: {
      coffeeWeight: '18 gr',
      temperature: 'Dingin',
      grindSize: 'Fine',
      totalVolume: '260 ml',
    },
    ingredients: [
      { name: 'Tonic Water Dingin', amount: '100 ml' },
      { name: 'Sari Jeruk Peras', amount: '30 ml' },
      { name: 'Espresso Double Shot', amount: '36 ml' },
      { name: 'Es Batu Kristal', amount: '100 gr' },
      { name: 'Irisan Jeruk Sunkist (Garnish)', amount: '1 slice' },
    ],
    steps: [
      'Masukkan sari jeruk ke dasar gelas, lalu tambahkan es batu hingga penuh.',
      'Selipkan irisan jeruk di sisi dalam gelas sebagai pemanis tampilan.',
      'Tuang tonic water secara perlahan agar sodanya tidak meluap berlebihan.',
      'Tuang espresso di bagian paling atas secara perlahan untuk menghasilkan gradasi warna tiga lapis.',
    ],
  },
];

