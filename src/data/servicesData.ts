export type ServiceId = 'sistem' | 'cctv' | 'server' | 'pengadaan';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  categoryLabel: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  specs: {
    label: string;
    value: string;
  }[];
  timelineEstimate: string;
  idealFor: string;
}

export interface PortfolioItem {
  id: string;
  serviceId: ServiceId;
  category: string;
  title: string;
  client: string;
  image: string;
  imageAlt: string;
  customerNeed: string;
  solutionGiven: string;
  implementationResult: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  brand: 'LB PARTNERS',
  tagline: 'Technology Solutions Partner',
  heroHeadline: 'Teknologi yang memahami kebutuhan bisnis.',
  legalEntity: 'LB PARTNERS',
  closingTagline: 'Solusi teknologi untuk bisnis yang terus berkembang.',
  whatsappDisplay: '',
  whatsappHref: '',
  email: '',
  website: '',
  websiteHref: '',
  instagram: '',
  instagramHref: '',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_infrastructure_ops_1796803507514.jpg',
  alt: 'Infrastruktur server dan pusat operasi teknologi informasi LB PARTNERS',
};

export const ABOUT_PRINCIPLES = [
  'Memahami kebutuhan pelanggan.',
  'Memberikan solusi yang tepat.',
  'Mengutamakan kualitas pekerjaan.',
  'Membangun hubungan jangka panjang.',
];

export const VISION_TEXT =
  'Menjadi mitra solusi teknologi terpercaya yang membantu bisnis dan organisasi berkembang melalui layanan teknologi informasi yang inovatif, berkualitas, dan berkelanjutan.';

export const MISSION_LIST = [
  'Menyediakan layanan teknologi sesuai kebutuhan pelanggan.',
  'Menghadirkan solusi IT yang efektif, aman, dan mudah digunakan.',
  'Mengutamakan kualitas, profesionalisme, dan tanggung jawab.',
  'Memberikan pelayanan dan pendampingan berkelanjutan.',
  'Mengembangkan kemampuan teknologi untuk menjawab kebutuhan masa depan.',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'sistem',
    index: '01.',
    title: 'IT System Development',
    categoryLabel: 'Website & Sistem Digital',
    summary:
      'Membangun sistem digital yang membantu operasional bisnis menjadi lebih terstruktur dan efisien.',
    description:
      'Setiap website dan sistem informasi dirancang mengikuti alur kerja nyata jasa agar tim operasional dapat bekerja lebih cepat, rapi, dan terdokumentasi.',
    image: '/src/assets/images/service_system_dev_1796803507969.jpg',
    imageAlt: 'Pengembangan website jasa dan sistem informasi internal di workstation teknis',
    deliverables: [
      'Pembuatan website jasa.',
      'Company profile website.',
      'Landing page.',
      'Sistem informasi internal.',
      'Pengembangan sistem digital.',
    ],
    specs: [
      {label: 'Cakupan Sistem', value: 'Website Jasa, Company Profile, & Sistem Internal'},
      {label: 'Arsitektur', value: 'Responsif, modular, dan mudah digunakan tim'},
      {label: 'Keamanan Akses', value: 'Hak akses bertingkat & enkripsi HTTPS'},
      {label: 'Dokumentasi', value: 'Panduan penggunaan & dukungan pasca-rilis'},
    ],
    timelineEstimate: 'Sesuai Ruang Lingkup',
    idealFor: 'Bisnis, organisasi, dan instansi yang membutuhkan sistem digital terstruktur dan efisien.',
  },
  {
    id: 'cctv',
    index: '02.',
    title: 'CCTV & Security System',
    categoryLabel: 'Pemantauan & Keamanan',
    summary:
      'Menghadirkan sistem keamanan yang membantu pelanggan melakukan pemantauan lingkungan secara mudah dan terintegrasi.',
    description:
      'Pemasangan dan penataan kamera keamanan untuk area kantor, gudang, maupun fasilitas operasional, lengkap dengan akses pantau melalui ponsel maupun komputer.',
    image: '/src/assets/images/service_cctv_security_1796803507862.jpg',
    imageAlt: 'Instalasi kamera keamanan CCTV dome dan bullet terpasang rapi pada bangunan',
    deliverables: [
      'Instalasi CCTV.',
      'Konfigurasi kamera keamanan.',
      'Monitoring melalui HP dan komputer.',
      'Pengaturan penyimpanan rekaman.',
      'Pemeliharaan sistem CCTV.',
    ],
    specs: [
      {label: 'Akses Pemantauan', value: 'Monitoring langsung via HP dan komputer'},
      {label: 'Penyimpanan', value: 'Konfigurasi NVR/DVR dan retensi rekaman teratur'},
      {label: 'Penataan Kabel', value: 'Jalur kabel terlindungi dan rapi'},
      {label: 'Pemeliharaan', value: 'Layanan pengecekan berkala sesuai kesepakatan'},
    ],
    timelineEstimate: '2–7 Hari Kerja',
    idealFor: 'Perkantoran, gudang, sekolah, dan area usaha yang membutuhkan pengawasan terintegrasi.',
  },
  {
    id: 'server',
    index: '03.',
    title: 'Server & Network Infrastructure',
    categoryLabel: 'Server Lokal, Cloud & Jaringan',
    summary:
      'Membangun infrastruktur teknologi yang mendukung konektivitas, pengelolaan data, dan kelancaran operasional jasa.',
    description:
      'Penataan server lokal maupun cloud, konfigurasi router dan jaringan kantor, serta penerapan sistem backup dan keamanan agar data bisnis tetap terlindungi.',
    image: '/src/assets/images/service_server_rack_1796803507983.jpg',
    imageAlt: 'Rak server dan patch panel jaringan komputer yang tertata rapi dan berlabel',
    deliverables: [
      'Instalasi server lokal dan cloud.',
      'Konfigurasi jaringan komputer.',
      'Pengaturan router dan perangkat jaringan.',
      'Sistem backup data.',
      'Konfigurasi keamanan jaringan.',
    ],
    specs: [
      {label: 'Lingkungan Server', value: 'On-Premise (Lokal) dan Cloud Server'},
      {label: 'Jaringan Kantor', value: 'Pengaturan router, switch, dan pembagian akses'},
      {label: 'Cadangan Data', value: 'Sistem backup data terjadwal'},
      {label: 'Proteksi Jaringan', value: 'Konfigurasi firewall dan keamanan akses'},
    ],
    timelineEstimate: '1–3 Minggu',
    idealFor: 'Jasa dengan kebutuhan konektivitas stabil, server aplikasi, dan proteksi data.',
  },
  {
    id: 'pengadaan',
    index: '04.',
    title: 'IT Equipment & Procurement',
    categoryLabel: 'Pengadaan & Konfigurasi Perangkat',
    summary:
      'Menyediakan kebutuhan perangkat teknologi yang tepat guna, sesuai kebutuhan operasional dan anggaran pelanggan.',
    description:
      'Konsultasi dan penyediaan komputer, laptop, printer, hingga perangkat jaringan kantor yang telah diinstalasi dan dikonfigurasi agar langsung siap pakai.',
    image: '/src/assets/images/service_hardware_procurement_1796803508661.jpg',
    imageAlt: 'Perangkat keras IT meliputi laptop bisnis, switch jaringan, dan access point siap konfigurasi',
    deliverables: [
      'Pengadaan komputer dan laptop.',
      'Pengadaan printer dan perangkat kantor.',
      'Pengadaan router dan perangkat jaringan.',
      'Instalasi dan konfigurasi perangkat.',
      'Konsultasi kebutuhan perangkat IT.',
    ],
    specs: [
      {label: 'Perangkat Kerja', value: 'Komputer desktop, laptop, printer, & perangkat kantor'},
      {label: 'Perangkat Jaringan', value: 'Router, switch, access point, & aksesoris'},
      {label: 'Kesiapan Pakai', value: 'Sudah diinstalasi dan dikonfigurasi sebelum serah terima'},
      {label: 'Efisiensi Biaya', value: 'Spesifikasi disesuaikan kebutuhan dan anggaran'},
    ],
    timelineEstimate: '3–10 Hari Kerja',
    idealFor: 'Jasa, UMKM, dan instansi yang menyiapkan perangkat kerja baru maupun peremajaan IT.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01.',
    title: 'Konsultasi',
    description: 'Memahami kebutuhan, kendala, dan tujuan pelanggan.',
  },
  {
    index: '02.',
    title: 'Analisis & Perencanaan',
    description: 'Menentukan solusi, spesifikasi, anggaran, dan jadwal pekerjaan.',
  },
  {
    index: '03.',
    title: 'Implementasi',
    description: 'Melaksanakan pekerjaan sesuai kesepakatan dan standar kualitas.',
  },
  {
    index: '04.',
    title: 'Pengujian & Serah Terima',
    description:
      'Memastikan pekerjaan berjalan dengan baik serta memberikan dokumentasi dan panduan penggunaan.',
  },
  {
    index: '05.',
    title: 'Support & Maintenance',
    description: 'Memberikan dukungan setelah pekerjaan selesai sesuai ruang lingkup layanan.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-cctv',
    serviceId: 'cctv',
    category: 'CCTV & Security System',
    title: 'Instalasi CCTV & Pemantauan Multi-Area',
    client: 'Area Operasional & Pergudangan',
    image: '/src/assets/images/service_cctv_security_1796803507862.jpg',
    imageAlt: 'Dokumentasi pemasangan kamera CCTV pada fasad gedung operasional',
    customerNeed:
      'Pemantauan area masuk, gudang, dan ruang kerja yang dapat diakses pengelola dari ponsel dan komputer secara stabil.',
    solutionGiven:
      'Pemasangan titik kamera IP indoor dan outdoor dengan jalur kabel rapi, konfigurasi NVR, serta pengaturan retensi rekaman.',
    implementationResult:
      'Seluruh area terpantau terintegrasi melalui aplikasi HP dan komputer dengan rekaman tersimpan aman.',
  },
  {
    id: 'pf-web',
    serviceId: 'sistem',
    category: 'IT System Development',
    title: 'Pembuatan Website & Sistem Informasi Internal',
    client: 'Jasa & Distribusi',
    image: '/src/assets/images/service_system_dev_1796803507969.jpg',
    imageAlt: 'Tampilan sistem informasi digital dan website jasa di layar kerja',
    customerNeed:
      'Company profile profesional sekaligus sistem pencatatan operasional internal yang menggantikan proses manual.',
    solutionGiven:
      'Pengembangan website jasa responsif dan sistem informasi internal berbasis web dengan pembagian hak akses tim.',
    implementationResult:
      'Alur kerja administrasi lebih terstruktur, mudah digunakan tim, dan mendukung presentasi bisnis ke klien.',
  },
  {
    id: 'pf-server',
    serviceId: 'server',
    category: 'Server & Network Infrastructure',
    title: 'Instalasi Server, Konfigurasi Jaringan & Backup',
    client: 'Perkantoran & Fasilitas Layanan',
    image: '/src/assets/images/service_server_rack_1796803507983.jpg',
    imageAlt: 'Dokumentasi instalasi rak server dan penataan kabel jaringan kantor',
    customerNeed:
      'Konektivitas jaringan antar ruangan yang stabil, sentralisasi server data, serta sistem backup rutin.',
    solutionGiven:
      'Setup server lokal dan cloud backup, pengaturan router, segmentasi jaringan komputer, dan konfigurasi keamanan akses.',
    implementationResult:
      'Koneksi kantor berjalan lancar tanpa hambatan dan data operasional memiliki salinan cadangan terjadwal.',
  },
  {
    id: 'pf-procurement',
    serviceId: 'pengadaan',
    category: 'IT Equipment & Procurement',
    title: 'Pengadaan & Konfigurasi Perangkat IT Kantor',
    client: 'Bisnis Berkembang & Institusi',
    image: '/src/assets/images/service_hardware_procurement_1796803508661.jpg',
    imageAlt: 'Dokumentasi perangkat komputer, laptop, router, dan switch siap serah terima',
    customerNeed:
      'Penyediaan komputer, laptop kerja, printer, dan perangkat jaringan yang sesuai anggaran dan langsung siap digunakan.',
    solutionGiven:
      'Konsultasi pemilihan spesifikasi tepat guna, pengadaan perangkat resmi, serta instalasi dan konfigurasi awal sebelum serah terima.',
    implementationResult:
      'Seluruh unit diterima dalam kondisi siap pakai dengan dokumentasi aset dan dukungan purna jual jelas.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: '01.',
    title: 'Solusi Sesuai Kebutuhan',
    description:
      'Kami tidak menawarkan teknologi yang berlebihan. Kami mengutamakan solusi yang benar-benar dibutuhkan pelanggan.',
  },
  {
    index: '02.',
    title: 'Pekerjaan Profesional',
    description:
      'Setiap pekerjaan direncanakan dan dilaksanakan dengan memperhatikan kualitas dan ketepatan.',
  },
  {
    index: '03.',
    title: 'Transparansi',
    description:
      'Spesifikasi, biaya, proses, dan ruang lingkup pekerjaan dikomunikasikan secara jelas.',
  },
  {
    index: '04.',
    title: 'Dukungan Berkelanjutan',
    description:
      'Kami tetap membuka komunikasi setelah pekerjaan selesai untuk kebutuhan dukungan dan pengembangan.',
  },
];

export const COMMITMENTS = [
  'Kualitas pekerjaan.',
  'Ketepatan waktu.',
  'Komunikasi yang baik.',
  'Dokumentasi pekerjaan.',
  'Garansi sesuai ketentuan layanan.',
  'Dukungan teknis sesuai kesepakatan.',
];

export const CLIENT_SEGMENTS = [
  'Jasa dan industri.',
  'UMKM dan bisnis berkembang.',
  'Perkantoran.',
  'Institusi pendidikan.',
  'Organisasi dan instansi.',
  'Mitra bisnis dan penyedia teknologi.',
];
