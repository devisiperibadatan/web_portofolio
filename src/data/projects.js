// Data proyek portofolio — diambil dari pengalaman & sistem nyata di CV Achmad Syaifulloh

export const projectCategories = ['Semua', 'Sistem Klinis', 'Web App', 'Bisnis Digital'];

export const projectsData = [
  {
    id: 1,
    title: 'Sistem Informasi Klinis CASEMIX — KMU',
    category: 'Sistem Klinis',
    shortDesc:
      'Aplikasi web manajemen dokumen medis rumah sakit dengan penggabungan PDF, cetak dokumen klinis, dan tanda tangan digital real-time.',
    fullDesc:
      'Dikembangkan di Eyelink Group (KMU) Gresik menggunakan Next.js 13, TypeScript, dan Node.js/Express.js untuk mengoptimalisasi manajemen dokumen medis Klinik Mata Utama serta stabilitas deployment CI/CD.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
    tags: ['Next.js 13', 'TypeScript', 'Node.js', 'Express.js', 'Canvas PDF'],
    features: [
      'Pembuatan, penggabungan PDF, dan cetak dokumen klinis (SEP, SKDP, Kwitansi, Resume Medis)',
      'Sistem tanda tangan digital berbasis canvas secara real-time',
      'Optimasi performa, resolusi konflik dependensi, dan penanganan linter ESLint untuk CI/CD',
    ],
    demoUrl: '#contact',
    githubUrl: 'https://github.com',
  },
  {
    id: 2,
    title: 'System ERM Optik Natamata (Full-Stack)',
    category: 'Sistem Klinis',
    shortDesc:
      'Sistem Rekam Medis Elektronik (ERM) Optik berbasis web dengan alur SOAP, cetak resep kacamata, pelacakan pengambilan, dan RBAC.',
    fullDesc:
      'Mendigitalisasi operasional klinik optik secara menyeluruh dari Frontend hingga Backend. Mengintegrasikan API internal KMU, data wilayah, keamanan JWT & RBAC, serta deployment menggunakan PM2 dan GitLab CI/CD.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MySQL'],
    features: [
      'Modul manajemen pasien & alur pemeriksaan klinis SOAP (Subjective, Objective, Assessment, Planning)',
      'Cetak resep kacamata/obat, salinan resep, surat rujukan, dan resume medis',
      'Pelacakan pengambilan kacamata dengan sistem notifikasi otomatis untuk pasien',
      'Autentikasi JWT, Role-Based Access Control (RBAC), dan audit log aktivitas per cabang',
    ],
    demoUrl: '#contact',
    githubUrl: 'https://github.com',
  },
  {
    id: 3,
    title: 'Log Aktivitas & Modul ERM Klinik & RS KMU',
    category: 'Sistem Klinis',
    shortDesc:
      'Pengembangan fitur log aktivitas sisi server & client serta perbaikan alur form pembelian kacamata di ERM Klinik dan RS KMU.',
    fullDesc:
      'Pemeliharaan dan penambahan fitur strategis pada sistem ERM Klinik dan Rumah Sakit KMU guna meningkatkan transparansi audit trail dan kelancaran transaksi pembelian kacamata pasien.',
    image:
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=900&q=80',
    tags: ['React', 'TypeScript', 'Node.js', 'MySQL', 'Audit Trail'],
    features: [
      'Implementasi pencatatan log aktivitas pada sisi server dan client',
      'Perbaikan validasi dan alur form pembelian kacamata',
      'Kolaborasi kode profesional melalui branching, code review, dan Pull Request',
    ],
    demoUrl: '#contact',
    githubUrl: 'https://github.com',
  },
  {
    id: 4,
    title: 'Sistem Deteksi Duplikasi Bukti Transfer',
    category: 'Web App',
    shortDesc:
      'Sistem deteksi otomatis untuk mendeteksi duplikasi bukti transfer pembayaran dengan tingkat akurasi validasi keuangan hingga 96%.',
    fullDesc:
      'Dibangun saat magang di PT Multi Guna Sinergi Lamongan untuk meminimalkan kesalahan input manual dan menjaga integritas data transaksi keuangan perusahaan melalui basis data yang aman.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    tags: ['Web App', 'Database Integration', 'Validasi Keuangan', 'Automation'],
    features: [
      'Deteksi otomatis duplikasi bukti transfer dengan akurasi validasi mencapai 96%',
      'Integrasi basis data aman untuk akurasi pencatatan transaksi',
      'Dokumentasi kode terstruktur untuk kemudahan pengembangan skala besar',
    ],
    demoUrl: '#contact',
    githubUrl: 'https://github.com',
  },
  {
    id: 5,
    title: 'Company Profile Interaktif PT Multi Guna Sinergi',
    category: 'Web App',
    shortDesc:
      'Website profil perusahaan responsif dengan optimasi kecepatan loading yang menaikkan user engagement sebesar 35–40%.',
    fullDesc:
      'Perancangan dan pengembangan antarmuka company profile modern yang dioptimalkan untuk performa loading cepat di berbagai perangkat digital pelanggan, disertai pemeliharaan rutin dan pembaruan fitur.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    tags: ['Frontend', 'Responsive Web', 'Performance Optimization', 'UI Design'],
    features: [
      'Menaikkan user engagement perusahaan sebesar 35–40%',
      'Optimasi kecepatan loading dan tampilan responsif di semua perangkat',
      'Pemeliharaan rutin, pembaruan fitur harian, dan perbaikan bug berkala',
    ],
    demoUrl: '#contact',
    githubUrl: 'https://github.com',
  },
  {
    id: 6,
    title: 'HW Product Digital — Undangan & Top-Up Digital',
    category: 'Bisnis Digital',
    shortDesc:
      'Platform bisnis digital end-to-end untuk web undangan pernikahan interaktif, template presentasi, serta layanan top-up game & e-wallet.',
    fullDesc:
      'Dikelola sebagai Founder di Lamongan. Mengintegrasikan sistem layanan transaksi digital harian yang cepat dan aman, serta menghadirkan produk undangan digital kreatif dengan kepuasan pelanggan mencapai 95%.',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
    tags: ['Web Undangan', 'Transaksi Digital', 'E-Commerce', 'Product Design'],
    features: [
      'Produk kreatif web undangan pernikahan interaktif dengan kepuasan pelanggan 95%',
      'Integrasi sistem transaksi top-up game, pulsa, data, dan e-wallet yang cepat & aman',
      'Meningkatkan jangkauan pasar dan pelanggan aktif sebesar 30–35%',
    ],
    demoUrl: '#contact',
    githubUrl: 'https://github.com',
  },
];
