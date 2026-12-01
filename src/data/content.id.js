// Indonesian copy. Only translated text lives here; photos, links, slugs and
// anything not listed below come from content.js. A missing entry shows in English.
//
// Lists of items are matched by a key (noted above each block), not by position.

import epurchasing from './epurchasing.id.svg'

export default {
  hero: {
    greeting: 'Halo, saya',
    hook: 'Saya temukan kesenjangannya, rancang pembelajarannya, dan ukur perubahannya.',
    // matched by style
    ctas: {
      primary: { label: 'Lihat Karya' },
      amber: { label: 'Resume' },
      ghost: { label: 'Kontak' },
    },
    credentials: ['Training Consultant · Alatan Asasta', 'MEd Digital Learning · Monash University', 'Penerima Beasiswa LPDP'],
  },

  about: {
    narrative: [
      'Perjalanan saya tidak dimulai dari desain pembelajaran. Semuanya berawal di sebuah ruang kelas di kota kecil di Jawa Tengah, saat saya penasaran mengapa sebagian siswa berkembang pesat sementara yang lain perlahan menghilang. Pertanyaan itu terus mengikuti saya selama menempuh pendidikan Teknik Informatika, ke sekolah-sekolah pelosok di Maluku yang listriknya hanya menyala 12 jam sehari, hingga ke Monash University di Australia, tempat saya menghabiskan dua tahun mempelajari secara mendalam mengapa pembelajaran bisa gagal dan bagaimana memperbaikinya.',
      'Sebagai penerima beasiswa LPDP, saya kembali ke Indonesia karena di sinilah persoalan pembelajaran yang paling sulit dan paling penting berada, dan saya ingin ikut menyelesaikannya.',
      'Baru-baru ini saya merancang pelatihan untuk orang dewasa yang tidak punya waktu untuk dibuang: pejabat pengadaan pemerintah dan penyedia yang harus mempelajari sistem pengadaan yang berubah lebih cepat daripada buku panduannya. Saya merancang dan membawakan 10+ program untuk 180+ peserta, dan 95% di antaranya pulang dengan puas. Ruangannya berbeda, pertanyaannya tetap sama: mengapa pembelajaran melekat pada sebagian orang, tetapi tidak pada yang lain?',
    ],
    credibilityPoints: [
      'MEd Digital Learning, Monash University, Penerima Beasiswa LPDP',
      '10+ program, 180+ peserta, tingkat kepuasan 95%',
      'Skor post-test 34% lebih tinggi pada program unggulan dua hari',
      '300 hingga 500 siswa terjangkau di kepulauan tanpa internet',
      '3 publikasi peer-reviewed, 1 paten terdaftar',
      'Kerangka kerja: ADDIE, SAM, Kirkpatrick, Backward Design',
    ],
    closing: 'Pelatihan yang baik harus tetap bekerja saat berhadapan dengan kenyataan. Itulah satu-satunya standar yang saya pakai saat merancang.',
  },

  // matched by slug; stages are in the same order as content.js
  caseStudies: {
    'e-purchasing': {
      photo: epurchasing,
      title: 'Master E-Purchasing untuk Pengadaan Bidang Kesehatan',
      hook: 'Para pejabat pengadaan ingin AI yang mengerjakan tugas mereka. Di bidang yang jawaban benarnya bergantung pada konteks, AI hanya membantu jika diberi konteks tersebut.',
      badges: ['Post-Test +34%', 'Kepuasan 4,67/5'],
      tags: ['Analisis Kebutuhan Pelatihan', 'Kirkpatrick L1–L2', 'Praktik Berbantuan AI', 'Pelatihan Hybrid', 'Pembelajaran Orang Dewasa', 'Pengadaan Pemerintah'],
      stages: [
        {
          label: 'Analisis Kebutuhan',
          body: 'Pejabat pengadaan bidang kesehatan membeli segala hal, mulai dari alat kesehatan hingga obat-obatan, melalui E-Katalog V6, dengan aturan yang berubah lebih cepat daripada buku panduan mana pun dan berbeda-beda tergantung siapa pembelinya, berapa nilainya, dan di mana lokasinya. Ke-16 peserta berasal dari 9 instansi pemerintah, sebagian besar bergabung secara daring dari luar Jawa: Sulawesi, Papua, Maluku, Kalimantan, Sumatra. Yang mengejutkan saya adalah permintaan mereka. Bukan tambahan slide regulasi. Mereka ingin AI membuat pekerjaan menjadi lebih mudah.',
        },
        {
          label: 'Desain',
          body: 'Keinginan itu ada syaratnya. Dalam pengadaan, jawaban yang benar bergantung pada ambang nilai, peran, dan wilayah. Jika bertanya kepada AI tanpa konteks, yang didapat adalah jawaban umum yang terdengar meyakinkan tetapi bisa saja salah. Karena itu, sesi praktik dirancang agar peserta memberikan konteks yang dibutuhkan AI (regulasi, data instansi masing-masing, kasus spesifik) dan pulang membawa templat yang bisa langsung dipakai di kantor keesokan harinya. Tujuh belas sesi selama dua hari secara hybrid, mulai dari perencanaan dan pemilihan metode, negosiasi, hingga kontrak.',
        },
        {
          label: 'Pelaksanaan',
          body: 'Saya memandu kelas sebagai MC sekaligus moderator, dengan 11 dari 16 peserta mengikuti lewat Zoom. Tidak semuanya berjalan mulus. Koneksi terputus di hari pertama, baterai mikrofon habis di tengah sesi, dan jadwal istirahat bergeser dari rundown. Kami menyiapkan koneksi khusus dalam semalam dan menjaga sesi tetap berjalan. Ketika ternyata peserta sudah menguasai dasar-dasarnya, kami mengalihkan simulasi ke penggunaan AI untuk menyelesaikan pekerjaan nyata. Mengisi kelas juga bagian dari pekerjaan. Setiap acara publik melewati keputusan go/no-go berdasarkan jumlah pendaftar, dan ketika ada acara lain yang jumlahnya kurang, saya menjadwalkannya ulang alih-alih memaksakan.',
        },
        {
          label: 'Evaluasi',
          body: 'Dari 12 peserta yang mengikuti kedua tes, skor rata-rata naik dari 18,4 menjadi 24,8 dari 30, peningkatan sebesar 34%, dan jumlah peserta yang melampaui ambang kelulusan 70% naik dari 4 menjadi 11. Lonjakan terbesar ada pada materi kewenangan dan ambang nilai, dari 33% menjadi 92% jawaban benar. Rata-rata kepuasan mencapai 4,67 dari 5, dan seorang peserta mengatakan pelatihan ini berbeda dari pelatihan lain yang hanya membagikan materi. Data juga menunjukkan bagian yang belum berhasil. Pemahaman kerangka P.K.V dan referensi harga masih lemah, dan dua hari terlalu singkat untuk materi sebanyak itu. Itulah bahan perbaikan untuk versi berikutnya.',
        },
      ],
    },
    'babar-kalesang': {
      hook: 'Merancang laboratorium belajar yang sepenuhnya luring untuk desa dengan listrik hanya 12 jam sehari.',
      badges: ['300–500 Siswa', 'Masih Aktif'],
      tags: ['ADDIE', 'Pengembangan AR', 'Offline-First', 'Pelatihan Guru', 'Analisis Kebutuhan', 'Penyelarasan CSR'],
      stages: [
        {
          label: 'Analisis Kebutuhan',
          body: 'Desa Tepa berada di Kepulauan Babar, Maluku Barat Daya, salah satu wilayah terdepan dan terluar Indonesia. Desa ini hanya mendapat listrik 12 jam sehari dari generator diesel, dan internet, kalaupun ada, terbatas pada sinyal GPRS yang tidak stabil. Solusi pelatihan apa pun harus bisa berjalan tanpa mengandalkan ketersediaan keduanya.',
        },
        {
          label: 'Terjun Lapangan',
          body: 'Dalam dua kali kunjungan, saya memimpin pelatihan bagi lebih dari 100 siswa dan guru di SMA Negeri 5 dan SMK Negeri 3 Maluku Barat Daya. Materinya mencakup literasi digital, berpikir komputasional, dan CS Unplugged, dipadukan dengan proyek STEM praktik seperti power bank tenaga surya dan pemrograman visual di Scratch, sehingga siswa memiliki bekal yang tetap bisa dipakai lama setelah lokakarya selesai.',
        },
        {
          label: 'Desain Luring',
          body: 'Saya merancang Low-Tech Environment Laboratory yang dibangun sepenuhnya berdasarkan keterbatasan yang ada, bukan kondisi ideal. Pembelajaran berjalan dengan aplikasi Android luring, modul augmented reality dan virtual reality yang dipasang langsung di perangkat, serta buku terintegrasi AR yang bisa digunakan tanpa koneksi sama sekali. Saat dibutuhkan pengalaman yang lebih imersif, kami tetap mengupayakannya, termasuk sesi VR yang memberi siswa pengalaman pertama mereka dengan teknologi seperti Meta Quest.',
        },
        {
          label: 'Evaluasi',
          body: 'Program ini menjangkau 300 hingga 500 siswa dan dievaluasi menggunakan model Kirkpatrick. Yang lebih penting dari angkanya adalah apa yang terjadi setelah kami pulang. Materinya masih aktif digunakan, chapter lokal Desamind terbentuk untuk melanjutkan program, dan kunjungan itu bahkan menemukan sambungan internet satelit yang rusak. Setelah dilaporkan, sambungan itu diperbaiki, sehingga konektivitas seluruh desa pun ikut membaik.',
        },
      ],
    },
    'monash-capstone': {
      title: 'Aplikasi Pendamping Belajar Luring Berbasis Komunitas',
      hook: 'Aplikasi literasi luring berbasis gim, dirancang bersama masyarakat desa, bukan sekadar untuk mereka.',
      tags: ['Stanford D.school', 'Double Diamond', 'Co-design', 'Offline-First', 'Gamifikasi', 'Pelibatan Komunitas'],
      stages: [
        {
          label: 'Discover',
          body: 'Indonesia membelanjakan hampir seperlima anggaran negaranya untuk pendidikan. Di desa-desa, dana itu belum sampai ke anak-anak dalam bentuk yang benar-benar membekas. Saya duduk bersama keluarga-keluarga untuk mencari tahu sebabnya, dan jawabannya di luar dugaan saya. Orang tua tidak butuh aplikasi yang lebih bagus. Mereka butuh berhenti merasa takut salah.',
        },
        {
          label: 'Define',
          body: 'Jadi saya berhenti bertanya bagaimana agar teknologi sampai ke lebih banyak tangan. Saya mulai bertanya bagaimana agar rasa percaya diri tumbuh di lebih banyak rumah.',
        },
        {
          label: 'Develop',
          body: 'Hasilnya adalah StoryQuest, gim yang benar-benar ingin dibuka oleh anak-anak, dibangun bersama para penggunanya, bukan sekadar untuk mereka. Orang tua dipandu lewat suara, bukan buku panduan yang harus dibaca. Guru mendapat satu perangkat ajar yang sederhana, bukan satu sistem baru lagi yang harus dipelajari. Ceritanya pun disampaikan dengan cara masyarakat setempat bercerita, lewat cerita rakyat lokal yang dinarasikan dalam bahasa Jawa, sehingga aplikasinya terasa menjadi bagian dari mereka, bukan barang asing dari luar.',
        },
        {
          label: 'Deliver',
          body: 'Proyek ini meraih High Distinction, 83 dari 100. Namun nilai akan memudar. Yang bertahan adalah panduan fasilitator dan rencana keberlanjutan yang disusun agar program tetap berjalan lama setelah saya pergi, karena solusi yang dirancang bersama komunitas berumur lebih panjang daripada solusi yang hanya dirancang untuk mereka.',
        },
      ],
    },
    'ar-manner': {
      hook: 'Aplikasi AR berpaten yang membuat kesalahan mahasiswa terlihat nyata.',
      badges: ['Paten Terdaftar', 'Terpublikasi'],
      tags: ['Pengembangan AR', 'Desain Penelitian', 'Pembelajaran Berbasis Skenario', 'Peer Review'],
      stages: [
        {
          label: 'Penelitian',
          body: 'Mahasiswa menelepon dosen tengah malam, memakai bahasa santai yang semestinya untuk teman, dan tidak paham mengapa hubungan mereka dengan dosen terus memburuk. Poster tentang email yang sopan tidak akan menyelesaikan masalah itu. Maka, sebagai bagian dari tim peneliti, saya ikut menyelidiki apa yang benar-benar akan diperhatikan mahasiswa, bukan diabaikan.',
        },
        {
          label: 'Pengembangan',
          body: 'Saya ikut mengembangkan AR-Manner 1.0 di Unity, aplikasi yang mengubah kartu cetak menjadi pintu masuk pembelajaran. Arahkan ponsel ke kartu, lalu muncul video yang menunjukkan persis kesalahan mahasiswa saat menghubungi dosen, beserta contoh komunikasi yang baik. Tanpa ceramah, tanpa poster, hanya satu momen ketika kesalahan itu terlihat jelas.',
        },
        {
          label: 'Pengujian',
          body: 'Seluruh fungsi inti aplikasi lolos pengujian dengan tingkat keberhasilan 100 persen. Lebih penting lagi, aplikasi berjalan tanpa satu pun galat di enam ponsel Android berbeda, mulai dari Redmi kelas bawah hingga Realme dan Samsung, dengan versi sistem operasi yang terpaut bertahun-tahun. Aplikasi ini tidak butuh ponsel flagship. Ia harus berjalan di ponsel yang sudah dimiliki mahasiswa.',
        },
        {
          label: 'Publikasi',
          body: 'Penelitian ini dipublikasikan bersama dalam prosiding ICOLAE 2021, dan AR-Manner 1.0 didaftarkan sebagai paten. Purwarupa kelas pun menjadi karya yang bisa disitasi, terlindungi, dan nyata.',
        },
      ],
    },
  },

  // matched by slug
  professionalWork: {
    ct: {
      title: 'Kurikulum Berpikir Komputasional',
      org: 'UMS × Bebras Indonesia · Feb–Jun 2022',
      description: 'Membawa kerangka Computational Thinking nasional Bebras Indonesia dari atas kertas ke hingga 10 sekolah di Solo Raya lewat kunjungan mingguan. Saya merancang kurikulumnya, lalu mengajarkannya sendiri.',
      tags: ['Desain Kurikulum', 'Pembelajaran Berbasis Inkuiri', 'Fasilitasi'],
      impact: 'Hingga 10 Sekolah · Selaras dengan Kerangka CT Nasional',
    },
    km: {
      title: 'Kementerian Pendidikan — Kampus Mengajar',
      org: 'Kemendikbudristek Indonesia · Agu–Des 2021',
      description: 'Memimpin tim asisten guru dan mendampingi kelas 1. Saya juga mengajar TIK untuk kelas 4 sampai 6, dengan kemampuan awal siswa yang berbeda-beda, sehingga setiap rencana pembelajaran menyesuaikan kurikulum nasional dengan kebutuhan anak-anak di kelas.',
      tags: ['Pembelajaran Berdiferensiasi', 'Kepemimpinan Tim', 'Pengajaran TIK'],
      impact: 'Program Kementerian · Ketua Tim',
    },
    can: {
      org: 'Monash University · Jun–Jul 2025',
      description: 'Menangani registrasi dan orientasi bagi ratusan pengunjung internasional di 10+ acara berskala besar. Di atas kertas, tugasnya urusan logistik. Tugas sebenarnya adalah membuat orang yang baru tiba di negara asing merasa diterima, dalam bahasa apa pun yang mereka butuhkan.',
      tags: ['Public Speaking', 'Manajemen Acara', 'Pemecahan Masalah'],
      impact: 'Mendapat apresiasi dari Deputy Vice-Chancellor dan Senior Vice-President Monash University',
    },
    ums: {
      title: 'Penulisan Konten di UMS',
      org: 'Universitas Muhammadiyah Surakarta · Okt 2022–Agu 2023',
      description: 'Mengelola konten akademik digital untuk situs web universitas. Tim ini membawa UMS ke identitas baru yang modern di berbagai platform digital.',
      tags: ['Manajemen Pemangku Kepentingan', 'Kepemimpinan dan Koordinasi Tim', 'Manajemen Proyek'],
      impact: 'Situs web pendidikan tinggi yang dirancang dengan baik',
    },
  },

  // matched by English title
  selfInitiated: {
    EquiLearn: {
      org: 'Proyek Pribadi · Analitik Data',
      description: 'Dasbor analitik kesetaraan pendidikan yang mengolah data mentah siswa menjadi wawasan, membantu tim pendidikan mengenali pola belajar dengan tetap menjaga privasi data.',
    },
    'PM Dashboard': {
      org: 'Proyek Pribadi',
      description: 'Dasbor manajemen proyek yang mengubah data spreadsheet menjadi tampilan progres yang jelas untuk gagasan aplikasi belajar luring berbasis komunitas.',
      builtWith: ['Streamlit', 'Python', 'Visualisasi Data'],
    },
    EduPulse: {
      org: 'Proyek Pribadi',
      description: 'Purwarupa bergaya LMS untuk meningkatkan keterlibatan pembelajar lewat pelacakan progres, kuis, siklus umpan balik, dan fitur motivasi sederhana.',
    },
    'Human Firewall': {
      org: 'Proyek Studi Kasus',
      description: 'Studi kasus tentang solusi pembelajaran berbasis gim untuk pelatihan keamanan siber, memadukan desain perilaku dan microlearning untuk membangun kebiasaan keamanan yang lebih kuat di tempat kerja.',
      builtWith: ['Desain Perilaku', 'Pembelajaran Berbasis Gim'],
    },
  },

  // matched by English period
  experience: {
    'Sep – Oct 2026': { period: 'Sep – Okt 2026', oneLiner: 'Merancang pelatihan pengadaan untuk instansi pemerintah dan penyedia, dari analisis kebutuhan hingga evaluasi: 10+ program, 180+ peserta, tingkat kepuasan 95%. Membangun kursus mandiri di Moodle dan menginisiasi akreditasi LPPBJ perusahaan.' },
    'Jun – Jul 2025': { oneLiner: 'Menyambut ratusan pengunjung internasional di 10+ acara.' },
    'Mar – Jun 2025': { period: 'Mar – Jun 2025', oneLiner: 'Merancang aplikasi belajar luring yang meraih High Distinction.' },
    'Jun 2022 – Dec 2023': { period: 'Jun 2022 – Des 2023', oneLiner: 'Membangun pembelajaran luring untuk sekolah kepulauan tanpa internet, menjangkau 300 hingga 500 siswa.' },
    'Oct 2022 – Aug 2023': { period: 'Okt 2022 – Agu 2023', oneLiner: 'Mengelola konten akademik digital untuk situs web universitas.' },
    'Feb – Jun 2022': { oneLiner: 'Merancang dan membawakan kurikulum Computational Thinking di hingga 10 sekolah, selaras dengan kerangka nasional.' },
    'Aug – Dec 2021': { period: 'Agu – Des 2021', org: 'Kementerian Pendidikan', oneLiner: 'Memimpin pembelajaran TIK berdiferensiasi untuk kelas 4 sampai 6.' },
    'Feb – Jul 2021': { oneLiner: 'Membangun infrastruktur cloud untuk aplikasi tanggap darurat.' },
    'Mar 2020 – Dec 2024': { period: 'Mar 2020 – Des 2024', oneLiner: 'Mengelola operasional dan keuangan untuk 6 divisi dan 5+ program tahunan dengan anggaran Rp600 juta+, serta memigrasikan seluruh yayasan ke Google Workspace.' },
    'Jan 2020 – Dec 2021': { period: 'Jan 2020 – Des 2021', oneLiner: 'Ikut mengembangkan aplikasi AR-Manner berpaten (diuji pada ~50 pembelajar), menerbitkan 3 makalah peer-reviewed, dan membimbing praktikum untuk 20 mahasiswa pada 4 mata kuliah.' },
    'Sep 2019 – Aug 2021': { period: 'Sep 2019 – Agu 2021', oneLiner: 'Merancang pembelajaran bahasa Inggris dengan scaffolding untuk mahasiswa baru.' },
  },

  // matched by English degree name (degree names stay as awarded)
  education: {
    'Master of Education (Digital Learning)': {
      school: 'Monash University, Australia',
      flag: 'Beasiswa LPDP',
      year: 'Feb 2024 – Des 2025',
      highlights: [
        'Capstone: aplikasi belajar luring berbasis komunitas, dirancang secara kolaboratif dengan Stanford D.school dan Double Diamond',
        'Campus Ambassador, mendapat apresiasi dari Senior Vice-President atas kontribusi memperkuat budaya kampus, inklusi, dan kesejahteraan (2025)',
      ],
    },
    'Bachelor of Informatics Engineering Education': {
      degree: 'Sarjana Pendidikan Teknik Informatika',
      flag: 'Beasiswa PPA',
      year: 'Agu 2018 – Okt 2022',
      highlights: [
        'Juara 1, Lomba Inovasi Pembelajaran Abad 21 Tingkat Nasional (2021)',
        'Bangkit Academy (Google, Gojek, Tokopedia, Traveloka) — Cloud Computing (2021)',
        'Asisten Laboratorium dan Tutor Bahasa Inggris, masing-masing selama 2 tahun; Manajer Pemasaran di Lembaga Pers Mahasiswa (LPM)',
      ],
    },
  },

  skills: {
    core: [
      'ADDIE & Backward Design',
      'Analisis Kebutuhan Pelatihan',
      'Evaluasi Kirkpatrick',
      'Pembelajaran Orang Dewasa & Penyampaian Pelatihan',
      'Pengembangan AR & Desain Offline-First',
      'Stanford D.school / Double Diamond',
      'Python & Streamlit',
    ],
    familiar: [
      'SAM (Successive Approximation)',
      'Gamifikasi',
      'Moodle LMS',
      'Canvas LMS',
      'Google Classroom',
      'HTML/CSS/JS',
      'Figma',
      'Canva',
      'Penyuntingan Video (CapCut, VN, Final Cut Pro)',
      'GitHub',
      'Google Cloud',
      'Google Workspace (Admin)',
      'Microsoft Office',
      'Manajemen Proyek & Pemangku Kepentingan',
      'Notion & ClickUp',
      'Fasilitasi Agile',
      'Public Speaking',
    ],
  },

  // matched by English title
  certifications: {
    'Gemini for Data Scientists and Analysts': { date: 'Agu 2026' },
    'Google Certified Educator Level 1 Exam (A)': { date: 'Agu 2026' },
    'Google Certified Educator Level 2 Exam (A)': { date: 'Agu 2026' },
  },

  // matched by English title (paper and patent titles stay as published)
  publications: {
    awards: {
      'LPDP Full Scholarship Awardee — Indonesia Endowment Fund for Education': { title: 'Penerima Beasiswa Penuh LPDP — Lembaga Pengelola Dana Pendidikan' },
      '1st Place, National 21st Century Learning Innovation Competition (2021)': { title: 'Juara 1, Lomba Inovasi Pembelajaran Abad 21 Tingkat Nasional (2021)' },
    },
  },

  contact: {
    message: 'Saat ini saya terbuka untuk posisi learning design, instructional design, L&D, HR-learning, tenaga kependidikan, dan posisi terkait di seluruh Indonesia. Jika Anda mencari seseorang yang merancang dengan teliti, penuh empati, dan berbasis bukti, mari berdiskusi.',
    location: 'Jakarta Timur, Indonesia',
  },
}
