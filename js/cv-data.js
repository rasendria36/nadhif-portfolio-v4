/**
 * Single Source of Truth untuk Portofolio Dual-Side (Creative & Network)
 * Nadhif Wira Rasendria (v4).
 */

const SHARED_EXPERIENCE = [
  {
    id: 'exp-lpm-redaktur',
    category: 'Organisasi',
    role: 'Redaktur Artistik',
    organization: 'LPM Dimensi',
    period: 'Mei 2025 - Mei 2026',
    duration: '1 tahun',
    type: 'Organisasi Pers Mahasiswa',
    points: [
      'Memimpin serta mengoordinasi tim divisi artistik dalam melaksanakan kegiatan layouting media cetak dan digital.',
      'Merancang dan membuat template feeds Instagram LPM Dimensi agar publikasi tetap konsisten dan terstruktur.',
    ],
  },
  {
    id: 'exp-lpm-staff',
    category: 'Organisasi',
    role: 'Staff Layout',
    organization: 'LPM Dimensi',
    period: 'Mei 2024 - Mei 2025',
    duration: '1 Tahun',
    type: 'Organisasi Pers Mahasiswa',
    points: [
      'Melakukan layouting untuk majalah tahunan LPM Dimensi bersama tim editorial.',
      'Membuat konten sekaligus mengerjakan layouting feeds Instagram LPM Dimensi.',
    ],
  },
  {
    id: 'exp-polines-tv',
    category: 'Organisasi',
    role: 'Staff Kreatif',
    organization: 'Polines TV',
    period: 'Juli 2024 - Sep 2025',
    duration: '1 Tahun 2 Bulan',
    type: 'Organisasi Broadcasting Kampus',
    points: [
      'Berkontribusi dalam pengolahan ide kreatif konten siaran dan program publikasi organisasi.',
      'Membuat materi konten visual untuk keperluan media sosial resmi Polines TV.',
    ],
  },
  {
    id: 'exp-wisuda-pd',
    category: 'Produksi Acara',
    role: 'Program Director',
    organization: 'Wisuda Pusat Polines (Ke-53 & Ke-54)',
    period: '2024 - 2025',
    duration: '2 Periode',
    type: 'Produksi Broadcasting Kampus',
    points: [
      'Bertindak sebagai Program Director pada siaran acara wisuda pusat Polines ke-53 dan ke-54.',
      'Mengoordinasikan alur pengambilan gambar kamera, transisi visual, dan ritme jalannya acara langsung.',
    ],
  },
];

const NETWORK_INTERNSHIPS = [
  {
    id: 'intern-bku',
    category: 'Magang',
    role: 'Network Operations Center (NOC)',
    organization: 'PT Bintang Komunikasi Utama',
    duration: '6 Bulan',
    type: 'Magang Industri',
    period: 'Operasional & Monitoring Jaringan',
    points: [
      'Memantau performa trafik, ketersediaan link, serta status perangkat jaringan pelanggan secara real-time melalui dashboard NMS.',
      'Melakukan penanganan awal tiket gangguan (Level 1 troubleshooting), eskalasi insiden ke tim lapangan, dan pemantauan hingga layanan pulih.',
      'Menyusun laporan harian log insiden, analisis downtime berkala, serta dokumentasi histori penanganan gangguan jaringan.',
    ],
  },
  {
    id: 'intern-bakti',
    category: 'Magang',
    role: 'Network Operations Center (NOC)',
    organization: 'BAKTI Komdigi',
    duration: '4 Bulan',
    type: 'Magang Instansi',
    period: 'Operasional Infrastruktur Telekomunikasi',
    points: [
      'Membantu pemantauan operasional jaringan telekomunikasi dan status konektivitas site secara berkala di ruang kendali NOC.',
      'Melakukan pencatatan alarm perangkat, verifikasi konektivitas link transmisi, dan koordinasi tindak lanjut gangguan bersama tim teknis.',
      'Mendukung rekapitulasi data performa layanan (SLA) serta pembuatan laporan monitoring operasional mingguan.',
    ],
  },
];

const TELECOM_PROJECTS = [
  {
    id: 'proj-jarkom',
    title: 'Perancangan Topologi Jaringan Komputer',
    category: 'Jaringan',
    year: '2024',
    role: 'Network Designer',
    image: './assets/images/project-1.png',
    imageAlt: 'Diagram perancangan topologi jaringan komputer terstruktur',
    summary:
      'Perancangan dan desain topologi jaringan komputer untuk memetakan segmen perangkat, jalur routing, dan konektivitas antar node pada mata kuliah Jaringan Komputer.',
    problem:
      'Dibutuhkan pemetaan alamat IP dan jalur distribusi trafik yang rapi agar komunikasi antar segmen berjalan efisien dan mudah diuji.',
    solution:
      'Menyusun desain topologi terstruktur lengkap dengan pembagian subnet, alokasi router gateway, serta segmentasi switch akses.',
    impact:
      'Menghasilkan rancangan arsitektur jaringan yang terdokumentasi jelas dan siap diimplementasikan dalam simulasi maupun perangkat nyata.',
    stack: ['Jaringan Komputer', 'Topologi & Subnetting', 'Router & Switch'],
  },
  {
    id: 'proj-fiber',
    title: 'Perancangan Jalur Sistem Jaringan Fiber Optik',
    category: 'Fiber Optik',
    year: '2025',
    role: 'Optical Network Designer',
    image: './assets/images/project-2.png',
    imageAlt: 'Diagram jalur distribusi sistem jaringan fiber optik OLT hingga ONT',
    summary:
      'Perancangan dan desain jalur jaringan fiber optik dari sentral hingga titik akhir pengguna untuk proyek mata kuliah Sistem Jaringan Fiber Optik.',
    problem:
      'Penentuan rute kabel feeder, distribusi, dan penempatan splitter harus menjaga batas redaman link optik agar kualitas sinyal tetap terpenuhi.',
    solution:
      'Merancang alur OLT - ODC - ODP - ONT beserta perhitungan link budget, rasio splitter, titik splicing, serta jenis konektor optik.',
    impact:
      'Memastikan rancangan jalur fiber optik memiliki margin daya terima aman sesuai standar jaringan akses FTTH.',
    stack: ['Fiber Optic & FTTH', 'Link Budget', 'Splicing & Konektorisasi'],
  },
  {
    id: 'proj-fogponic',
    title: 'Sistem IoT Fogponic Tanaman Selada',
    category: 'IoT & Sensor',
    year: '2025',
    role: 'IoT System Builder',
    image: './assets/images/project-3.png',
    imageAlt: 'Tampilan dashboard monitoring dan controlling sistem IoT fogponic tanaman selada',
    summary:
      'Pembuatan dan perancangan sistem Internet of Things untuk monitoring dan controlling pertumbuhan tanaman selada dengan metode fogponic.',
    problem:
      'Budidaya fogponic membutuhkan pengkabutan nutrisi serta pemantauan suhu dan kelembapan ruang akar yang konsisten agar tanaman selada tumbuh optimal.',
    solution:
      'Merangkai node sensor terhubung jaringan IoT untuk membaca kondisi lingkungan secara berkala dan mengendalikan siklus fogger secara otomatis.',
    impact:
      'Memudahkan pemantauan kondisi nutrisi serta pengkabutan tanaman secara terkendali tanpa pengecekan manual terus-menerus.',
    stack: ['Internet of Things', 'Sensor & Aktuator', 'Monitoring & Controlling'],
  },
  {
    id: 'proj-antena',
    title: 'Perancangan Antena Microstrip',
    category: 'RF & Antena',
    year: '2025',
    role: 'RF & Antenna Designer',
    image: './assets/images/project-4.png',
    imageAlt: 'Visualisasi geometri patch dan kurva S11 perancangan antena microstrip',
    summary:
      'Pembuatan dan perancangan antena microstrip untuk memenuhi parameter resonansi frekuensi kerja pada mata kuliah Antena dan Saluran Transmisi.',
    problem:
      'Perlu menentukan dimensi patch, ketebalan substrat, dan pencatu saluran transmisi agar nilai return loss dan VSWR memenuhi target.',
    solution:
      'Menghitung dimensi patch rectangular, menyelaraskan impedansi saluran 50 Ohm, serta mengevaluasi kurva parameter S11.',
    impact:
      'Menghasilkan desain antena microstrip ringkas dengan kecocokan impedansi baik untuk aplikasi komunikasi nirkabel.',
    stack: ['Antena & Saluran Transmisi', 'Wireless RF', 'Microstrip Patch'],
  },
  {
    id: 'proj-debit-air',
    title: 'Web Controlling Penggunaan Debit Air',
    category: 'Web & Database',
    year: '2025',
    role: 'Web & Database Builder',
    image: './assets/images/project-5.png',
    imageAlt: 'Tampilan aplikasi web controlling penggunaan debit air dan log database',
    summary:
      'Pembuatan dan perancangan aplikasi web untuk mengendalikan serta mencatat penggunaan debit air berbasis integrasi database pada mata kuliah Pemrograman Web dan Database.',
    problem:
      'Pencatatan konsumsi air dan pengendalian aliran memerlukan antarmuka terpusat yang menyimpan riwayat pemakaian secara terstruktur.',
    solution:
      'Membangun antarmuka web yang menampilkan laju debit air, kontrol status katup, dan tabel log riwayat yang tersimpan di database.',
    impact:
      'Memungkinkan pemantauan volume penggunaan air dan kontrol aliran dilakukan langsung melalui browser secara rapi.',
    stack: ['Pemrograman Web', 'Database', 'Controlling Interface'],
  },
];

const BROADCAST_PD_PROJECT = {
  id: 'proj-broadcast-pd',
  title: 'PD (Program Director)',
  category: 'Broadcasting',
  year: '2024 - 2025',
  role: 'Program Director',
  image: './assets/images/design-3.png',
  imageAlt: 'Visual produksi siaran langsung Program Director Polines TV dan Wisuda Pusat Polines',
  gallery: [
    {
      src: './assets/images/design-3.png',
      alt: 'Visual produksi siaran langsung Program Director Polines TV dan Wisuda Pusat Polines',
      caption: 'Pengarahan program siaran langsung, manajemen blok kamera, dan visual broadcast Wisuda Pusat Polines.',
    },
  ],
  summary:
    'Bertugas sebagai Program Director (PD) untuk mengarahkan alur pengambilan gambar, penempatan kamera, transisi visual PGM/PRV, dan ritme jalannya acara siaran langsung skala kampus termasuk Wisuda Pusat Polines Ke-53 dan Ke-54.',
  problem:
    'Siaran langsung acara seremonial dan program siaran kampus membutuhkan koordinasi real-time lintas juru kamera, floor director, dan operator grafis.',
  solution:
    'Menyusun rundown shot, memberi aba-aba pergantian sudut kamera secara presisi selama siaran berlangsung, serta menjaga konsistensi pacing tayangan live.',
  impact:
    'Siaran langsung Wisuda Pusat Polines Ke-53 dan Ke-54 beserta produksi program Polines TV berjalan lancar, rapi, dan sinkron di setiap segmen.',
  stack: ['Program Director', 'Live Multi-Camera', 'Wisuda Pusat Polines', 'Broadcasting'],
};

const BROADCAST_TALKSHOW_PROJECT = {
  id: 'proj-broadcast',
  title: 'Produksi Talkshow',
  category: 'Broadcasting',
  year: '2024 - 2025',
  role: 'Floor Director & Switcher (2x Produksi)',
  image: './assets/images/project-6.png',
  imageAlt: 'Tampilan multiview switcher 2x produksi talkshow edukatif tim broadcasting',
  gallery: [
    {
      src: './assets/images/project-6.png',
      alt: 'Tampilan multiview switcher produksi talkshow edukatif tim broadcasting',
      caption: 'Panel multiview switcher PGM/PRV dan koordinasi pengambilan sudut kamera pada 2x produksi talkshow.',
    },
  ],
  sessions: [
    {
      label: 'Produksi Talkshow #1',
      role: 'Floor Director & Live Switcher',
      desc: 'Koordinasi aba-aba pembawa acara di studio dan eksekusi transisi PGM/PRV multi-kamera pada produksi talkshow edukatif pertama.',
    },
    {
      label: 'Produksi Talkshow #2',
      role: 'Floor Director & Live Switcher',
      desc: 'Pelaksanaan sesi produksi talkshow kedua mencakup sinkronisasi sudut kamera, perpindahan segmen, dan kontrol alur siaran studio.',
    },
  ],
  summary:
    'Terlibat langsung dalam 2x produksi acara talkshow edukatif secara berkelompok pada mata kuliah Broadcasting sebagai Floor Director sekaligus Switcher.',
  problem:
    'Acara talkshow multi-kamera menuntut sinkronisasi cepat antara arahan pembawa acara di studio dan pergantian sudut kamera secara langsung.',
  solution:
    'Mengoordinasikan aba-aba di lantai studio sebagai Floor Director sekaligus mengeksekusi transisi PGM/PRV multi-kamera pada perangkat switcher.',
  impact:
    'Menjaga transisi segmen tetap mulus pada 2x produksi talkshow edukatif dan menjadi pengalaman teknis penting di studio broadcast.',
  stack: ['Broadcasting', '2x Produksi Talkshow', 'Floor Director', 'Live Switcher'],
};

const DESIGN_PROJECTS = [
  // [EDIT] Tambah objek { src, alt, caption } ke array `gallery` agar otomatis mengisi 3 kartu preview di dalam folder sekaligus galeri penuh pada halaman tab baru `project.html`.
  {
    id: 'photo-wisuda-nisrina',
    title: 'Foto Wisuda Nisrina',
    category: 'Photography',
    year: '2025',
    role: 'Graduation Photographer',
    image: './assets/images/photography/wisuda-nisrina/nisrina-01.jpg',
    imageAlt: 'Potret wisuda bersama kedua orang tua di tangga kampus Polines',
    gallery: [
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-01.jpg',
        alt: 'Potret wisuda bersama kedua orang tua memegang map ijazah dan buket di tangga kampus',
        caption: 'Potret formal wisuda bersama kedua orang tua dengan map ijazah Polines dan buket biru di tangga gedung kampus.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-02.jpg',
        alt: 'Potret keluarga wisuda sudut miring dinamis di bawah koridor kaca kampus',
        caption: 'Komposisi sudut miring dinamis bersama keluarga di bawah koridor kaca arsitektural kampus.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-03.jpg',
        alt: 'Potret hangat keluarga wisuda di tangga kampus dengan senyum lepas',
        caption: 'Momen hangat bersama keluarga di tangga gedung kampus dengan ekspresi natural, map ijazah, dan buket.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-04.jpg',
        alt: 'Potret editorial high-angle di tangga kayu memegang buket biru dan map ijazah',
        caption: 'High-angle editorial solo di tangga kayu hangat sambil memegang buket bunga biru dan map ijazah.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-05.jpg',
        alt: 'Potret editorial overhead berbaring santai di tangga kayu mengangkat map ijazah',
        caption: 'Potret editorial sudut atas berbaring santai di tangga kayu sambil mengangkat map kelulusan Polines.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-06.jpg',
        alt: 'Potret solo backlit duduk santai di tangga kayu di depan jendela lebar',
        caption: 'Potret solo backlit duduk santai di anak tangga kayu dengan cahaya alami jendela besar di belakang.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-07.jpg',
        alt: 'Potret editorial jas hitam dan samir kelulusan bersandar di dinding batu',
        caption: 'Potret editorial jas hitam dengan samir kelulusan bersandar di dinding batu sambil memegang topi toga.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-08.jpg',
        alt: 'Potret formal jas hitam dan dasi di depan latar dinding jingga hangat',
        caption: 'Potret formal jas hitam dan dasi dengan senyum natural di depan latar dinding jingga hangat.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-09.jpg',
        alt: 'Foto keluarga lengkap formasi lebar di tangga utama gedung kampus',
        caption: 'Foto keluarga lengkap dalam formasi lebar di tangga utama gedung kampus dengan latar arsitektur bersih.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-10.jpg',
        alt: 'Potret keluarga lengkap berjajar di bawah kanopi lorong kaca dan baja',
        caption: 'Potret keluarga lengkap berjajar di bawah kanopi lorong kaca dan struktur baja kampus.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-11.jpg',
        alt: 'Pose candid penuh energi bersama keluarga di depan fasad berlogo Polines',
        caption: 'Pose candid penuh energi bersama keluarga di depan fasad berlogo Politeknik Negeri Semarang.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-12.jpg',
        alt: 'Momen selebrasi keluarga mengangkat map ijazah di depan emblem kampus',
        caption: 'Momen selebrasi ceria keluarga mengangkat map kelulusan dengan latar emblem kampus Polines.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-13.jpg',
        alt: 'Potret keluarga duduk santai bertingkat di anak tangga batu gedung kampus',
        caption: 'Potret keluarga duduk santai bertingkat di anak tangga batu gedung kampus dengan blocking seimbang.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-14.jpg',
        alt: 'Komposisi vertikal simetris bersama keluarga di koridor beratap kaca',
        caption: 'Komposisi vertikal simetris bersama keluarga di sepanjang koridor beratap kaca kampus.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-15.jpg',
        alt: 'Potret vertikal keluarga lengkap membingkai kemegahan fasad gedung kampus',
        caption: 'Potret vertikal keluarga lengkap yang membingkai kemegahan fasad dan tangga utama gedung kampus.',
      },
      {
        src: './assets/images/photography/wisuda-nisrina/nisrina-16.jpg',
        alt: 'Potret formal vertikal wisudawan bersama kedua orang tua di depan gedung',
        caption: 'Potret formal vertikal wisudawan bersama kedua orang tua di depan pintu masuk gedung kampus.',
      },
    ],
    summary:
      'Sesi pemotretan dokumentasi kelulusan untuk Nisrina yang menampilkan potret formal toga, ekspresi candid bersama keluarga, dan detail momen wisuda di area kampus.',
    problem:
      'Menangkap pencahayaan alami di luar ruangan sekaligus menjaga kerapian komposisi toga dan latar arsitektur kampus saat jadwal wisuda yang padat.',
    solution:
      'Mengatur arahan pose terstruktur, memanfaatkan cahaya lembut serta bokeh lensa bukaan besar, lalu menyelaraskan color grading hangat agar serasi antar foto.',
    impact:
      'Menghasilkan rangkaian foto wisuda yang rapi, tajam, dan siap digunakan untuk arsip pribadi maupun portofolio fotografi potret.',
    stack: ['Graduation Photography', 'Portrait Direction', 'Color Grading'],
  },
  {
    id: 'photo-wisuda-erika',
    title: 'Foto Wisuda Erika',
    category: 'Photography',
    year: '2025',
    role: 'Graduation Photographer',
    image: './assets/images/photography/wisuda-erika/erika-01.jpg',
    imageAlt: 'Potret wisuda Erika dengan kebaya krem dan samir kuning Polines bersama sahabat',
    gallery: [
      {
        src: './assets/images/photography/wisuda-erika/erika-01.jpg',
        alt: 'Potret wisuda Erika di dalam lift dengan kebaya krem dan samir kuning Polines bersama sahabat',
        caption: 'Potret wisuda di dalam lift dengan kebaya krem, samir kuning Polines, dan momen playful bersama sahabat.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-02.jpg',
        alt: 'Potret candid backlit Erika di dekat jendela kampus bersama sahabat',
        caption: 'Potret candid backlit di dekat jendela kampus menampilkan detail brokat kebaya dengan cahaya alami.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-03.jpg',
        alt: 'Momen Erika berjalan bergandengan tangan di jalur ramp terbuka area kampus',
        caption: 'Momen berjalan bergandengan tangan di jalur ramp terbuka area kampus.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-04.jpg',
        alt: 'Close-up profil samping editorial Erika merapikan rambut di sore hari',
        caption: 'Close-up profil samping editorial merapikan rambut dengan bokeh lembut di sore hari.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-05.jpg',
        alt: 'Potret Erika menoleh ke belakang menampilkan detail punggung kebaya brokat',
        caption: 'Potret menoleh ke belakang menampilkan detail punggung kebaya brokat di cahaya senja.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-06.jpg',
        alt: 'Potret editorial Erika berdiri menyandar di dinding panel kayu vertikal',
        caption: 'Potret editorial berdiri menyandar di dinding panel kayu vertikal dengan ekspresi tenang.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-07.jpg',
        alt: 'Potret full-body Erika di anak tangga batu luar ruangan berbingkai dedaunan',
        caption: 'Potret full-body di anak tangga batu luar ruangan berbingkai dedaunan tropis.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-08.jpg',
        alt: 'Sudut atas candid Erika melambaikan tangan ke kamera di area lapangan',
        caption: 'Sudut atas candid melambaikan tangan ke kamera dengan pose santai di area lapangan kampus.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-09.jpg',
        alt: 'Detail candid sudut atas bergandengan tangan sambil menenteng topi toga',
        caption: 'Detail candid sudut atas bergandengan tangan sambil menenteng topi toga saat melangkah.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-10.jpg',
        alt: 'Close-up detail kebaya brokat krem, kain songket, dan medali wisuda Polines',
        caption: 'Close-up estetis detail kebaya brokat krem, kain songket merah muda, dan medali wisuda Polines.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-11.jpg',
        alt: 'Momen candid persiapan merapikan kerah kebaya di depan jendela besar',
        caption: 'Momen candid persiapan merapikan kerah kebaya di depan jendela besar bersama sahabat.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-12.jpg',
        alt: 'Komposisi arsitektural Erika menuruni tangga gedung kampus',
        caption: 'Komposisi arsitektural menuruni tangga gedung kampus dengan garis perspektif tegas.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-13.jpg',
        alt: 'Potret sinematik duduk saling membelakangi di bangku beton koridor kampus',
        caption: 'Potret sinematik duduk saling membelakangi di bangku beton koridor kampus.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-14.jpg',
        alt: 'Potret senja bersandar di balkon berpagar biru-putih area kampus',
        caption: 'Potret senja bersandar di balkon berpagar biru-putih dengan pencahayaan atmosferik.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-15.jpg',
        alt: 'Potret sudut rendah arsitektural Erika di tangga luar gedung kampus',
        caption: 'Sudut rendah arsitektural di tangga luar gedung menatap ke arah kamera.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-16.jpg',
        alt: 'Potret vertikal hangat Erika bersama sahabat di dalam lift gedung kampus',
        caption: 'Potret vertikal hangat bersama sahabat di dalam lift gedung kampus.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-17.jpg',
        alt: 'Momen candid ceria berpose mengulurkan tangan ke kamera bersama sahabat',
        caption: 'Momen candid ceria berpose mengulurkan tangan ke kamera bersama sahabat di lapangan.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-18.jpg',
        alt: 'Potret Erika menoleh lembut berlatar rimbun dedaunan hijau gelap',
        caption: 'Potret menoleh lembut berlatar rimbun dedaunan hijau gelap di sudut kampus.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-19.jpg',
        alt: 'Potret close-medium Erika mengenakan kebaya krem berlatar panel kayu hangat',
        caption: 'Potret close-medium kebaya krem berlatar tekstur dinding kayu hangat.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-20.jpg',
        alt: 'Detail medium kebaya brokat dan samir kuning Polines di dekat tangga',
        caption: 'Detail medium kebaya brokat dan samir kuning Polines di dekat pegangan tangga.',
      },
      {
        src: './assets/images/photography/wisuda-erika/erika-21.jpg',
        alt: 'Potret outdoor santai bersama sahabat di bawah cermin cembung area kampus',
        caption: 'Potret outdoor santai bersama sahabat di bawah cermin cembung area kampus.',
      },
    ],
    summary:
      'Dokumentasi sesi foto wisuda untuk Erika dengan fokus pada potret editorial outdoor, framing natural light, dan variasi sudut pengambilan gambar.',
    problem:
      'Menyesuaikan arah datang cahaya matahari serta menjaga tone kulit tetap natural di berbagai sudut lokasi pemotretan kampus.',
    solution:
      'Memilih sudut bayangan terbuka dengan komposisi medium close-up hingga full-body, disertai penyesuaian highlight dan shadow secara konsisten.',
    impact:
      'Menyajikan galeri foto kelulusan yang estetik dengan konsistensi warna dan ketajaman detail pada setiap frame.',
    stack: ['Graduation Photography', 'Natural Light', 'Lightroom Editing'],
  },
  {
    id: 'photo-grup-adel',
    title: 'Foto Grup Adel',
    category: 'Photography',
    year: '2025',
    role: 'Group Photographer',
    image: './assets/images/photography/grup-adel/adel-01.jpg',
    imageAlt: 'Close-up ceria enam sahabat Foto Grup Adel dengan samir kuning Polines',
    gallery: [
      {
        src: './assets/images/photography/grup-adel/adel-01.jpg',
        alt: 'Close-up ceria enam sahabat merapat tersenyum bersama samir kuning Polines',
        caption: 'Close-up ceria enam sahabat merapat tersenyum bersama samir kuning Polines.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-02.jpg',
        alt: 'Komposisi editorial malam grup Adel bergandengan tangan di zebra cross kampus',
        caption: 'Komposisi editorial malam bergandengan tangan menyeberangi zebra cross kampus.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-03.jpg',
        alt: 'Potret grup Adel duduk santai di tangga kayu sambil melambaikan tangan kompak',
        caption: 'Potret grup duduk santai di tangga kayu sambil melambaikan tangan kompak ke kamera.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-04.jpg',
        alt: 'Potret malam atmosferik bercahaya dramatis di depan lemari pendingin kampus',
        caption: 'Potret malam atmosferik bercahaya dramatis di depan lemari pendingin minuman kampus.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-05.jpg',
        alt: 'Detail close-up tangan menyatukan medali wisuda Politeknik Negeri Semarang',
        caption: 'Detail close-up tangan menyatukan medali wisuda Politeknik Negeri Semarang melingkar.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-06.jpg',
        alt: 'Formasi vertikal kreatif grup Adel mengintip di balik bahu berlatar kayu',
        caption: 'Formasi vertikal kreatif berbaris mengintip di balik bahu dengan latar panel kayu.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-07.jpg',
        alt: 'Pose formasi bintang geometris grup Adel di depan dinding kayu kampus',
        caption: 'Pose formasi bintang geometris penuh energi di depan dinding kayu gedung kampus.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-08.jpg',
        alt: 'Potret vertikal grup berjalan kompak di jalur zebra cross koridor biru',
        caption: 'Potret vertikal berjalan kompak di jalur zebra cross beratap koridor biru kampus saat petang.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-09.jpg',
        alt: 'Sudut atas editorial di tangga kayu mengenakan selempang kelulusan marun',
        caption: 'Sudut atas editorial di tangga kayu mengenakan selempang kelulusan marun dan putih.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-10.jpg',
        alt: 'Barisan profil diagonal seragam kemeja putih dan denim di depan gedung',
        caption: 'Barisan profil diagonal seragam kemeja putih dan denim di depan gedung kampus.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-11.jpg',
        alt: 'Formasi diagonal malam grup Adel di lapangan basket memamerkan selempang',
        caption: 'Formasi diagonal malam di lapangan basket memamerkan selempang kelulusan.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-12.jpg',
        alt: 'Potret vertikal enam sahabat berdiri rapi di depan dinding Training Centre',
        caption: 'Potret vertikal enam sahabat berdiri rapi di depan dinding kayu Training Centre.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-13.jpg',
        alt: 'Komposisi lebar senja bergandengan tangan berjajar di tangga batu kampus',
        caption: 'Komposisi lebar senja bergandengan tangan berjajar di tangga batu utama kampus.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-14.jpg',
        alt: 'Formasi piramida vertikal bertingkat kompak berlatar dinding kayu hangat',
        caption: 'Formasi piramida vertikal bertingkat kompak berlatar dinding kayu hangat.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-15.jpg',
        alt: 'Eksperimen slow-shutter berputar melingkar di bawah sorot lampu lapangan',
        caption: 'Eksperimen slow-shutter berputar melingkar di bawah sorot lampu lapangan basket malam.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-16.jpg',
        alt: 'Sudut atas vertikal duduk santai bersama di tangga gedung dengan selempang',
        caption: 'Sudut atas vertikal duduk santai bersama di tangga gedung dengan selempang kelulusan.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-17.jpg',
        alt: 'Gerak dinamis slow-shutter bergandengan melingkar menangkap energi malam',
        caption: 'Gerak dinamis slow-shutter bergandengan melingkar menangkap energi kebersamaan malam.',
      },
      {
        src: './assets/images/photography/grup-adel/adel-18.jpg',
        alt: 'Eksplorasi motion blur ritmis di lapangan basket dengan efek jejak cahaya',
        caption: 'Eksplorasi motion blur ritmis di lapangan basket kampus dengan efek jejak cahaya.',
      },
    ],
    summary:
      'Sesi fotografi grup bersama Adel yang memadukan foto formasi kompak, interaksi candid santai, serta komposisi bingkai lebar agar setiap anggota terlihat jelas.',
    problem:
      'Mengatur posisi dan kedalaman fokus banyak orang dalam satu bingkai agar ekspresi seluruh anggota tetap tajam dan proporsional.',
    solution:
      'Menentukan blocking bertingkat dengan lensa sudut lebar, menjaga bukaan diafragma cukup dalam, dan mengarahkan interaksi natural antar anggota grup.',
    impact:
      'Memberikan koleksi foto grup yang hidup, seimbang secara visual, dan terdokumentasi rapi dalam satu seri tema warna.',
    stack: ['Group Photography', 'Pose & Blocking', 'Color Grading'],
  },
  {
    id: 'des-social-media',
    title: 'Desain Social Media',
    category: 'Desain',
    year: '2025',
    role: 'Redaktur Artistik',
    image: './assets/images/design-1.png',
    imageAlt: 'Mockup sistem template modular 3 kolom Desain Social Media',
    gallery: [
      {
        src: './assets/images/design-1.png',
        alt: 'Mockup sistem template modular 3 kolom Desain Social Media',
        caption: 'Sistem template grid konten media sosial dengan hierarki tipografi dan palet warna konsisten.',
      },
    ],
    socialProjects: [
      {
        id: 'social-lpm-dimensi',
        indexLabel: '01',
        partner: 'LPM Dimensi',
        handle: '@lpmdimensi',
        period: '2024 - 2026',
        role: 'Redaktur Artistik',
        initials: 'LD',
        bio: 'Lembaga Pers Mahasiswa Politeknik Negeri Semarang. Laporan utama, opini, dan publikasi kampus.',
        description:
          'Bertanggung jawab sebagai Redaktur Artistik dan Staff Layout LPM Dimensi untuk menyusun sistem grid feeds Instagram 4:5 lintas rubrik, template infografis, dan standar tipografi agar identitas publikasi tetap konsisten.',
        phoneScreenshot: '',
        feeds: [],
      },
      {
        id: 'social-polines-tv',
        indexLabel: '02',
        partner: 'Polines TV',
        handle: '@polinestv',
        period: '2024 - 2025',
        role: 'Staff Kreatif',
        initials: 'PTV',
        bio: 'Organisasi Broadcasting Kampus Politeknik Negeri Semarang. Program kreatif, siaran, dan informasi.',
        description:
          'Merancang materi konten visual media sosial resmi Polines TV sebagai Staff Kreatif, mulai dari poster pengumuman program, visual teaser siaran, hingga penyelarasan identitas grafis publikasi.',
        phoneScreenshot: '',
        feeds: [],
      },
      {
        id: 'social-partner-03',
        indexLabel: '03',
        partner: 'Partner Kolaborasi #03',
        handle: '@partner.social',
        period: '2025',
        role: 'Social Media Designer',
        initials: 'P3',
        bio: 'Slot proyek desain feeds Instagram partner dan kolaborasi. Siap diisi profil dan karya visual.',
        description:
          'Slot showcase untuk proyek desain konten media sosial bersama partner eksternal maupun kolaborasi tim, mencakup konsep visual kampanye, komposisi feeds 4:5, dan variasi materi promosi.',
        phoneScreenshot: '',
        feeds: [],
      },
    ],
    summary:
      'Merancang konten visual dan sistem template modular media sosial agar publikasi lintas rubrik tetap konsisten, rapi, serta mudah diproduksi tim.',
    problem:
      'Jadwal rilis konten yang padat membutuhkan kerangka visual seragam agar identitas publikasi media sosial tetap rapi meski dikerjakan bergantian.',
    solution:
      'Menyusun grid modular 4:5, hierarki tipografi rubrik, variasi palet warna editorial, serta komponen master untuk produksi konten.',
    impact:
      'Mempercepat koordinasi layouting konten harian sekaligus menjaga konsistensi tampilan media sosial.',
    stack: ['Desain Social Media', 'Sistem Grid Modular', 'Koordinasi Artistik'],
  },
  {
    id: 'des-katalog',
    title: 'Desain Katalog',
    category: 'Desain',
    year: '2025',
    role: 'Graphic & Catalog Designer',
    image: './assets/images/katalog/kwu-portrait/page-01.jpg',
    imageAlt: 'Sampul Katalog UKM Kewirausahaan The Story of Our Greatest Team',
    gallery: [
      {
        src: './assets/images/katalog/kwu-portrait/page-01.jpg',
        alt: 'Sampul depan Katalog UKM Kewirausahaan format A4 portrait',
        caption: 'Katalog The Story of Our Greatest Team (Format A4 Portrait, 25 halaman).',
      },
      {
        src: './assets/images/katalog/kwu-landscape/page-01.jpg',
        alt: 'Sampul depan Katalog The Journey of UKM Kewirausahaan format landscape 3:2',
        caption: 'Katalog The Journey of UKM Kewirausahaan (Format Landscape 3:2, 31 halaman).',
      },
      {
        src: './assets/images/katalog/kwu-portrait/page-02.jpg',
        alt: 'Halaman pembuka Katalog UKM Kewirausahaan Politeknik Negeri Semarang',
        caption: 'Tata letak halaman pembuka dan komposisi tipografi editorial katalog.',
      },
    ],
    catalogBooks: [
      {
        id: 'kwu-portrait',
        title: 'The Story of Our Greatest Team',
        subtitle: 'Katalog Profil UKM Kewirausahaan',
        badge: 'A4 Portrait',
        formatLabel: 'Portrait 25 Halaman',
        orientation: 'portrait',
        aspectWidth: 1018,
        aspectHeight: 1440,
        pageCount: 25,
        coverSrc: './assets/images/katalog/kwu-portrait/page-01.jpg',
        coverAlt: 'Sampul depan Katalog UKM Kewirausahaan The Story of Our Greatest Team',
        basePath: './assets/images/katalog/kwu-portrait/page-',
        ext: '.jpg',
      },
      {
        id: 'kwu-landscape',
        title: 'The Journey of UKM Kewirausahaan',
        subtitle: 'Beau Team Full Kewirausahaan',
        badge: 'Landscape 3:2',
        formatLabel: 'Landscape 31 Halaman',
        orientation: 'landscape',
        aspectWidth: 1361,
        aspectHeight: 908,
        pageCount: 31,
        coverSrc: './assets/images/katalog/kwu-landscape/page-01.jpg',
        coverAlt: 'Sampul depan Katalog The Journey of UKM Kewirausahaan',
        basePath: './assets/images/katalog/kwu-landscape/page-',
        ext: '.jpg',
      },
    ],
    summary:
      'Dua publikasi katalog resmi UKM Kewirausahaan Politeknik Negeri Semarang dalam dua format berbeda (A4 Portrait dan Landscape 3:2). Klik salah satu buku di rak untuk membuka pratinjau halaman interaktif.',
    problem:
      'Menyajikan profil tim, lini produk, dan dokumentasi kegiatan dalam jumlah banyak secara rapi agar tetap nyaman dibaca dan konsisten di setiap halaman.',
    solution:
      'Menyusun sistem grid katalog terpadu, hierarki label kategori dan detail produk yang jelas, serta margin aman cetak dan ekspor digital.',
    impact:
      'Menghasilkan materi katalog visual yang tertata rapi, informatif, dan siap digunakan untuk kebutuhan promosi maupun publikasi.',
    stack: ['Desain Katalog', 'Grid Produk & Informasi', 'Pra-Produksi Grafika'],
  },
  {
    id: 'des-poster',
    title: 'Poster (Desain Cetak)',
    category: 'Desain',
    year: '2024 - 2025',
    role: 'Graphic & Print Designer',
    layout: 'poster-masonry',
    image: './assets/images/design-2.png',
    imageAlt: 'Mockup poster dan tata letak Desain Cetak dengan hierarki tipografi kuat',
    gallery: [
      {
        src: './assets/images/design-2.png',
        alt: 'Mockup poster dan tata letak Desain Cetak dengan hierarki tipografi kuat',
        caption: 'Komposisi poster cetak dan tata letak editorial dengan grid terstruktur serta margin aman cetak.',
      },
    ],
    summary:
      'Merancang berbagai karya poster dan materi desain cetak lainnya termasuk tata letak majalah tahunan LPM Dimensi, dari struktur grid, tipografi headline, hingga kesiapan pra-produksi cetak.',
    problem:
      'Materi cetak promosi maupun publikasi informasi memerlukan daya tarik visual kuat dari jarak pandang sekaligus tetap rapi dan terbaca jelas.',
    solution:
      'Menerapkan sistem grid terukur, kontras tipografi yang tegas, pengelolaan warna siap cetak (CMYK/bleed), serta alur pra-produksi grafika.',
    impact:
      'Menghasilkan karya poster dan publikasi desain cetak yang komunikatif, proporsional, dan siap cetak tanpa revisi teknis.',
    stack: ['Desain Poster', 'Desain Cetak', 'Tipografi & Grid', 'Pra-Produksi Grafika'],
  },
  BROADCAST_PD_PROJECT,
  BROADCAST_TALKSHOW_PROJECT,
];

const SHARED_EDUCATION = [
  {
    id: 'edu-polines',
    institution: 'Politeknik Negeri Semarang',
    degree: 'D4 - Teknik Telekomunikasi',
    period: 'Agu 2023 - Sekarang',
    location: 'Semarang, Jawa Tengah',
    score: 'IPK 3.60 / 4.00',
    focus:
      'Mahasiswa semester 6 yang mempelajari jaringan komputer, komunikasi data, sistem jaringan fiber optik, Internet of Things, antena dan saluran transmisi, pemrograman web dan database, serta broadcasting.',
    courses: [
      'Jaringan Komputer',
      'Sistem Jaringan Fiber Optik',
      'Internet of Things',
      'Antena & Saluran Transmisi',
      'Pemrograman Web & Database',
      'Broadcasting',
    ],
  },
  {
    id: 'edu-smk11',
    institution: 'SMK N 11 Semarang',
    degree: 'Desain Grafika',
    period: 'Juli 2020 - Mei 2023',
    location: 'Semarang, Jawa Tengah',
    score: 'Lulusan Desain Grafika',
    focus:
      'Membangun dasar kuat di bidang desain grafis, tata letak media cetak maupun digital, serta pra-produksi grafika.',
    courses: [
      'Desain Grafis & Tipografi',
      'Layout & Tata Letak Media',
      'Pra-Produksi Grafika',
    ],
  },
];

const SHARED_CERTIFICATES = [
  {
    id: 'cert-ccna-ensa',
    title: 'Sertifikasi CCNA: Enterprise Networking, Security, and Automation',
    issuer: 'Cisco Networking Academy (Politeknik Negeri Semarang)',
    year: '2026',
    date: '24 Februari 2026',
    instructor: 'Catur Budi Waluyo',
    credentialId: 'Cisco Netacad - 24 Feb 2026',
    category: 'Networking',
    image: './assets/certificates/ccna-ensa-2026.png',
    imageAlt: 'Sertifikat Cisco Networking Academy CCNA Enterprise Networking, Security, and Automation atas nama Nadhif Wira Rasendria (24 Feb 2026)',
    pdf: './assets/certificates/ccna-ensa-2026.pdf',
    summary:
      'Mencakup arsitektur jaringan enterprise, routing dinamis OSPF, keamanan jaringan dan ACL, NAT, konsep WAN, VPN, QoS, virtualisasi, serta dasar otomasi jaringan.',
    skills: ['OSPF Routing', 'Network Security & ACL', 'NAT & WAN', 'Network Automation'],
  },
  {
    id: 'cert-ccna-srwe',
    title: 'Sertifikasi CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy (Politeknik Negeri Semarang)',
    year: '2025',
    date: '26 Juni 2025',
    instructor: 'Ari Sriyanto Nugroho',
    credentialId: 'Cisco Netacad - 26 Jun 2025',
    category: 'Networking',
    image: './assets/certificates/ccna-srwe-2025.png',
    imageAlt: 'Sertifikat Cisco Networking Academy CCNA Switching, Routing, and Wireless Essentials atas nama Nadhif Wira Rasendria (26 Jun 2025)',
    pdf: './assets/certificates/ccna-srwe-2025.pdf',
    summary:
      'Mencakup konfigurasi switching lanjutan, VLAN, STP, EtherChannel, routing statis dan dinamis antar-VLAN, keamanan jaringan lokal, serta konsep dasar WLAN.',
    skills: ['Switching & VLAN', 'Routing Essentials', 'Wireless LAN', 'Cisco IOS'],
  },
  {
    id: 'cert-ccna-itn',
    title: 'Sertifikasi CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy (Politeknik Negeri Semarang)',
    year: '2024',
    date: '19 Desember 2024',
    instructor: 'Catur Budi Waluyo',
    credentialId: 'Cisco Netacad - 19 Dec 2024',
    category: 'Networking',
    image: './assets/certificates/ccna-itn-2024.png',
    imageAlt: 'Sertifikat Cisco Networking Academy CCNA Introduction to Networks atas nama Nadhif Wira Rasendria (19 Dec 2024)',
    pdf: './assets/certificates/ccna-itn-2024.pdf',
    summary:
      'Memahami arsitektur jaringan komputer, model OSI dan TCP/IP, pengalamatan IPv4/IPv6, subnetting, serta konfigurasi dasar router dan switch Cisco.',
    skills: ['TCP/IP & OSI Model', 'IPv4/IPv6 Subnetting', 'Ethernet Switching', 'Cisco CLI'],
  },
];

const CREATIVE_SOFT_SKILLS = [
  {
    id: 'cre-soft-creativity',
    title: 'Creativity & Visual Storytelling',
    shortDesc: 'Pengolahan ide konten visual, tata letak editorial, konsep pemotretan, dan pengarahan layar.',
    detailDesc:
      'Mengubah pesan redaksi, momen kelulusan, maupun konsep program acara menjadi karya visual yang rapi melalui desain feeds media sosial, layout majalah, sesi fotografi, hingga komposisi kamera siaran.',
    tools: [
      { name: 'Creativity', level: 'Teruji' },
      { name: 'Pengolahan Ide Konten', level: 'Teruji' },
      { name: 'Arahan Pose & Estetika Visual', level: 'Teruji' },
      { name: 'Live Visual Direction', level: 'Teruji' },
    ],
    deliverable: {
      label: 'Rekam Jejak',
      title: 'Majalah Tahunan & Talkshow Edukatif',
      desc: 'Menghasilkan publikasi cetak/digital sekaligus mengarahkan siaran talkshow sebagai Floor Director & Live Switcher.',
      metric: 'LPM & Polines TV',
    },
  },
  {
    id: 'cre-soft-team',
    title: 'Teamwork, Communication & Organization',
    shortDesc: 'Koordinasi lintas divisi artistik, tim redaksi, kru kamera, dan komunikasi klien foto.',
    detailDesc:
      'Terbiasa memimpin serta berkolaborasi bersama rekan organisasi pers mahasiswa (LPM Dimensi), tim kreatif Polines TV, kru produksi acara, maupun subjek pemotretan dengan komunikasi jelas dalam bahasa Indonesia dan Inggris.',
    tools: [
      { name: 'Teamwork', level: 'Teruji' },
      { name: 'Communication', level: 'Teruji' },
      { name: 'Organization', level: 'Teruji' },
      { name: 'Bahasa Indonesia & English', level: 'Aktif' },
    ],
    deliverable: {
      label: 'Pengalaman Organisasi',
      title: 'Koordinasi Divisi Artistik LPM Dimensi',
      desc: 'Memimpin rekan divisi dalam menyelesaikan layouting majalah tahunan dan sistem template feeds Instagram tepat waktu.',
      metric: '2 Organisasi',
    },
  },
  {
    id: 'cre-soft-execution',
    title: 'Responsibility & Ketepatan Eksekusi Produksi',
    shortDesc: 'Disiplin menjaga tenggat rilis konten, kurasi hasil foto, dan kelancaran siaran langsung.',
    detailDesc:
      'Bertanggung jawab penuh atas kesiapan materi publikasi dari tahap perencanaan hingga rilis akhir, serta menjaga sinkronisasi aba-aba kru dan transisi kamera selama acara berlangsung tanpa kendala.',
    tools: [
      { name: 'Responsibility', level: 'Teruji' },
      { name: 'Ketepatan Eksekusi Live', level: 'Teruji' },
      { name: 'Manajemen Jadwal Rilis', level: 'Teruji' },
      { name: 'Detail & Konsistensi Visual', level: 'Teruji' },
    ],
    deliverable: {
      label: 'Rekam Jejak',
      title: 'Program Director Wisuda Pusat Polines',
      desc: 'Menjaga keselarasan tim produksi selama siaran resmi wisuda pusat ke-53 dan ke-54 berlangsung.',
      metric: '2x Wisuda Pusat',
    },
  },
];

const NETWORK_SOFT_SKILLS = [
  {
    id: 'net-soft-problem',
    title: 'Analytical Thinking & Troubleshooting Jaringan',
    shortDesc: 'Identifikasi akar gangguan link, evaluasi parameter optik/RF, dan validasi perangkat IoT.',
    detailDesc:
      'Terbiasa menganalisis permasalahan teknis secara sistematis mulai dari pengecekan alarm NMS, penelusuran redaman jalur fiber optik, kalibrasi sensor IoT, hingga verifikasi konektivitas routing dan switching.',
    tools: [
      { name: 'Problem Solving Teknis', level: 'Teruji' },
      { name: 'Troubleshooting Jaringan', level: 'Teruji' },
      { name: 'Analisis Log & Alarm NMS', level: 'Magang' },
      { name: 'Validasi Sistem IoT & RF', level: 'Praktik' },
    ],
    deliverable: {
      label: 'Penerapan Operasional',
      title: 'Penanganan Insiden Level 1 NOC',
      desc: 'Menangani tiket gangguan awal, memverifikasi status link transmisi, dan memantau pemulihan koneksi pelanggan.',
      metric: 'BKU & BAKTI',
    },
  },
  {
    id: 'net-soft-team',
    title: 'Teamwork & Komunikasi Teknis',
    shortDesc: 'Koordinasi eskalasi insiden bersama tim lapangan NOC, praktikum lab, dan pelaporan terstruktur.',
    detailDesc:
      'Mampu menyampaikan informasi gangguan secara ringkas dan akurat saat berkoordinasi dengan engineer lapangan, tim shift NOC, maupun rekan praktikum telekomunikasi dalam bahasa Indonesia dan Inggris.',
    tools: [
      { name: 'Teamwork Lintas Tim Teknis', level: 'Teruji' },
      { name: 'Technical Communication', level: 'Teruji' },
      { name: 'Eskalasi & Koordinasi Insiden', level: 'Magang' },
      { name: 'Bahasa Indonesia & English', level: 'Aktif' },
    ],
    deliverable: {
      label: 'Pengalaman Magang',
      title: 'Koordinasi Ruang Kendali NOC',
      desc: 'Menjaga alur komunikasi antara monitoring pusat, tim lapangan, dan laporan operasional harian maupun mingguan.',
      metric: '10 Bulan NOC',
    },
  },
  {
    id: 'net-soft-discipline',
    title: 'Responsibility & Ketelitian Standar SLA',
    shortDesc: 'Disiplin dokumentasi konfigurasi, pemantauan performa layanan, dan kepatuhan prosedur teknis.',
    detailDesc:
      'Menjalankan tanggung jawab operasional dengan teliti mulai dari pencatatan histori downtime, verifikasi perhitungan link budget dan subnetting, hingga memastikan rancangan sistem berjalan stabil sesuai standar.',
    tools: [
      { name: 'Responsibility', level: 'Teruji' },
      { name: 'Ketelitian Konfigurasi & Data', level: 'Teruji' },
      { name: 'Monitoring Performa SLA', level: 'Magang' },
      { name: 'Dokumentasi Histori Insiden', level: 'Teruji' },
    ],
    deliverable: {
      label: 'Rekam Jejak Teknis',
      title: 'Monitoring SLA & Laporan Operasional',
      desc: 'Menyusun rekapitulasi performa jaringan, log alarm perangkat, serta dokumentasi teknis proyek secara konsisten.',
      metric: '2 Instansi NOC',
    },
  },
];

export const CV_DATA = {
  meta: {
    pageTitle: 'Nadhif Wira Rasendria | Dual-Side Portfolio (Creative & Network)',
    description:
      'Portofolio interaktif dua sisi Nadhif Wira Rasendria dengan efek flip 3D yang memisahkan sisi Creative (desain grafis & broadcasting) dan Network (jaringan & teknik telekomunikasi).',
  },

  profile: {
    initials: 'NW',
    brandLabel: 'Nadhif Wira Rasendria',
    name: 'Nadhif Wira Rasendria',
    photo: './assets/images/portrait.png',
    photoAlt: 'Foto profil Nadhif Wira Rasendria',
  },

  contact: {
    email: 'wira26134@gmail.com',
    location: 'Semarang, Jawa Tengah',
    contactForm: {
      topics: [
        'Rekrutmen / Hire',
        'Tawaran Magang',
        'Kolaborasi Proyek',
        'Proyek Freelance',
      ],
      defaultTopics: {
        design: 'Kolaborasi Proyek',
        telecom: 'Rekrutmen / Hire',
      },
    },
    socials: [
      {
        name: 'GitHub',
        handle: 'github.com/rasendria36',
        url: 'https://github.com/rasendria36',
        label: 'Repositori proyek',
      },
      {
        name: 'LinkedIn',
        handle: 'linkedin.com/in/nadhifwirarasendria',
        url: 'https://linkedin.com/in/nadhifwirarasendria',
        label: 'Profil profesional',
      },
      {
        name: 'Instagram',
        handle: '@rasendria.wr',
        url: 'https://instagram.com/rasendria.wr',
        label: 'Media & karya kreatif',
      },
    ],
  },

  sides: {
    design: {
      key: 'design',
      urlParam: 'creative',
      oppositeKey: 'telecom',
      label: 'Creative',
      oppositeLabel: 'Network',
      fullLabel: 'Creative & Visual Media',
      oppositeFullLabel: 'Network & Telecommunications',
      photo: './assets/images/portrait-creative.png',
      photoAlt: 'Foto profil Creative Nadhif Wira Rasendria',
      portraitBg: './assets/images/portrait-bg.jpg',
      hero: {
        wordLeft: 'PORTO',
        wordRight: 'Folio',
        greeting: 'Sisi Portofolio Creative',
        roles: [
          'Graphic Designer',
          'Semi-Photographer',
        ],
        summary: '',
      },
      about: {
        heading: 'Profil Creative',
        lead: 'Seorang desainer pemula yang sedang membangun pengalaman melalui berbagai proyek kreatif, mulai dari editing foto, pembuatan poster, hingga desain buku katalog.',
        paragraphs: [
          'Dengan desain sebagai fokus utama, kini juga mulai terjun ke dunia fotografi untuk memperluas eksplorasi visual. Terus mengeksplorasi ide dan mengembangkan kemampuan untuk menghasilkan desain dan karya yang lebih menarik serta komunikatif.',
        ],
        socials: [
          {
            name: 'Instagram',
            handle: '@rasendria.wr',
            url: 'https://instagram.com/rasendria.wr',
          },
          {
            name: 'TikTok',
            handle: 'Segera hadir',
            url: '',
          },
        ],
      },
      educationMeta: {
        heading: 'Pendidikan',
        subtitle:
          'Landasan Desain Grafika dan studi Teknik Telekomunikasi yang mendukung karya visual serta siaran.',
      },
      stats: [
        { value: 9, suffix: '+', label: 'Karya Creative & Desain' },
        { value: 4, suffix: '', label: 'Proyek & Kolaborasi Tim' },
        { value: 3, suffix: '', label: 'Event & Produksi Live' },
        { value: 4, suffix: '+', label: 'Tahun Pengalaman Desain' },
      ],
      projectsMeta: {
        heading: 'Proyek Creative & Media',
        subtitle:
          'Kumpulan karya photography, desain tata letak media cetak/digital, dan pengarahan siaran live.',
        tabs: ['Photography', 'Desain', 'Broadcasting'],
        defaultTab: 'Photography',
      },
      projects: DESIGN_PROJECTS,
      skillsMeta: {
        heading: 'Keahlian Creative',
        subtitle:
          'Kompetensi desain grafis & tata letak, fotografi potret & grup, pengolahan ide konten, hingga pengarahan siaran live.',
      },
      skills: {
        technical: [
          {
            id: 'des-skill-layout',
            title: 'Desain Grafis, Layout Editorial & Media Sosial',
            shortDesc: 'Tata letak majalah tahunan, hierarki tipografi, dan template feeds Instagram.',
            detailDesc:
              'Menguasai penyusunan grid editorial media cetak dan digital, perancangan sistem template konten media sosial yang konsisten, serta alur pra-produksi grafika bersama tim redaksi.',
            tools: [
              { name: 'Layout Majalah Tahunan', level: 'Lead' },
              { name: 'Template Feeds Instagram', level: 'Lead' },
              { name: 'Desain Grafis & Tipografi', level: 'Inti' },
              { name: 'Pra-Produksi Grafika', level: 'Praktik' },
              { name: 'Identitas Visual Publikasi', level: 'Kreatif' },
            ],
            deliverable: {
              label: 'Penerapan Nyata',
              title: 'Redaktur Artistik & Staff Layout LPM Dimensi',
              desc: 'Mengoordinasi divisi artistik sekaligus merancang template feeds serta tata letak majalah tahunan.',
              metric: '2 Tahun Divisi',
            },
          },
          {
            id: 'des-skill-photo',
            title: 'Photography & Pengolahan Visual',
            shortDesc: 'Dokumentasi foto wisuda, foto grup, arahan pose, natural light, dan color grading.',
            detailDesc:
              'Menangani pemotretan potret wisuda dan sesi foto grup secara terarah mulai dari penentuan komposisi, pemanfaatan cahaya alami, blocking posisi subjek, hingga penyelarasan warna akhir.',
            tools: [
              { name: 'Graduation & Portrait Photography', level: 'Proyek' },
              { name: 'Group Photography & Blocking', level: 'Proyek' },
              { name: 'Natural Light & Framing', level: 'Praktik' },
              { name: 'Color Grading & Retouching', level: 'Praktik' },
              { name: 'Pengolahan Materi Sosial Media', level: 'Kreatif' },
            ],
            deliverable: {
              label: 'Penerapan Nyata',
              title: 'Sesi Foto Wisuda & Foto Grup',
              desc: 'Menghasilkan seri dokumentasi Foto Wisuda Nisrina, Foto Wisuda Erika, serta Foto Grup Adel dengan konsistensi tone warna.',
              metric: '3 Seri Foto',
            },
          },
          {
            id: 'des-skill-broadcast',
            title: 'Produksi Siaran & Visual Direction',
            shortDesc: 'Program Director wisuda pusat, Floor Director studio, dan Live Switcher multi-kamera.',
            detailDesc:
              'Berpengalaman mengoordinasikan penempatan sudut kamera, transisi visual PGM/PRV multi-kamera, pengolahan konsep siaran Polines TV, dan menjaga ritme acara langsung pada skala produksi kampus.',
            tools: [
              { name: 'Program Director', level: 'Wisuda' },
              { name: 'Floor Director', level: 'Studio' },
              { name: 'Live Switcher Multi-Kamera', level: 'Praktik' },
              { name: 'Ide Konten Siaran Polines TV', level: 'Kreatif' },
              { name: 'Grafis & Lower-Third Siaran', level: 'Publikasi' },
            ],
            deliverable: {
              label: 'Penerapan Nyata',
              title: 'Wisuda Pusat Polines Ke-53 & Ke-54',
              desc: 'Memimpin koordinasi alur kamera dan transisi visual live siaran wisuda dua periode berturut-turut bersama Polines TV.',
              metric: '2 Periode',
            },
          },
        ],
        soft: CREATIVE_SOFT_SKILLS,
      },
      credentialsMeta: {
        navLabel: 'Pengalaman',
        heading: 'Pengalaman Media & Organisasi',
        subtitle:
          'Rekam jejak organisasi pers mahasiswa, tim kreatif broadcasting, dan pengarahan acara langsung.',
      },
      experience: SHARED_EXPERIENCE,
      internships: [],
      education: [SHARED_EDUCATION[1], SHARED_EDUCATION[0]],
      certificates: [],
      closing: {
        heading: 'Mari Terhubung',
        displayLines: ['Kolaborasi', 'Visual &', 'Media.'],
        leadLine: 'Siap berkontribusi di bidang tata letak editorial, konten kreatif, dan produksi siaran.',
        subheading:
          'Silakan gunakan formulir email langsung atau tautan profesional di samping untuk membahas proyek desain, media kreatif, maupun kolaborasi.',
        meta: 'Semarang, Jawa Tengah | Creative & Broadcasting',
      },
    },

    telecom: {
      key: 'telecom',
      urlParam: 'network',
      oppositeKey: 'design',
      label: 'Network',
      oppositeLabel: 'Creative',
      fullLabel: 'Network & Telecommunications',
      oppositeFullLabel: 'Creative & Visual Media',
      photo: './assets/images/portrait.png',
      photoAlt: 'Foto profil Network Nadhif Wira Rasendria',
      portraitBg: './assets/images/portrait-bg-network.jpg',
      hero: {
        wordLeft: 'PORTO',
        wordRight: 'Folio',
        greeting: 'Sisi Portofolio Network',
        roles: [
          'D4 Teknik Telekomunikasi Polines',
          'Fiber Optic FTTH & Routing CCNA',
          'RF Antenna, IoT & Web Database',
        ],
        summary:
          'Berfokus pada arsitektur topologi jaringan komputer, jalur distribusi fiber optik OLT hingga ONT, sistem monitoring IoT, perancangan antena microstrip, dan kendali web database.',
      },
      about: {
        heading: 'Profil Network',
        lead: 'Mendalami rekayasa jaringan komputer, transmisi fiber optik FTTH, sistem RF, serta integrasi IoT dan web.',
        paragraphs: [
          'Sebagai mahasiswa semester 6 Program Studi D4 Teknik Telekomunikasi di Politeknik Negeri Semarang dengan IPK 3.60 / 4.00, fokus utama saya adalah memahami infrastruktur jaringan dari lapisan fisik hingga aplikasi.',
          'Pembelajaran praktikum saya lengkapi dengan perancangan jalur FTTH, simulasi routing/switching bersertifikasi CCNA Cisco Netacad, desain antena microstrip, serta sistem kendali berbasis IoT dan database.',
        ],
        highlights: [
          { label: 'Program Studi', value: 'D4 Teknik Telekomunikasi - Polines' },
          { label: 'Akademik', value: 'Semester 6 | IPK 3.60 / 4.00' },
          { label: 'Sertifikasi', value: '3x CCNA Cisco Netacad (ITN, SRWE & ENSA)' },
        ],
      },
      educationMeta: {
        heading: 'Pendidikan',
        subtitle: 'Latar akademik D4 Teknik Telekomunikasi Politeknik Negeri Semarang dan dasar Desain Grafika.',
      },
      stats: [
        { value: '3.60', suffix: '', label: 'IPK (Skala 4.00)' },
        { value: 5, suffix: '', label: 'Proyek Teknis & IoT' },
        { value: 3, suffix: '', label: 'Sertifikasi CCNA Netacad' },
        { value: 6, suffix: '', label: 'Mata Kuliah Inti Terapan' },
      ],
      projectsMeta: {
        heading: 'Proyek Network & IoT',
        subtitle:
          'Daftar proyek topologi jaringan, jalur fiber optik FTTH, sistem fogponic IoT, antena microstrip, dan web database.',
      },
      projects: TELECOM_PROJECTS,
      skillsMeta: {
        heading: 'Keahlian Network, IoT & Sistem',
        subtitle:
          'Kompetensi perancangan jaringan, fiber optik FTTH, operasional NOC, wireless RF, IoT, hingga web database.',
      },
      skills: {
        technical: [
          {
            id: 'tel-skill-network-fiber',
            title: 'Perancangan Jaringan, Fiber Optic & NOC',
            shortDesc: 'Topologi jaringan, konfigurasi router/switch CCNA, FTTH splicing/testing, dan monitoring NOC.',
            detailDesc:
              'Menguasai perancangan topologi jaringan komputer, konfigurasi router dan switch bersertifikasi CCNA, instalasi serta pengujian link Fiber Optic & FTTH (splicing, konektorisasi, link budget), hingga pemantauan layanan dan Level 1 troubleshooting di NOC.',
            tools: [
              { name: 'Perancangan Topologi Jaringan', level: 'Proyek' },
              { name: 'Fiber Optic & FTTH (OLT - ONT)', level: 'Inti' },
              { name: 'Splicing, Konektorisasi & Testing', level: 'Praktik' },
              { name: 'Konfigurasi Router & Switch', level: 'CCNA' },
              { name: 'Monitoring NMS & NOC Level 1', level: 'Magang' },
              { name: 'Cisco Packet Tracer', level: 'Lab' },
            ],
            deliverable: {
              label: 'Penerapan Proyek & Magang',
              title: 'Topologi Jaringan, Jalur FTTH & Operasional NOC',
              desc: 'Merancang arsitektur jaringan komputer dan jalur fiber optik sekaligus memantau ketersediaan link jaringan saat magang NOC.',
              metric: 'CCNA & 2x NOC',
            },
          },
          {
            id: 'tel-skill-rf-iot',
            title: 'Wireless RF, Antena & Internet of Things',
            shortDesc: 'Komunikasi nirkabel RF, perancangan antena microstrip, dan sistem monitoring/controlling IoT.',
            detailDesc:
              'Menerapkan prinsip Wireless Communication & Radio Frequency, perhitungan dimensi serta return loss antena microstrip untuk saluran transmisi, sekaligus membangun node sensor dan aktuator berbasis IoT secara otomatis.',
            tools: [
              { name: 'Internet of Things (IoT)', level: 'Proyek' },
              { name: 'Integrasi Sensor & Aktuator', level: 'Praktik' },
              { name: 'Wireless Communication & RF', level: 'Inti' },
              { name: 'Perancangan Antena Microstrip', level: 'Proyek' },
              { name: 'Komunikasi Data & Transmisi', level: 'Dasar' },
            ],
            deliverable: {
              label: 'Penerapan Proyek CV',
              title: 'Sistem IoT Fogponic Selada & Antena Microstrip',
              desc: 'Mengembangkan sistem IoT pemantau dan pengendali tanaman selada fogponic serta perancangan antena microstrip.',
              metric: '2 Proyek RF & IoT',
            },
          },
          {
            id: 'tel-skill-web-data',
            title: 'Pemrograman Web, Database & Sistem Kendali',
            shortDesc: 'Antarmuka web terkoneksi database untuk kendali perangkat, pencatatan log, dan pelaporan teknis.',
            detailDesc:
              'Membangun aplikasi web terintegrasi basis data untuk memantau metrik lapangan, mengendalikan status perangkat secara terpusat, serta menyusun rekap data performa dan dokumentasi operasional berbasis spreadsheet.',
            tools: [
              { name: 'Pemrograman Web & Database', level: 'Proyek' },
              { name: 'Web Controlling Interface', level: 'Proyek' },
              { name: 'Logging & Query Terstruktur', level: 'Praktik' },
              { name: 'Rekap Data & Laporan Teknis (Excel)', level: 'Mahir' },
            ],
            deliverable: {
              label: 'Penerapan Proyek CV',
              title: 'Web Controlling Penggunaan Debit Air',
              desc: 'Merancang aplikasi web untuk mengendalikan serta mencatat pemakaian debit air yang tersimpan terstruktur di database.',
              metric: 'Web & Database',
            },
          },
        ],
        soft: NETWORK_SOFT_SKILLS,
      },
      internshipMeta: {
        navLabel: 'Magang',
        heading: 'Pengalaman Magang',
        subtitle:
          'Pengalaman praktik operasional jaringan dan pemantauan layanan pada peran Network Operations Center (NOC).',
      },
      credentialsMeta: {
        navLabel: 'Sertifikasi',
        heading: 'Sertifikasi & Pelatihan',
        subtitle: 'Sertifikasi kompetensi jaringan resmi Cisco Networking Academy (Cisco Netacad).',
      },
      experience: [],
      internships: NETWORK_INTERNSHIPS,
      education: SHARED_EDUCATION,
      certificates: SHARED_CERTIFICATES,
      closing: {
        heading: 'Mari Terhubung',
        displayLines: ['Bangun', 'Jaringan &', 'Sistem.'],
        leadLine: 'Terbuka untuk peluang magang dan kolaborasi proyek jaringan, fiber optik, IoT, maupun web.',
        subheading:
          'Silakan gunakan formulir email langsung atau tautan profesional di samping untuk membahas peluang magang NOC, proyek jaringan, maupun kolaborasi teknis.',
        meta: 'Semarang, Jawa Tengah | Network & Teknik Telekomunikasi',
      },
    },
  },

  printCv: {
    profileSummary:
      'Saya Nadhif Wira Rasendria, mahasiswa Program Studi D4 Teknik Telekomunikasi semester 6 di Politeknik Negeri Semarang yang mempelajari dasar-dasar telekomunikasi seperti jaringan komputer, komunikasi data, Internet of Things, pemrograman web dan database, serta broadcasting. Saya berkomitmen mengembangkan kemampuan teknis dan soft skill secara seimbang agar dapat memberikan kontribusi nyata di bidang telekomunikasi, infrastruktur jaringan, dan media digital.',
    education: SHARED_EDUCATION,
    experience: SHARED_EXPERIENCE,
    projects: [...TELECOM_PROJECTS, BROADCAST_TALKSHOW_PROJECT],
    hardskills: [
      'Fiber Optic & FTTH (Splicing, Konektorisasi, Testing)',
      'Wireless Communication & Radio Frequency',
      'Konfigurasi Jaringan (Router & Switch)',
      'Desain Grafis & Tata Letak Media',
      'Microsoft Office (Word, Excel)',
    ],
    softskills: [
      'Teamwork',
      'Communication',
      'Creativity',
      'Responsibility',
      'Problem Solving',
      'Organization',
    ],
    bahasa: 'Indonesia & English',
    certificates: SHARED_CERTIFICATES,
  },
};
