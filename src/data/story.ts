import type { ImageMetadata } from 'astro';

import chihiro001 from '../assets/stills/chihiro001.jpg';
import chihiro004 from '../assets/stills/chihiro004.jpg';
import chihiro007 from '../assets/stills/chihiro007.jpg';
import chihiro008 from '../assets/stills/chihiro008.jpg';
import chihiro009 from '../assets/stills/chihiro009.jpg';
import chihiro010 from '../assets/stills/chihiro010.jpg';
import chihiro013 from '../assets/stills/chihiro013.jpg';
import chihiro014 from '../assets/stills/chihiro014.jpg';
import chihiro016 from '../assets/stills/chihiro016.jpg';
import chihiro019 from '../assets/stills/chihiro019.jpg';
import chihiro021 from '../assets/stills/chihiro021.jpg';
import chihiro024 from '../assets/stills/chihiro024.jpg';
import chihiro027 from '../assets/stills/chihiro027.jpg';
import chihiro030 from '../assets/stills/chihiro030.jpg';
import chihiro033 from '../assets/stills/chihiro033.jpg';
import chihiro036 from '../assets/stills/chihiro036.jpg';
import chihiro039 from '../assets/stills/chihiro039.jpg';
import chihiro041 from '../assets/stills/chihiro041.jpg';
import chihiro043 from '../assets/stills/chihiro043.jpg';
import chihiro045 from '../assets/stills/chihiro045.jpg';
import chihiro047 from '../assets/stills/chihiro047.jpg';
import chihiro049 from '../assets/stills/chihiro049.jpg';
import chihiro050 from '../assets/stills/chihiro050.jpg';

export type Locale = 'id' | 'en';

export interface HeroFrame {
  image: ImageMetadata;
  alt: string;
}

export interface HeroPanel {
  id: string;
  clipClass: string;
  frames: HeroFrame[];
  isLcp: boolean;
}

export interface StoryAct {
  number: string;
  kanji: string;
  title: string;
  subtitle: string;
  body: string;
  quote: string;
  image: ImageMetadata;
  alt: string;
  clipClass: string;
  objectPosition: string;
}

export interface CharacterDossier {
  id: string;
  number: string;
  name: string;
  kanji: string;
  role: string;
  description: string;
  loreNote: string;
  image: ImageMetadata;
  alt: string;
  clipClass: string;
  layoutVariant: 'left' | 'right' | 'center';
}

export interface GalleryScene {
  id: string;
  actTag: string;
  title: string;
  kanji: string;
  caption: string;
  image: ImageMetadata;
  alt: string;
}

export interface FilmFact {
  label: string;
  value: string;
}

export interface StoryMotif {
  id: string;
  title: string;
  badge: string;
  summary: string;
}

export interface NavDialogItem {
  href: string;
  num: string;
  label: string;
  kanji: string;
}

export interface StoryContent {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  ui: {
    langSwitchLabel: string;
    hero: {
      badge: string;
      primaryCta: string;
      tickerItems: string[];
    };
    brush: {
      cornerTag: string;
      openLabel: string;
      closeLabel: string;
    };
    chapters: {
      heading: string;
      partPrefix: string;
    };
    characters: {
      eyebrow: string;
      heading: string;
      intro: string;
      openLabel: string;
      tagPrefix: string;
    };
    gallery: {
      eyebrow: string;
      heading: string;
      prevLabel: string;
      prevAria: string;
      nextLabel: string;
      nextAria: string;
    };
    almanac: {
      eyebrow: string;
      heading: string;
      detailsHeading: string;
      detailsAriaLabel: string;
      sourceHeading: string;
      sourceBodyPrefix: string;
      sourceBodySuffix: string;
      sourceCta: string;
      closingAlt: string;
    };
    footer: {
      title: string;
      disclaimer: string;
      navAriaLabel: string;
      navLinks: { href: string; label: string }[];
    };
    quickNav: {
      ariaLabel: string;
      menuLabel: string;
      topLabel: string;
    };
    navDialog: {
      eyebrow: string;
      heading: string;
      closeLabel: string;
      listAriaLabel: string;
      items: NavDialogItem[];
    };
    lightbox: {
      defaultTag: string;
      defaultTitle: string;
      closeLabel: string;
      prevAria: string;
      nextAria: string;
    };
  };
  heroPanels: HeroPanel[];
  brushFeature: {
    heading: string;
    kanjiEyebrow: string;
    japaneseQuote: string;
    japaneseQuoteMeaning: string;
    lead: string;
    body: string;
    image: ImageMetadata;
    alt: string;
    caption: string;
  };
  storyActs: StoryAct[];
  characters: CharacterDossier[];
  galleryScenes: GalleryScene[];
  filmFacts: FilmFact[];
  storyMotifs: StoryMotif[];
}

export const closingStill = chihiro050;

const idContent: StoryContent = {
  meta: {
    title: 'Spirited Away (千と千尋の神隠し) — Cerita Interaktif',
    description:
      'Ikuti lagi perjalanan Chihiro di dunia roh Spirited Away—dari terowongan tua, pemandian Aburaya, sampai naik kereta di atas laut.',
    ogLocale: 'id_ID',
  },
  ui: {
    langSwitchLabel: 'Pilih bahasa',
    hero: {
      badge: 'CERITA INTERAKTIF · STUDIO GHIBLI',
      primaryCta: 'Mulai Baca',
      tickerItems: [
        'SPIRITED AWAY — 千と千尋の神隠し',
        'RILIS 2001 · KARYA HAYAO MIYAZAKI',
        'MUSIK OLEH JOE HISAISHI',
        'STUDIO GHIBLI · KISAH CHIHIRO DI DUNIA ROH',
      ],
    },
    brush: {
      cornerTag: 'Usap Layar di Sini',
      openLabel: 'Lihat Gambar Penuh',
      closeLabel: 'Tutup Lagi',
    },
    chapters: {
      heading: 'ALUR CERITA',
      partPrefix: 'BAGIAN',
    },
    characters: {
      eyebrow: '登場人物 · TOKOH UTAMA',
      heading: 'KENALAN DENGAN TOKOHNYA',
      intro:
        'Setiap tokoh di pemandian Aburaya punya sifat unik yang pelan-pelan mengubah cara pandang Chihiro. Klik fotonya kalau mau melihat gambar lebih besar.',
      openLabel: 'Buka Gambar',
      tagPrefix: 'TOKOH',
    },
    gallery: {
      eyebrow: '場面集 · GALERI FILM',
      heading: 'MOMEN PILIHAN',
      prevLabel: '← Kembali',
      prevAria: 'Adegan sebelumnya',
      nextLabel: 'Lanjut →',
      nextAria: 'Adegan berikutnya',
    },
    almanac: {
      eyebrow: '作品について · TENTANG FILM',
      heading: 'INFO FILM & CERITA DI BALIKNYA',
      detailsHeading: 'Hal Menarik dari Ceritanya',
      detailsAriaLabel: 'Hal Menarik dari Ceritanya',
      sourceHeading: 'Sumber Gambar Resmi',
      sourceBodyPrefix: 'Semua gambar film di halaman ini berasal dari galeri resmi',
      sourceBodySuffix:
        'yang dibagikan gratis untuk penggunaan pribadi dan non-komersial:',
      sourceCta: 'Buka Galeri Resmi Studio Ghibli',
      closingAlt: 'Chihiro menoleh ke arah hutan dan terowongan pada akhir perjalanan',
    },
    footer: {
      title: 'SPIRITED AWAY',
      disclaimer:
        'Halaman cerita non-komersial untuk mengenang film Spirited Away. Semua hak cipta karakter dan gambar dimiliki oleh Studio Ghibli.',
      navAriaLabel: 'Tautan Footer',
      navLinks: [
        { href: '#top', label: 'Beranda' },
        { href: '#concept', label: 'Usap Gambar' },
        { href: '#chapters', label: 'Alur Cerita' },
        { href: '#characters', label: 'Tokoh' },
        { href: '#gallery', label: 'Galeri' },
        { href: '#almanac', label: 'Info Film' },
      ],
    },
    quickNav: {
      ariaLabel: 'Akses Cepat',
      menuLabel: 'MENU',
      topLabel: 'TOP ↑',
    },
    navDialog: {
      eyebrow: '千と千尋の神隠し — MENU',
      heading: 'PILIH BAGIAN',
      closeLabel: 'Tutup ✕',
      listAriaLabel: 'Daftar Bagian Cerita',
      items: [
        { href: '#top', num: '00', label: 'Beranda', kanji: '序幕' },
        { href: '#concept', num: '01', label: 'Usap Gambar', kanji: '境界' },
        { href: '#chapters', num: '02', label: 'Alur Cerita', kanji: '五幕' },
        { href: '#characters', num: '03', label: 'Tokoh Utama', kanji: '人物' },
        { href: '#gallery', num: '04', label: 'Momen Pilihan', kanji: '場面' },
        { href: '#almanac', num: '05', label: 'Info Film', kanji: '資料' },
      ],
    },
    lightbox: {
      defaultTag: 'MOMEN FILM',
      defaultTitle: 'Judul Adegan',
      closeLabel: 'Tutup ✕',
      prevAria: 'Adegan sebelumnya',
      nextAria: 'Adegan berikutnya',
    },
  },
  heroPanels: [
    {
      id: 'panel-left',
      clipClass: 'clip-hero-left',
      isLcp: true,
      frames: [
        {
          image: chihiro008,
          alt: 'Chihiro berlari menyusuri jalanan kota roh yang diterangi lentera senja menuju pemandian Aburaya',
        },
        {
          image: chihiro007,
          alt: 'Bayangan para roh mulai bermunculan di kedai lentera saat senja turun',
        },
        {
          image: chihiro021,
          alt: 'Chihiro dan Haku membaca kartu nama di tengah taman bunga Aburaya',
        },
        {
          image: chihiro041,
          alt: 'Kaonashi berdiri tenang di atas rel kereta yang tergenang air laut',
        },
      ],
    },
    {
      id: 'panel-center',
      clipClass: 'clip-hero-center',
      isLcp: true,
      frames: [
        {
          image: chihiro045,
          alt: 'Chihiro terbang menunggangi naga putih Haku menembus langit malam bersama tikus Boh',
        },
        {
          image: chihiro033,
          alt: 'Kaonashi menawarkan emas di aula perjamuan pemandian Aburaya yang megah',
        },
        {
          image: chihiro036,
          alt: 'Chihiro di dalam air jernih mengingat kembali kenangan masa kecil di Sungai Kohaku',
        },
        {
          image: chihiro043,
          alt: 'Kereta laut meluncur tenang di atas perairan dangkal di bawah awan senja keemasan',
        },
      ],
    },
    {
      id: 'panel-right',
      clipClass: 'clip-hero-right',
      isLcp: false,
      frames: [
        {
          image: chihiro009,
          alt: 'Barisan roh bertopeng Kasuga-sama melintasi jembatan merah Aburaya di bawah deretan lampion',
        },
        {
          image: chihiro030,
          alt: 'Para koki katak memasak hidangan jamuan besar di dapur Aburaya',
        },
        {
          image: chihiro014,
          alt: 'Sekumpulan Susuwatari membawa permen bintang konpeito di ruang ketel uap',
        },
        {
          image: chihiro049,
          alt: 'Chihiro dan Haku berpegangan tangan di jalan kota sebelum berpisah',
        },
      ],
    },
  ],
  brushFeature: {
    heading: 'USAP LAYAR, MASUK KE DUNIA ROH',
    kanjiEyebrow: '千と千尋 — 神隠しの境界',
    japaneseQuote: '「一度あったことは忘れないものさ。思い出せないだけで。」',
    japaneseQuoteMeaning:
      '“Apa pun yang pernah terjadi sebenarnya tidak pernah hilang—kita hanya belum mengingatnya lagi.”',
    lead: 'Begitu matahari terbenam dan lentera merah di ujung jembatan menyala, dunia manusia dan dunia para roh saling bertukar tempat.',
    body: 'Dari sinilah petualangan Chihiro dimulai: dari anak penakut di jok belakang mobil keluarga, pelan-pelan tumbuh menjadi gadis yang berani menolong siapa saja. Coba gerakkan kursor atau jarimu di atas kanvas merah di samping untuk membuka gambaran malam pertama Chihiro di kota roh.',
    image: chihiro008,
    alt: 'Jalanan pemandian Aburaya bercahaya lentera merah saat Chihiro berlari di tengah bayangan roh',
    caption: 'Malam Pertama — Jalanan Lentera Kota Roh Aburaya',
  },
  storyActs: [
    {
      number: '01',
      kanji: '隧道',
      title: 'MASUK TEROWONGAN',
      subtitle: 'Awal Cerita — Tersesat Saat Senja',
      body: 'Perjalanan pindah rumah berbelok ke jalan setapak berlumut dan sebuah terowongan merah tua. Di baliknya ada padang luas dan deretan kedai kosong yang mendadak ramai begitu malam tiba.',
      quote: '“Jangan menoleh ke belakang sampai kita keluar dari terowongan.”',
      image: chihiro004,
      alt: 'Chihiro berdiri cemas sementara kedua orang tuanya menyantap hidangan di kedai dunia roh',
      clipClass: 'clip-panel-slant-a',
      objectPosition: 'object-[50%_30%]',
    },
    {
      number: '02',
      kanji: '油屋',
      title: 'PEMANDIAN ABURAYA',
      subtitle: 'Bagian Kedua — Kota Para Dewa',
      body: 'Saat gelap turun, perahu besar merapat ke dermaga dan ribuan roh menyalakan lampu pemandian Aburaya. Supaya bisa selamat di sana, Chihiro harus memberanikan diri meminta pekerjaan pada Kamaji.',
      quote: '“Siapa yang malas bekerja akan diubah Yubaba menjadi binatang.”',
      image: chihiro009,
      alt: 'Prosesi para roh bertopeng memasuki pemandian Aburaya melalui jembatan merah',
      clipClass: 'clip-panel-slant-b',
      objectPosition: 'object-[50%_35%]',
    },
    {
      number: '03',
      kanji: '千尋',
      title: 'NAMA YANG DIAMBIL',
      subtitle: 'Bagian Ketiga — Chihiro Menjadi Sen',
      body: 'Begitu menandatangani kontrak kerja, nama aslinya diambil dan ia hanya boleh dipanggil Sen. Di tengah rasa takut itu, Haku diam-diam menitipkan kartu lamanya agar Sen tidak pernah lupa siapa dirinya.',
      quote: '“Jaga baik-baik nama aslimu, atau kamu tak akan bisa pulang.”',
      image: chihiro021,
      alt: 'Chihiro mengenakan seragam pemandian membaca kartu namanya bersama Haku di taman bunga',
      clipClass: 'clip-panel-slant-c',
      objectPosition: 'object-[55%_25%]',
    },
    {
      number: '04',
      kanji: '顔無',
      title: 'BAYANGAN KAONASHI',
      subtitle: 'Bagian Keempat — Emas dan Ketulusan',
      body: 'Seluruh pemandian tergoda oleh emas yang dibagi-bagikan Kaonashi. Hanya Sen yang menolak dan memilih pergi—lalu dengan sepenggal kue herbal, ia membantu Kaonashi lepas dari kesepiannya.',
      quote: '“Aku tidak butuh emasmu. Ada tempat lain yang harus kutuju.”',
      image: chihiro033,
      alt: 'Kaonashi menawar emas kepada para pekerja Aburaya di aula merah keemasan',
      clipClass: 'clip-panel-slant-a',
      objectPosition: 'object-[50%_35%]',
    },
    {
      number: '05',
      kanji: '海原',
      title: 'KERETA DI ATAS LAUT',
      subtitle: 'Bagian Kelima — Menuju Stasiun Keenam',
      body: 'Air hujan menggenangi rel di tepi tebing hingga berubah seperti lautan kaca. Bersama Kaonashi dan Boh-tikus, Sen naik kereta satu arah ke rumah Zeniba, sebelum terbang bersama naga Haku menuju jalan pulang.',
      quote: '“Nama aslimu yang sebenarnya adalah Nigihayami Kohakunushi.”',
      image: chihiro043,
      alt: 'Kereta laut melaju melintasi perairan tenang di bawah langit awan senja',
      clipClass: 'clip-panel-slant-b',
      objectPosition: 'object-[50%_62%]',
    },
  ],
  characters: [
    {
      id: 'char-chihiro',
      number: '01',
      name: 'CHIHIRO / SEN',
      kanji: '荻野 千尋（千）',
      role: 'Anak Manusia di Pemandian',
      description:
        'Awalnya ia anak sepuluh tahun yang penakut dan gampang menyerah. Tapi kerasnya pekerjaan di pemandian justru membuatnya belajar peduli, berani, dan menolong orang tua serta teman-temannya.',
      loreNote:
        'Saat memandikan Roh Sungai yang penuh lumpur, Sen ikut menarik sepeda tua keluar dan mendapat kue herbal yang kelak menyelamatkan Haku dan Kaonashi.',
      image: chihiro027,
      alt: 'Sen berjuang membersihkan lumpur Roh Sungai dan menemukan stang sepeda di dalam bak mandi',
      clipClass: 'clip-panel-slant-a',
      layoutVariant: 'left',
    },
    {
      id: 'char-haku',
      number: '02',
      name: 'HAKU',
      kanji: 'ハク / 饒速水小白主',
      role: 'Roh Sungai Kohaku',
      description:
        'Di depan pekerja lain ia terlihat dingin, tetapi diam-diam selalu melindungi Chihiro. Terjebak sihir Yubaba karena lupa namanya sendiri, Haku baru bebas setelah Chihiro mengingat sungai tempat ia dulu hampir tenggelam.',
      loreNote:
        'Dalam wujud naga putih, Haku terbang menembus langit malam membawa ingatan masa kecil mereka berdua.',
      image: chihiro045,
      alt: 'Chihiro menunggangi naga putih Haku di langit malam berbintang',
      clipClass: 'clip-panel-slant-b',
      layoutVariant: 'right',
    },
    {
      id: 'char-yubaba',
      number: '03',
      name: 'YUBABA',
      kanji: '湯婆婆',
      role: 'Pemilik Pemandian Aburaya',
      description:
        'Penyihir galak yang sangat menyukai emas dan menerapkan aturan ketat untuk semua pekerjanya. Meski keras kepala, ia tetap menepati janji saat Chihiro berhasil melewati ujian terakhirnya.',
      loreNote:
        'Ia mengikat para pekerja lewat kontrak dan menyimpan nama asli mereka di menara paling atas.',
      image: chihiro016,
      alt: 'Potret jarak dekat Yubaba di balik meja kerjanya yang dipenuhi perhiasan dan berkas kontrak',
      clipClass: 'clip-panel-slant-c',
      layoutVariant: 'left',
    },
    {
      id: 'char-kaonashi',
      number: '04',
      name: 'KAONASHI',
      kanji: 'カオナシ（顔無し）',
      role: 'Roh Bertopeng yang Kesepian',
      description:
        'Sosok pendiam yang meniru sifat siapa pun di sekitarnya. Di Aburaya ia sempat berubah rakus karena menelan keserakahan orang-orang di sana, lalu kembali tenang setelah diajak Sen naik kereta menjauh dari pemandian.',
      loreNote:
        'Di akhir cerita, ia menemukan tempat tinggal yang hangat sebagai penjahit di pondok Zeniba.',
      image: chihiro041,
      alt: 'Kaonashi berdiri diam di atas rel kereta yang tergenang air jernih',
      clipClass: 'clip-panel-slant-a',
      layoutVariant: 'right',
    },
    {
      id: 'char-kamaji',
      number: '05',
      name: 'KAMAJI & SUSUWATARI',
      kanji: '釜爺とススワタリ',
      role: 'Penjaga Ketel & Pekerja Jelaga',
      description:
        'Pria berlengan enam yang mengatur seluruh pipa air hangat Aburaya dengan gaya tegas tapi penuh perhatian. Ia bekerja ditemani bola-bola jelaga kecil yang menyukai permen bintang warna-warni.',
      loreNote:
        'Kamaji sudah menyimpan tiket kereta selama empat puluh tahun sebelum akhirnya memberikannya kepada Chihiro.',
      image: chihiro014,
      alt: 'Sekumpulan Susuwatari atau bola jelaga membawa permen bintang konpeito berwarna-warni',
      clipClass: 'clip-panel-slant-b',
      layoutVariant: 'center',
    },
  ],
  galleryScenes: [
    {
      id: 'scene-001',
      actTag: 'AWAL · ADEGAN 01',
      title: 'Perjalanan Pindah Rumah',
      kanji: '引っ越し',
      caption:
        'Chihiro memeluk bunga perpisahan di jok belakang mobil sebelum ayahnya salah berbelok ke arah terowongan.',
      image: chihiro001,
      alt: 'Chihiro duduk di kursi belakang mobil keluarga sambil memeluk bunga dan tas sekolah',
    },
    {
      id: 'scene-007',
      actTag: 'SENJA · ADEGAN 02',
      title: 'Lampu Kedai Dunia Roh',
      kanji: '夕暮れの屋台',
      caption:
        'Langit baru saja gelap ketika bayangan para roh mulai berdatangan memenuhi kursi kedai yang tadinya kosong.',
      image: chihiro007,
      alt: 'Kedai makanan yang diterangi lentera merah dengan bayangan roh di baliknya',
    },
    {
      id: 'scene-010',
      actTag: 'PERLINDUNGAN · ADEGAN 03',
      title: 'Peringatan Pertama Haku',
      kanji: 'ハクの導き',
      caption:
        'Haku menyuruh Chihiro menahan napas supaya keberadaannya tidak ketahuan oleh penjaga pemandian.',
      image: chihiro010,
      alt: 'Haku melindungi Chihiro di dinding gelap di luar pemandian Aburaya',
    },
    {
      id: 'scene-013',
      actTag: 'RUANG KETEL · ADEGAN 04',
      title: 'Mesin Air Hangat Aburaya',
      kanji: 'ボイラー室',
      caption:
        'Dengan enam tangannya, Kamaji mengambil ramuan mandi dan mengatur katup uap tanpa berhenti.',
      image: chihiro013,
      alt: 'Kamaji mengoperasikan ruang ketel uap dengan enam lengannya',
    },
    {
      id: 'scene-019',
      actTag: 'SEN · ADEGAN 05',
      title: 'Hari Pertama Menjadi Sen',
      kanji: '千としての初日',
      caption:
        'Memakai seragam kerja merah muda, Chihiro mulai belajar bertahan di tempat yang serba asing.',
      image: chihiro019,
      alt: 'Chihiro dalam seragam pemandian Aburaya membuka pintu ruangan',
    },
    {
      id: 'scene-024',
      actTag: 'KERJA BARENG · ADEGAN 06',
      title: 'Lin dan Sen di Halaman',
      kanji: 'リンとの日々',
      caption:
        'Lin yang galak tapi baik hati jadi teman pertama yang selalu menjaga Sen di pemandian.',
      image: chihiro024,
      alt: 'Lin dan Sen bekerja membersihkan halaman pemandian bersama',
    },
    {
      id: 'scene-030',
      actTag: 'DAPUR · ADEGAN 07',
      title: 'Sibuknya Dapur Pemandian',
      kanji: '油屋の厨房',
      caption:
        'Para koki katak memasak hidangan besar-besaran begitu mendengar ada tamu kaya yang datang.',
      image: chihiro030,
      alt: 'Para koki katak memasak hidangan besar di dapur Aburaya',
    },
    {
      id: 'scene-036',
      actTag: 'INGATAN · ADEGAN 08',
      title: 'Kenangan Sungai Kohaku',
      kanji: '琥珀川の記憶',
      caption:
        'Chihiro teringat sepatunya yang dulu hanyut di sungai—dan siapa yang menyelamatkannya waktu masih kecil.',
      image: chihiro036,
      alt: 'Wajah Chihiro di dalam air jernih saat mengingat masa kecilnya di Sungai Kohaku',
    },
    {
      id: 'scene-039',
      actTag: 'PUNCAK · ADEGAN 09',
      title: 'Kacau di Ruang Perjamuan',
      kanji: '大広間の嵐',
      caption:
        'Saat keserakahan di pemandian memuncak, ruang pesta emas langsung berubah kacau dalam sekejap.',
      image: chihiro039,
      alt: 'Kaonashi raksasa mengamuk di dalam aula perjamuan berwarna merah dan emas',
    },
    {
      id: 'scene-047',
      actTag: 'HARAPAN · ADEGAN 10',
      title: 'Sorakan dari Atas Atap',
      kanji: '屋根の上の歓声',
      caption:
        'Lin, Kamaji, dan penghuni pemandian lainnya bersorak lega melihat Sen kembali dengan selamat.',
      image: chihiro047,
      alt: 'Lin, Kamaji, Roh Lobak, dan pekerja Aburaya bersorak dari atas atap hijau',
    },
    {
      id: 'scene-049',
      actTag: 'PERPISAHAN · ADEGAN 11',
      title: 'Janji di Tepi Jalan',
      kanji: '別れの約束',
      caption:
        'Haku melepaskan tangan Chihiro di bawah langit cerah: “Suatu hari nanti kita pasti bertemu lagi.”',
      image: chihiro049,
      alt: 'Chihiro dan Haku berpegangan tangan di jalan kota sebelum berpisah',
    },
    {
      id: 'scene-050',
      actTag: 'PULANG · ADEGAN 12',
      title: 'Kembali ke Depan Hutan',
      kanji: '帰還',
      caption:
        'Ikat rambut ungu yang berkilau jadi tanda bahwa perjalanan panjang Chihiro tadi bukan sekadar mimpi.',
      image: chihiro050,
      alt: 'Chihiro menoleh ke belakang di depan hutan hijau dengan ikat rambut ungunya',
    },
  ],
  filmFacts: [
    { label: 'Judul Resmi', value: '千と千尋の神隠し (Spirited Away)' },
    { label: 'Sutradara & Penulis', value: 'Hayao Miyazaki' },
    { label: 'Studio', value: 'Studio Ghibli' },
    { label: 'Tahun Rilis', value: '20 Juli 2001 (Jepang)' },
    { label: 'Durasi', value: '125 Menit' },
    { label: 'Musik', value: 'Joe Hisaishi' },
    { label: 'Penghargaan', value: 'Academy Award (Film Animasi Terbaik) & Golden Bear' },
  ],
  storyMotifs: [
    {
      id: 'motif-identity',
      title: 'Kenapa Nama Itu Penting?',
      badge: 'JATI DIRI',
      summary:
        'Yubaba mengendalikan semua pekerjanya dengan mengambil nama asli mereka. Begitu Chihiro dan Haku ingat nama masing-masing, sihir itu langsung gugur.',
    },
    {
      id: 'motif-river',
      title: 'Sungai Kohaku yang Hilang',
      badge: 'ALAM',
      summary:
        'Haku ternyata roh sungai yang dulu menyelamatkan Chihiro kecil—sungai yang sekarang sudah ditimbun beton untuk bangunan kota.',
    },
    {
      id: 'motif-kaonashi',
      title: 'Kenapa Kaonashi Berubah Rakus?',
      badge: 'SIFAT MANUSIA',
      summary:
        'Kaonashi sebenarnya tidak punya niat jahat; ia hanya meniru lingkungan di sekitarnya. Di pemandian yang gila emas ia ikut rakus, tapi di tempat yang tenang ia kembali lembut.',
    },
    {
      id: 'motif-train',
      title: 'Kereta Satu Arah di Atas Laut',
      badge: 'PERJALANAN',
      summary:
        'Kereta yang hanya berjalan satu arah melambangkan keberanian melangkah maju menuju hal baru, tanpa jaminan jalan balik yang mudah.',
    },
    {
      id: 'motif-hairtie',
      title: 'Arti Ikat Rambut Ungu',
      badge: 'KENANGAN',
      summary:
        'Ikat rambut buatan teman-teman di pondok Zeniba adalah satu-satunya bukti fisik yang ikut pulang ke dunia nyata di akhir film.',
    },
  ],
};

const enContent: StoryContent = {
  meta: {
    title: 'Spirited Away (千と千尋の神隠し) — Interactive Story',
    description:
      'Relive Chihiro’s journey through the spirit world of Spirited Away—from the quiet old tunnel and the Aburaya bathhouse to the train gliding over the sea.',
    ogLocale: 'en_US',
  },
  ui: {
    langSwitchLabel: 'Choose language',
    hero: {
      badge: 'INTERACTIVE STORY · STUDIO GHIBLI',
      primaryCta: 'Start Reading',
      tickerItems: [
        'SPIRITED AWAY — 千と千尋の神隠し',
        'RELEASED 2001 · DIRECTED BY HAYAO MIYAZAKI',
        'ORIGINAL SCORE BY JOE HISAISHI',
        'STUDIO GHIBLI · CHIHIRO’S SPIRIT WORLD JOURNEY',
      ],
    },
    brush: {
      cornerTag: 'Brush to Reveal',
      openLabel: 'Reveal Full Scene',
      closeLabel: 'Hide Again',
    },
    chapters: {
      heading: 'THE STORY',
      partPrefix: 'PART',
    },
    characters: {
      eyebrow: '登場人物 · MAIN CAST',
      heading: 'MEET THE CHARACTERS',
      intro:
        'Everyone working inside the Aburaya bathhouse has their own quirks and loyalties that slowly change Chihiro. Click any portrait to see the full scene up close.',
      openLabel: 'View Full Image',
      tagPrefix: 'CHARACTER',
    },
    gallery: {
      eyebrow: '場面集 · FILM GALLERY',
      heading: 'FAVORITE MOMENTS',
      prevLabel: '← Back',
      prevAria: 'Previous scene',
      nextLabel: 'Next →',
      nextAria: 'Next scene',
    },
    almanac: {
      eyebrow: '作品について · ABOUT THE FILM',
      heading: 'ABOUT THE FILM & HIDDEN DETAILS',
      detailsHeading: 'Cool Details Behind the Story',
      detailsAriaLabel: 'Cool Details Behind the Story',
      sourceHeading: 'Official Image Archive',
      sourceBodyPrefix: 'All film stills on this page come from the official',
      sourceBodySuffix:
        'gallery for Spirited Away (千と千尋の神隠し), shared freely for personal, non-commercial use:',
      sourceCta: 'Visit Studio Ghibli Official Gallery',
      closingAlt: 'Chihiro looking back toward the forest and tunnel at the end of her journey',
    },
    footer: {
      title: 'SPIRITED AWAY',
      disclaimer:
        'A non-commercial story tribute celebrating Spirited Away. All characters and film stills belong to Studio Ghibli.',
      navAriaLabel: 'Footer',
      navLinks: [
        { href: '#top', label: 'Home' },
        { href: '#concept', label: 'Brush Canvas' },
        { href: '#chapters', label: 'The Story' },
        { href: '#characters', label: 'Characters' },
        { href: '#gallery', label: 'Gallery' },
        { href: '#almanac', label: 'About Film' },
      ],
    },
    quickNav: {
      ariaLabel: 'Quick Actions',
      menuLabel: 'MENU',
      topLabel: 'TOP ↑',
    },
    navDialog: {
      eyebrow: '千と千尋の神隠し — MENU',
      heading: 'CHOOSE A SECTION',
      closeLabel: 'Close ✕',
      listAriaLabel: 'Story Sections',
      items: [
        { href: '#top', num: '00', label: 'Home', kanji: '序幕' },
        { href: '#concept', num: '01', label: 'Brush Canvas', kanji: '境界' },
        { href: '#chapters', num: '02', label: 'The Story', kanji: '五幕' },
        { href: '#characters', num: '03', label: 'Characters', kanji: '人物' },
        { href: '#gallery', num: '04', label: 'Gallery', kanji: '場面' },
        { href: '#almanac', num: '05', label: 'About the Film', kanji: '資料' },
      ],
    },
    lightbox: {
      defaultTag: 'FILM MOMENT',
      defaultTitle: 'Scene Title',
      closeLabel: 'Close ✕',
      prevAria: 'Previous scene',
      nextAria: 'Next scene',
    },
  },
  heroPanels: [
    {
      id: 'panel-left',
      clipClass: 'clip-hero-left',
      isLcp: true,
      frames: [
        {
          image: chihiro008,
          alt: 'Chihiro running down the lantern-lit spirit street at dusk toward the Aburaya bathhouse',
        },
        {
          image: chihiro007,
          alt: 'Shadowy spirits gathering around the glowing lantern food stall at twilight',
        },
        {
          image: chihiro021,
          alt: 'Chihiro and Haku reading her farewell card among the flowers outside Aburaya',
        },
        {
          image: chihiro041,
          alt: 'No-Face standing quietly on the flooded railway tracks',
        },
      ],
    },
    {
      id: 'panel-center',
      clipClass: 'clip-hero-center',
      isLcp: true,
      frames: [
        {
          image: chihiro045,
          alt: 'Chihiro flying on Haku’s white dragon back through the night sky with Boh as a mouse',
        },
        {
          image: chihiro033,
          alt: 'No-Face offering gold inside the grand red and gold Aburaya banquet hall',
        },
        {
          image: chihiro036,
          alt: 'Chihiro underwater remembering her childhood fall into the Kohaku River',
        },
        {
          image: chihiro043,
          alt: 'The Sea Train gliding smoothly across shallow water under sunset clouds',
        },
      ],
    },
    {
      id: 'panel-right',
      clipClass: 'clip-hero-right',
      isLcp: false,
      frames: [
        {
          image: chihiro009,
          alt: 'Masked Kasuga spirits crossing the red Aburaya bridge beneath glowing lanterns',
        },
        {
          image: chihiro030,
          alt: 'Frog cooks preparing a massive feast inside the busy Aburaya kitchen',
        },
        {
          image: chihiro014,
          alt: 'Tiny Soot Sprites carrying colorful star candy inside the boiler room',
        },
        {
          image: chihiro049,
          alt: 'Chihiro and Haku holding hands on the town street before saying goodbye',
        },
      ],
    },
  ],
  brushFeature: {
    heading: 'BRUSH TO ENTER THE SPIRIT WORLD',
    kanjiEyebrow: '千と千尋 — 神隠しの境界',
    japaneseQuote: '「一度あったことは忘れないものさ。思い出せないだけで。」',
    japaneseQuoteMeaning:
      '“Nothing that happens is ever really forgotten—even if you can’t recall it right away.”',
    lead: 'As soon as the sun sets and red lanterns light up across the bridge, the human world quietly steps aside for the spirits.',
    body: 'This is where Chihiro’s story truly begins: a worried kid in the backseat of her parents’ car who slowly grows brave enough to look out for everyone around her. Sweep your cursor or finger across the red canvas beside you to uncover her first night in the spirit town.',
    image: chihiro008,
    alt: 'Lantern-lit Aburaya bathhouse street as Chihiro runs past emerging spirits',
    caption: 'First Night — The Lantern Street of Aburaya',
  },
  storyActs: [
    {
      number: '01',
      kanji: '隧道',
      title: 'THE OLD TUNNEL',
      subtitle: 'Part One — Lost at Dusk',
      body: 'On the drive to their new home, Chihiro’s dad takes a wrong turn down a mossy forest road into a dark red tunnel. On the other side lies a quiet meadow and empty food stalls that suddenly come alive at sunset.',
      quote: '“Don’t look back until we’re all the way through the tunnel.”',
      image: chihiro004,
      alt: 'Chihiro watching nervously as her parents eat at the spirit world food stall',
      clipClass: 'clip-panel-slant-a',
      objectPosition: 'object-[50%_30%]',
    },
    {
      number: '02',
      kanji: '油屋',
      title: 'ABURAYA BATHHOUSE',
      subtitle: 'Part Two — Town of Eight Million Spirits',
      body: 'Night falls, a glowing ferry docks, and thousands of spirits fill the warm Aburaya bathhouse. To survive as a human in their world, Chihiro has to gather her courage and ask Kamaji for a job.',
      quote: '“Anyone who refuses to work gets turned into an animal by Yubaba.”',
      image: chihiro009,
      alt: 'Masked spirits marching over the red bridge into the Aburaya bathhouse',
      clipClass: 'clip-panel-slant-b',
      objectPosition: 'object-[50%_35%]',
    },
    {
      number: '03',
      kanji: '千尋',
      title: 'A STOLEN NAME',
      subtitle: 'Part Three — Becoming Sen',
      body: 'The moment she signs her work contract, Yubaba takes her real name and leaves her with just "Sen." When fear creeps in, Haku secretly hands back her old greeting card so she never forgets who she really is.',
      quote: '“Hold on to your real name, or you’ll never find your way home.”',
      image: chihiro021,
      alt: 'Chihiro in her pink bathhouse uniform reading her card beside Haku in the garden',
      clipClass: 'clip-panel-slant-c',
      objectPosition: 'object-[55%_25%]',
    },
    {
      number: '04',
      kanji: '顔無',
      title: 'THE FACELESS GUEST',
      subtitle: 'Part Four — Gold and Kindness',
      body: 'The entire bathhouse goes wild chasing the gold No-Face tosses around the banquet hall. Only Sen turns it down and walks away—using a bit of herbal cake to free him from his loneliness.',
      quote: '“I don’t want your gold. There’s somewhere else I need to go.”',
      image: chihiro033,
      alt: 'No-Face offering gold to bathhouse workers inside the red and gold hall',
      clipClass: 'clip-panel-slant-a',
      objectPosition: 'object-[50%_35%]',
    },
    {
      number: '05',
      kanji: '海原',
      title: 'TRAIN ACROSS THE SEA',
      subtitle: 'Part Five — Bound for Sixth Station',
      body: 'Heavy rain floods the tracks along the cliffside into a mirror-like ocean. Together with No-Face and little Boh, Sen boards a one-way train to Zeniba’s cottage before flying home on Haku’s back.',
      quote: '“Your real name is Nigihayami Kohakunushi.”',
      image: chihiro043,
      alt: 'The Sea Train gliding across calm flooded waters under sunset clouds',
      clipClass: 'clip-panel-slant-b',
      objectPosition: 'object-[50%_62%]',
    },
  ],
  characters: [
    {
      id: 'char-chihiro',
      number: '01',
      name: 'CHIHIRO / SEN',
      kanji: '荻野 千尋（千）',
      role: 'Human Girl at the Bathhouse',
      description:
        'At first she’s a ten-year-old who’s scared of everything and wants to give up. Yet tough days at the bathhouse teach her how to care, stand tall, and rescue both her parents and her friends.',
      loreNote:
        'While scrubbing a muddy River Spirit, Sen pulls an old bicycle out of the tub and earns the herbal cake that later saves both Haku and No-Face.',
      image: chihiro027,
      alt: 'Sen pulling a bicycle handlebar out of the River Spirit’s muddy bath',
      clipClass: 'clip-panel-slant-a',
      layoutVariant: 'left',
    },
    {
      id: 'char-haku',
      number: '02',
      name: 'HAKU',
      kanji: 'ハク / 饒速水小白主',
      role: 'Spirit of the Kohaku River',
      description:
        'Cool and distant in front of the bathhouse staff, yet quietly protective of Chihiro from minute one. Trapped under Yubaba’s spell after forgetting his own name, he is finally freed when Chihiro remembers the river that saved her as a child.',
      loreNote:
        'In his white dragon form, Haku cuts across the night sky carrying the shared memory of their childhood.',
      image: chihiro045,
      alt: 'Chihiro riding white dragon Haku across the night sky',
      clipClass: 'clip-panel-slant-b',
      layoutVariant: 'right',
    },
    {
      id: 'char-yubaba',
      number: '03',
      name: 'YUBABA',
      kanji: '湯婆婆',
      role: 'Owner of Aburaya Bathhouse',
      description:
        'A sharp-tongued witch who adores gold and runs her bathhouse with strict rules. Stubborn as she is, she still honors her word once Chihiro passes the final test.',
      loreNote:
        'She keeps her workers bound by stealing their real names and locking them away in the top tower.',
      image: chihiro016,
      alt: 'Close-up of Yubaba at her cluttered office desk surrounded by jewelry and contracts',
      clipClass: 'clip-panel-slant-c',
      layoutVariant: 'left',
    },
    {
      id: 'char-kaonashi',
      number: '04',
      name: 'NO-FACE (KAONASHI)',
      kanji: 'カオナシ（顔無し）',
      role: 'Lonely Masked Spirit',
      description:
        'A quiet figure who mirrors whatever feelings surround him. Inside the greedy bathhouse he grows monstrous, then settles right back down once Sen invites him onto the quiet train away from Aburaya.',
      loreNote:
        'By the end, he finds a peaceful home spinning yarn as Zeniba’s helper.',
      image: chihiro041,
      alt: 'No-Face standing quietly on the flooded train tracks',
      clipClass: 'clip-panel-slant-a',
      layoutVariant: 'right',
    },
    {
      id: 'char-kamaji',
      number: '05',
      name: 'KAMAJI & SOOT SPRITES',
      kanji: '釜爺とススワタリ',
      role: 'Boiler Man & Coal Helpers',
      description:
        'A six-armed boiler master who runs every hot water pipe in Aburaya with gruff warmth. Beside him scurry tiny soot balls happy to haul coal in exchange for colorful star candy.',
      loreNote:
        'Kamaji kept those old train tickets tucked away for forty years before handing them straight to Chihiro.',
      image: chihiro014,
      alt: 'Soot Sprites carrying colorful konpeito star candy',
      clipClass: 'clip-panel-slant-b',
      layoutVariant: 'center',
    },
  ],
  galleryScenes: [
    {
      id: 'scene-001',
      actTag: 'OPENING · SCENE 01',
      title: 'Moving Day Drive',
      kanji: '引っ越し',
      caption:
        'Chihiro hugs her farewell bouquet in the backseat just before her dad turns onto the forest road.',
      image: chihiro001,
      alt: 'Chihiro sitting in the backseat holding flowers and her school bag',
    },
    {
      id: 'scene-007',
      actTag: 'TWILIGHT · SCENE 02',
      title: 'Lanterns at the Food Stall',
      kanji: '夕暮れの屋台',
      caption:
        'Dusk settles in and shadowy spirits start taking seats at the empty counter.',
      image: chihiro007,
      alt: 'Food stall lit by red lanterns with shadowy spirits emerging',
    },
    {
      id: 'scene-010',
      actTag: 'SHELTER · SCENE 03',
      title: 'Haku’s First Warning',
      kanji: 'ハクの導き',
      caption:
        'Haku tells Chihiro to hold her breath so the bathhouse guards won’t notice her.',
      image: chihiro010,
      alt: 'Haku sheltering Chihiro against the dark outer wall of Aburaya',
    },
    {
      id: 'scene-013',
      actTag: 'BOILER ROOM · SCENE 04',
      title: 'Heart of the Bathhouse',
      kanji: 'ボイラー室',
      caption:
        'With all six arms in motion, Kamaji grabs bath herbs and pulls steam levers nonstop.',
      image: chihiro013,
      alt: 'Kamaji working the boiler room levers with six arms',
    },
    {
      id: 'scene-019',
      actTag: 'SEN · SCENE 05',
      title: 'First Day as Sen',
      kanji: '千としての初日',
      caption:
        'Dressed in her pink work uniform, Chihiro learns to stand her ground in a strange new place.',
      image: chihiro019,
      alt: 'Chihiro in her pink Aburaya uniform opening a door',
    },
    {
      id: 'scene-024',
      actTag: 'TEAMWORK · SCENE 06',
      title: 'Lin and Sen in the Courtyard',
      kanji: 'リンとの日々',
      caption:
        'Tough on the outside yet kind inside, Lin becomes the older sister looking out for Sen.',
      image: chihiro024,
      alt: 'Lin and Sen sweeping and working together in the bathhouse yard',
    },
    {
      id: 'scene-030',
      actTag: 'KITCHEN · SCENE 07',
      title: 'Rush Hour in the Kitchen',
      kanji: '油屋の厨房',
      caption:
        'The frog chefs scramble to cook a massive feast the moment word spreads of a rich guest.',
      image: chihiro030,
      alt: 'Frog cooks preparing huge dishes in the Aburaya kitchen',
    },
    {
      id: 'scene-036',
      actTag: 'MEMORY · SCENE 08',
      title: 'Remembering Kohaku River',
      kanji: '琥珀川の記憶',
      caption:
        'Chihiro recalls dropping her shoe in the river—and who carried her safely back to shore.',
      image: chihiro036,
      alt: 'Chihiro’s face underwater as childhood memories of Kohaku River return',
    },
    {
      id: 'scene-039',
      actTag: 'CLIMAX · SCENE 09',
      title: 'Chaos in the Banquet Hall',
      kanji: '大広間の嵐',
      caption:
        'When greed reaches its boiling point, the golden hall tumbles into chaos in seconds.',
      image: chihiro039,
      alt: 'Giant No-Face rampaging through the red and gold banquet hall',
    },
    {
      id: 'scene-047',
      actTag: 'HOMEBOUND · SCENE 10',
      title: 'Cheers from the Roof',
      kanji: '屋根の上の歓声',
      caption:
        'Lin, Kamaji, and the bathhouse crew cheer wildly as Sen makes it back safely.',
      image: chihiro047,
      alt: 'Lin, Kamaji, Radish Spirit, and workers cheering from the green roof',
    },
    {
      id: 'scene-049',
      actTag: 'FAREWELL · SCENE 11',
      title: 'A Promise by the Bridge',
      kanji: '別れの約束',
      caption:
        'Haku lets go of Chihiro’s hand under clear blue skies: “I promise we’ll meet again someday.”',
      image: chihiro049,
      alt: 'Chihiro and Haku holding hands on the town street before parting',
    },
    {
      id: 'scene-050',
      actTag: 'EPILOGUE · SCENE 12',
      title: 'Back at the Forest Edge',
      kanji: '帰還',
      caption:
        'A sparkling purple hair tie is the quiet proof that everything she lived through was real.',
      image: chihiro050,
      alt: 'Chihiro looking back in front of the green woods with her purple hair tie',
    },
  ],
  filmFacts: [
    { label: 'Official Title', value: '千と千尋の神隠し (Spirited Away)' },
    { label: 'Director & Writer', value: 'Hayao Miyazaki' },
    { label: 'Studio', value: 'Studio Ghibli' },
    { label: 'Release Date', value: 'July 20, 2001 (Japan)' },
    { label: 'Runtime', value: '125 Minutes' },
    { label: 'Music', value: 'Joe Hisaishi' },
    { label: 'Major Awards', value: 'Academy Award (Best Animated Feature) & Golden Bear' },
  ],
  storyMotifs: [
    {
      id: 'motif-identity',
      title: 'Why Names Matter So Much',
      badge: 'IDENTITY',
      summary:
        'Yubaba controls everyone in the bathhouse by locking away their true names. Once Chihiro and Haku remember who they are, the spell breaks.',
    },
    {
      id: 'motif-river',
      title: 'The Lost Kohaku River',
      badge: 'NATURE',
      summary:
        'Haku turns out to be the spirit of the river that saved young Chihiro—a river since buried under concrete apartments in the modern city.',
    },
    {
      id: 'motif-kaonashi',
      title: 'Why No-Face Became Greedy',
      badge: 'HUMAN NATURE',
      summary:
        'No-Face doesn’t start out malicious; he simply reflects whoever is around him. Surrounded by greed he grows ravenous, and in quiet company he turns gentle again.',
    },
    {
      id: 'motif-train',
      title: 'The One-Way Sea Train',
      badge: 'JOURNEY',
      summary:
        'A train with no return trip captures what growing up feels like: stepping forward with courage even without an easy safety net.',
    },
    {
      id: 'motif-hairtie',
      title: 'The Purple Hair Tie',
      badge: 'MEMORY',
      summary:
        'Woven by friends at Zeniba’s cottage, the shimmering purple hair tie is the one physical keepsake Chihiro brings back to the real world.',
    },
  ],
};

const contentMap: Record<Locale, StoryContent> = {
  id: idContent,
  en: enContent,
};

export function getStoryContent(lang: Locale): StoryContent {
  return contentMap[lang] ?? idContent;
}
