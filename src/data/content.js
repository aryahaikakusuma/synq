// Synthetic example content. Every source here is fictional demo material
// (DESIGN-SYSTEM.md §5.2: "Any example source/page displayed in a prototype
// must be explicitly synthetic until connected to real material").

export const SOURCES = {
  'src-st-slides': {
    id: 'src-st-slides',
    title: 'Pertemuan 6 — Perancangan Test Case',
    short: 'Slide PT6',
    type: 'pdf',
    meta: '24 halaman',
    status: 'ready',
    version: 1,
    added: '12 Nov 2026',
    sections: {
      p4: {
        loc: 'hlm. 4',
        heading: 'Apa itu test case?',
        before: 'Pengujian perangkat lunak memerlukan dokumentasi yang bisa dibaca dan dijalankan ulang oleh orang lain.',
        excerpt:
          'Test case adalah serangkaian kondisi dan langkah yang digunakan tester untuk menentukan apakah sistem bekerja sesuai kebutuhan.',
        after: 'Satu kebutuhan biasanya diuji oleh beberapa test case: alur normal, alur alternatif, dan alur gagal.',
      },
      p12: {
        loc: 'hlm. 12',
        heading: 'Komponen test case',
        before: 'Format yang dipakai di mata kuliah ini terdiri atas ID, judul, prasyarat, langkah, data uji, dan hasil yang diharapkan.',
        excerpt:
          'Prasyarat menjelaskan kondisi sistem yang harus terpenuhi sebelum langkah pertama dijalankan.',
        after: 'Contoh prasyarat: akun sudah terdaftar dan aktif, keranjang belanja kosong, atau pengguna sudah keluar dari sesi.',
      },
      p13: {
        loc: 'hlm. 13',
        heading: 'Data uji',
        before: 'Langkah yang sama dapat menghasilkan hasil berbeda bila masukannya berbeda.',
        excerpt: 'Data uji harus ditulis eksplisit agar setiap tester memakai masukan yang sama.',
        after: 'Hindari frasa seperti “email yang valid”; tuliskan nilainya, misalnya rina@contoh.id.',
      },
      p15: {
        loc: 'hlm. 15',
        heading: 'Urutan langkah',
        before: 'Tester lain membaca langkah dari atas ke bawah tanpa bertanya kepada penulisnya.',
        excerpt: 'Langkah ditulis berurutan, satu aksi per langkah, mulai dari kondisi awal.',
        after: 'Jika sebuah langkah berisi dua aksi, pisahkan menjadi dua langkah.',
      },
      p17: {
        loc: 'hlm. 17',
        heading: 'Hasil yang diharapkan',
        before: 'Hasil yang diharapkan menjadi dasar keputusan lulus atau gagal.',
        excerpt: 'Hasil yang diharapkan harus dapat diamati dan diukur, bukan pendapat umum.',
        after: 'Contoh baik: “Muncul pesan ‘Kata sandi salah’ di bawah kolom kata sandi.”',
      },
    },
  },
  'src-st-notes': {
    id: 'src-st-notes',
    title: 'Catatan kuliah: Black-box testing',
    short: 'Catatan BBT',
    type: 'note',
    meta: '3 bagian',
    status: 'ready',
    version: 2,
    added: '14 Nov 2026',
    sections: {
      s2: {
        loc: '§2',
        heading: 'Black-box testing',
        before: 'Ada dua sudut pandang utama dalam merancang pengujian.',
        excerpt: 'Black-box testing menguji perilaku dari spesifikasi tanpa melihat kode program.',
        after: 'White-box testing sebaliknya: tester memakai struktur kode untuk memilih jalur yang diuji.',
      },
      s3: {
        loc: '§3',
        heading: 'Analisis nilai batas',
        before: 'Teknik black-box yang paling sering dipakai adalah partisi ekuivalen dan analisis nilai batas.',
        excerpt:
          'Kesalahan sering muncul di batas rentang masukan, sehingga nilai tepat di batas dan di sekitarnya diuji.',
        after: 'Untuk rentang 1–100: uji 0, 1, 2, 99, 100, dan 101.',
      },
    },
  },
  'src-calc-yt': {
    id: 'src-calc-yt',
    title: 'Kalkulus 1 — Turunan & garis singgung',
    short: 'Video Kalkulus',
    type: 'youtube',
    meta: '18:42',
    status: 'ready',
    version: 1,
    added: '20 Nov 2026',
    sections: {
      t0432: {
        loc: '04:32',
        heading: 'Transkrip 04:20–04:50',
        before: 'Sekarang kita perbesar kurva di sekitar satu titik…',
        excerpt: 'Turunan di sebuah titik sama dengan kemiringan garis singgung kurva di titik itu.',
        after: 'Jadi kalau garisnya makin curam, nilai turunannya makin besar.',
      },
      t0915: {
        loc: '09:15',
        heading: 'Transkrip 09:00–09:30',
        before: 'Kita pakai aturan pangkat untuk contoh paling sederhana.',
        excerpt: 'Untuk f(x) = x², turunannya f′(x) = 2x.',
        after: 'Artinya kemiringan di x = 1 adalah 2, di x = 3 adalah 6.',
      },
    },
  },
  'src-calc-pdf': {
    id: 'src-calc-pdf',
    title: 'Modul Kalkulus Bab 3',
    short: 'Modul Bab 3',
    type: 'pdf',
    meta: '40 halaman',
    status: 'ready',
    version: 1,
    added: '20 Nov 2026',
    sections: {
      p38: {
        loc: 'hlm. 38',
        heading: 'Titik stasioner',
        before: 'Titik di mana turunan bernilai nol disebut titik stasioner.',
        excerpt: 'Jika f′(a) = 0, garis singgung di x = a sejajar sumbu-x (horizontal).',
        after: 'Titik stasioner bisa berupa minimum, maksimum, atau titik belok.',
      },
    },
  },
  'src-db-pdf': {
    id: 'src-db-pdf',
    title: 'Sistem Informasi Manajemen — Normalisasi',
    short: 'Modul SIM',
    type: 'pdf',
    meta: '32 halaman',
    status: 'ready',
    version: 1,
    added: '8 Nov 2026',
    sections: {
      p21: {
        loc: 'hlm. 21',
        heading: 'Bentuk normal pertama (1NF)',
        before: 'Normalisasi mengurangi redundansi dan anomali saat data diubah.',
        excerpt: '1NF: setiap kolom berisi nilai atomik dan tidak ada grup berulang.',
        after: 'Kolom “telepon” yang berisi dua nomor sekaligus melanggar 1NF.',
      },
      p24: {
        loc: 'hlm. 24',
        heading: 'Bentuk normal kedua (2NF)',
        before: '2NF hanya relevan untuk tabel dengan kunci primer gabungan.',
        excerpt: '2NF: memenuhi 1NF dan setiap atribut non-kunci bergantung penuh pada seluruh kunci primer.',
        after: 'Ketergantungan pada sebagian kunci disebut ketergantungan parsial.',
      },
      p27: {
        loc: 'hlm. 27',
        heading: 'Bentuk normal ketiga (3NF)',
        before: 'Setelah 2NF, periksa hubungan antar atribut non-kunci.',
        excerpt: '3NF: memenuhi 2NF dan tidak ada ketergantungan transitif antar atribut non-kunci.',
        after: 'Contoh: kode_pos → kota adalah ketergantungan transitif bila kode_pos bukan kunci.',
      },
    },
  },
  'src-py-notes': {
    id: 'src-py-notes',
    title: 'Catatan: Perulangan Python',
    short: 'Catatan Python',
    type: 'note',
    meta: '2 bagian',
    status: 'ready',
    version: 1,
    added: '2 Nov 2026',
    sections: {
      s1: {
        loc: '§1',
        heading: 'Perulangan for',
        before: 'for dipakai saat jumlah pengulangan sudah diketahui.',
        excerpt: 'range(n) menghasilkan bilangan 0 sampai n − 1.',
        after: 'range(1, 4) menghasilkan 1, 2, 3.',
      },
      s2: {
        loc: '§2',
        heading: 'Perulangan while',
        before: 'while dipakai saat pengulangan bergantung pada kondisi.',
        excerpt: 'Perulangan while berjalan selama kondisinya bernilai True.',
        after: 'Pastikan kondisinya suatu saat menjadi False agar tidak terjadi perulangan tanpa akhir.',
      },
    },
  },
  'src-rec-proc': {
    id: 'src-rec-proc',
    title: 'Rekaman kelas 26 Nov — Pengujian integrasi',
    short: 'Rekaman 26 Nov',
    type: 'youtube',
    meta: 'Durasi belum diketahui',
    status: 'processing',
    version: 1,
    added: 'Hari ini',
    sections: {},
  },
  'src-scan-fail': {
    id: 'src-scan-fail',
    title: 'scan-tugas-kelompok.pdf',
    short: 'scan-tugas',
    type: 'pdf',
    meta: '6 halaman',
    status: 'failed',
    error: 'Teks tidak terbaca. PDF ini berupa gambar hasil pindaian, dan pembacaan gambar (OCR) belum didukung.',
    version: 1,
    added: 'Kemarin',
    sections: {},
  },
};

export const SOURCE_TYPES = {
  pdf: 'PDF',
  youtube: 'YouTube',
  note: 'Catatan',
};

// ---------- Lessons (Teaching) ----------
// Step types: mcq, select-part, order, slider, flashcards
export const LESSONS = {
  testcase: {
    id: 'testcase',
    subject: 'Pengujian perangkat lunak',
    concepts: [
      { id: 'c-purpose', label: 'Tujuan test case', desc: 'Menjelaskan kenapa test case harus bisa diulang orang lain.' },
      { id: 'c-pre', label: 'Prasyarat', desc: 'Menentukan kondisi awal sistem sebelum langkah pertama.' },
      { id: 'c-data', label: 'Data uji eksplisit', desc: 'Menulis masukan yang sama untuk setiap tester.', requires: ['c-pre'] },
      { id: 'c-steps', label: 'Urutan langkah', desc: 'Satu aksi per langkah, berurutan dari kondisi awal.', requires: ['c-pre'] },
      { id: 'c-expected', label: 'Hasil yang terukur', desc: 'Menulis hasil yang bisa diamati, bukan pendapat.', requires: ['c-data', 'c-steps'] },
      {
        id: 'c-write',
        label: 'Menulis test case dari kebutuhan',
        desc: 'Menyusun test case lengkap dari satu kebutuhan pengguna.',
        requires: ['c-expected'],
        future: true,
      },
    ],
    steps: [
      {
        id: 'tc-1',
        type: 'mcq',
        concept: 'c-pre',
        purpose: 'Cek pemahaman',
        orient: {
          text: 'Test case ditulis supaya tester lain bisa menjalankan pengujian yang sama dan mendapat hasil yang sama. Untuk itu, setiap tester harus mulai dari kondisi sistem yang sama.',
          grounding: 'source',
          cites: [
            { sourceId: 'src-st-slides', key: 'p4' },
            { sourceId: 'src-st-slides', key: 'p12' },
          ],
        },
        prompt: 'Bagian test case mana yang memastikan semua tester mulai dari kondisi sistem yang sama?',
        options: [
          { id: 'a', text: 'Langkah pengujian', why: 'Langkah menjelaskan apa yang dilakukan, tapi bukan kondisi sistem sebelum langkah pertama.' },
          { id: 'b', text: 'Prasyarat', why: '' },
          { id: 'c', text: 'Hasil yang diharapkan', why: 'Hasil yang diharapkan menjelaskan akhir pengujian, bukan titik awalnya.' },
          { id: 'd', text: 'ID test case', why: 'ID hanya penanda untuk merujuk test case, tidak mengatur kondisi sistem.' },
        ],
        correct: 'b',
        explain: 'Prasyarat menuliskan kondisi yang harus terpenuhi sebelum langkah pertama, misalnya “akun sudah terdaftar dan aktif”. Tanpa itu, dua tester bisa mulai dari keadaan berbeda.',
        explainCite: { sourceId: 'src-st-slides', key: 'p12' },
        hints: [
          'Pikirkan apa yang harus sudah benar sebelum tester menyentuh langkah pertama.',
          'Bagian ini ditulis sebelum langkah, dan berisi kondisi seperti “pengguna sudah keluar dari sesi”.',
          'Langkah kerjanya: coret bagian yang terjadi selama atau sesudah pengujian (langkah, hasil). Coret juga yang hanya label (ID). Yang tersisa adalah jawabannya.',
        ],
      },
      {
        id: 'tc-2',
        type: 'select-part',
        concept: 'c-data',
        purpose: 'Analisis artefak',
        orient: {
          text: 'Seorang tester mencoba test case di bawah dan mendapatkan hasil berbeda dari penulisnya. Satu bagian membuatnya tidak bisa direproduksi.',
          grounding: 'source',
          cites: [{ sourceId: 'src-st-slides', key: 'p13' }],
        },
        prompt: 'Pilih bagian yang membuat test case ini tidak bisa diulang dengan hasil yang sama.',
        artifact: {
          id: 'TC-LOGIN-03',
          title: 'Masuk dengan akun yang valid',
        },
        options: [
          { id: 'pre', label: 'Prasyarat', text: 'Akun sudah terdaftar dan aktif. Pengguna berada di halaman Masuk.', why: 'Prasyarat ini sudah menyebut kondisi awal dengan jelas.' },
          {
            id: 'steps',
            label: 'Langkah',
            text: '1. Isi kolom email\n2. Isi kolom kata sandi\n3. Tekan tombol Masuk',
            why: 'Langkahnya berurutan dan satu aksi per langkah. Masalahnya ada pada apa yang diisi.',
          },
          { id: 'data', label: 'Data uji', text: 'Email dan kata sandi yang valid', why: '' },
          { id: 'exp', label: 'Hasil yang diharapkan', text: 'Halaman Dasbor terbuka dan nama pengguna tampil di kanan atas.', why: 'Hasil ini bisa diamati dan diukur.' },
        ],
        correct: 'data',
        explain: '“Email dan kata sandi yang valid” tidak menyebut nilainya. Tester lain bisa memakai akun berbeda dengan peran atau status berbeda, sehingga hasilnya bisa berbeda. Tulis nilainya, misalnya rina@contoh.id / Rahasia#2026.',
        explainCite: { sourceId: 'src-st-slides', key: 'p13' },
        hints: [
          'Bayangkan dua tester berbeda menjalankan ini. Bagian mana yang bisa mereka isi dengan cara berbeda?',
          'Perhatikan bagian yang berisi deskripsi umum, bukan nilai yang spesifik.',
          'Baca setiap baris dan tanyakan: “Apakah dua orang pasti menulis hal yang sama di sini?” Hanya satu baris yang jawabannya “tidak”.',
        ],
      },
      {
        id: 'tc-3',
        type: 'order',
        concept: 'c-steps',
        purpose: 'Susun urutan',
        orient: {
          text: 'Langkah ditulis berurutan dari kondisi awal, satu aksi per langkah, agar siapa pun bisa mengikutinya tanpa bertanya.',
          grounding: 'source',
          cites: [{ sourceId: 'src-st-slides', key: 'p15' }],
        },
        prompt: 'Susun langkah test case “Reset kata sandi” agar bisa diikuti tester lain.',
        items: [
          { id: 'i3', text: 'Buka tautan reset di email yang diterima' },
          { id: 'i1', text: 'Tekan “Lupa kata sandi?” di halaman Masuk' },
          { id: 'i4', text: 'Isi kata sandi baru dua kali, lalu tekan Simpan' },
          { id: 'i2', text: 'Isi email rina@contoh.id, lalu tekan Kirim tautan' },
        ],
        correctOrder: ['i1', 'i2', 'i3', 'i4'],
        explain: 'Urutannya mengikuti apa yang sistem izinkan: tautan reset baru ada setelah email dikirim, dan kata sandi baru hanya bisa diisi dari tautan itu.',
        explainCite: { sourceId: 'src-st-slides', key: 'p15' },
        hints: [
          'Mulailah dari halaman tempat prasyarat berakhir: halaman Masuk.',
          'Tautan reset tidak mungkin dibuka sebelum emailnya dikirim.',
          'Langkah pertama: “Lupa kata sandi?”. Setelah itu, ikuti apa yang baru tersedia di setiap langkah.',
        ],
      },
      {
        id: 'tc-4',
        type: 'mcq',
        concept: 'c-expected',
        purpose: 'Transfer ke kasus baru',
        orient: {
          text: 'Kasus baru, dengan lebih sedikit bantuan. Test case keranjang belanja ini ditulis seorang teman.',
          grounding: 'extra',
          cites: [],
        },
        code: 'TC-CART-07  Tambah barang ke keranjang\nPrasyarat   : Keranjang kosong, pengguna sudah masuk\nLangkah     : 1. Buka produk “Botol 1L”  2. Tekan + Keranjang\nData uji    : Jumlah = 2\nHasil       : Sistem berjalan dengan baik',
        prompt: 'Apa masalah utama test case ini?',
        options: [
          { id: 'a', text: 'Hasil yang diharapkan tidak bisa diamati atau diukur', why: '' },
          { id: 'b', text: 'Langkahnya terlalu sedikit', why: 'Dua langkah cukup untuk aksi ini. Panjang langkah bukan ukuran kualitas.' },
          { id: 'c', text: 'Data uji seharusnya ditulis di prasyarat', why: 'Jumlah barang adalah masukan saat pengujian, jadi tempatnya memang di data uji.' },
          { id: 'd', text: 'Tidak ada masalah', why: 'Coba bayangkan memutuskan lulus/gagal dari kalimat “berjalan dengan baik”.' },
        ],
        correct: 'a',
        explain: '“Sistem berjalan dengan baik” tidak bisa dipakai untuk memutuskan lulus atau gagal. Versi yang terukur: “Ikon keranjang menampilkan angka 2 dan Botol 1L muncul di daftar keranjang.”',
        explainCite: { sourceId: 'src-st-slides', key: 'p17' },
        hints: [
          'Bagaimana tester memutuskan test ini lulus atau gagal?',
          'Cari bagian yang berisi pendapat, bukan sesuatu yang terlihat di layar.',
          'Bandingkan setiap bagian dengan aturan di slide: hasil harus dapat diamati dan diukur. Satu bagian melanggar aturan itu.',
        ],
      },
    ],
  },

  derivative: {
    id: 'derivative',
    subject: 'Kalkulus',
    concepts: [
      { id: 'd-slope', label: 'Turunan sebagai kemiringan', desc: 'Membaca turunan sebagai kemiringan garis singgung.' },
      { id: 'd-power', label: 'Aturan pangkat', desc: 'Menghitung turunan xⁿ.', requires: ['d-slope'] },
      { id: 'd-zero', label: 'Turunan nol', desc: 'Mengartikan f′(a) = 0 secara geometris.', requires: ['d-slope'] },
      { id: 'd-opt', label: 'Mencari nilai ekstrem', desc: 'Memakai turunan untuk mencari minimum dan maksimum.', requires: ['d-power', 'd-zero'], future: true },
    ],
    steps: [
      {
        id: 'dv-1',
        type: 'slider',
        concept: 'd-slope',
        purpose: 'Eksperimen',
        orient: {
          text: 'Turunan di sebuah titik adalah kemiringan garis singgung di titik itu. Geser titik di kurva f(x) = x² dan perhatikan bagaimana kemiringannya berubah.',
          grounding: 'source',
          cites: [{ sourceId: 'src-calc-yt', key: 't0432' }],
        },
        prompt: 'Geser titiknya sampai kemiringan garis singgung bernilai 4.',
        min: -3,
        max: 3,
        stepSize: 0.5,
        start: -1,
        target: 2,
        explain: 'Untuk f(x) = x², kemiringan di x adalah 2x. Kemiringan 4 berarti 2x = 4, jadi x = 2.',
        explainCite: { sourceId: 'src-calc-yt', key: 't0915' },
        hints: [
          'Perhatikan angka kemiringan saat kamu menggeser. Ke arah mana angkanya naik?',
          'Kemiringan di setiap titik selalu dua kali nilai x-nya.',
          'Kemiringan = 2 × x. Cari x yang membuat 2 × x = 4.',
        ],
      },
      {
        id: 'dv-2',
        type: 'mcq',
        concept: 'd-power',
        purpose: 'Cek pemahaman',
        orient: {
          text: 'Dari eksperimen tadi, kemiringan f(x) = x² di titik x selalu 2x. Inilah turunannya: f′(x) = 2x.',
          grounding: 'source',
          cites: [{ sourceId: 'src-calc-yt', key: 't0915' }],
        },
        prompt: 'Berapa f′(3) untuk f(x) = x²?',
        options: [
          { id: 'a', text: '3', why: '3 adalah nilai x, bukan kemiringannya.' },
          { id: 'b', text: '6', why: '' },
          { id: 'c', text: '9', why: '9 adalah f(3), yaitu tinggi kurva, bukan kemiringannya.' },
          { id: 'd', text: '2x', why: '2x adalah rumus turunannya. Pertanyaan ini meminta nilainya di x = 3.' },
        ],
        correct: 'b',
        explain: 'f′(x) = 2x, jadi f′(3) = 2 × 3 = 6. Bandingkan dengan f(3) = 9: tinggi kurva dan kemiringannya adalah dua hal berbeda.',
        explainCite: { sourceId: 'src-calc-yt', key: 't0915' },
        hints: ['Kamu butuh kemiringan, bukan tinggi kurva.', 'Masukkan x = 3 ke rumus f′(x) = 2x.', '2 × 3 = ?'],
      },
      {
        id: 'dv-3',
        type: 'mcq',
        concept: 'd-zero',
        purpose: 'Cek pemahaman',
        orient: {
          text: 'Di eksperimen pertama, coba ingat apa yang terjadi saat titiknya berada di x = 0.',
          grounding: 'source',
          cites: [{ sourceId: 'src-calc-pdf', key: 'p38' }],
        },
        prompt: 'f′(0) = 0. Apa artinya secara geometris?',
        options: [
          { id: 'a', text: 'Kurvanya berhenti di x = 0', why: 'Kurvanya tetap berlanjut. Yang nol adalah kemiringannya.' },
          { id: 'b', text: 'Garis singgung di x = 0 horizontal', why: '' },
          { id: 'c', text: 'Nilai fungsinya tidak terdefinisi', why: 'f(0) = 0, jadi nilainya terdefinisi.' },
          { id: 'd', text: 'Garis singgungnya vertikal', why: 'Garis vertikal punya kemiringan tak hingga, bukan nol.' },
        ],
        correct: 'b',
        explain: 'Kemiringan nol berarti garis singgungnya datar, sejajar sumbu-x. Untuk x², ini terjadi di titik terendah kurva.',
        explainCite: { sourceId: 'src-calc-pdf', key: 'p38' },
        hints: ['Garis dengan kemiringan nol itu seperti apa?', 'Kemiringan nol berarti tidak naik dan tidak turun.', 'Garis yang tidak naik maupun turun adalah garis horizontal.'],
      },
    ],
  },

  blackbox: {
    id: 'blackbox',
    subject: 'Pengujian perangkat lunak',
    concepts: [
      { id: 'b-def', label: 'Black-box vs white-box', desc: 'Membedakan sumber rancangan pengujian.' },
      { id: 'b-bva', label: 'Analisis nilai batas', desc: 'Memilih nilai uji di sekitar batas.', requires: ['b-def'] },
    ],
    steps: [
      {
        id: 'bb-1',
        type: 'mcq',
        concept: 'b-def',
        purpose: 'Cek pemahaman',
        orient: {
          text: 'Untuk presentasimu, kamu perlu menjelaskan perbedaan dua pendekatan pengujian dengan satu kalimat yang jelas.',
          grounding: 'source',
          cites: [{ sourceId: 'src-st-notes', key: 's2' }],
        },
        prompt: 'Dari mana black-box testing merancang kasus ujinya?',
        options: [
          { id: 'a', text: 'Dari spesifikasi dan perilaku yang diharapkan', why: '' },
          { id: 'b', text: 'Dari struktur kode program', why: 'Itu ciri white-box testing.' },
          { id: 'c', text: 'Dari laporan bug sebelumnya saja', why: 'Laporan bug bisa membantu, tapi bukan definisi pendekatannya.' },
        ],
        correct: 'a',
        explain: 'Black-box melihat sistem dari luar: masukan dan keluaran sesuai spesifikasi. White-box memakai struktur kode.',
        explainCite: { sourceId: 'src-st-notes', key: 's2' },
        hints: ['“Black box” berarti isinya tidak terlihat.', 'Kalau kodenya tidak terlihat, tester hanya punya dokumen kebutuhan.', 'Pilih jawaban yang tidak menyebut kode.'],
      },
      {
        id: 'bb-2',
        type: 'mcq',
        concept: 'b-bva',
        purpose: 'Transfer ke kasus baru',
        orient: { text: 'Kolom umur menerima 17 sampai 60.', grounding: 'extra', cites: [] },
        prompt: 'Nilai mana yang paling penting diuji dengan analisis nilai batas?',
        options: [
          { id: 'a', text: '30, 40, 50', why: 'Nilai-nilai ini aman di tengah rentang.' },
          { id: 'b', text: '16, 17, 60, 61', why: '' },
          { id: 'c', text: '0 dan 100', why: 'Nilai ini jauh dari batas sebenarnya.' },
        ],
        correct: 'b',
        explain: 'Kesalahan sering muncul tepat di batas. Uji nilai di batas (17, 60) dan tepat di luarnya (16, 61).',
        explainCite: { sourceId: 'src-st-notes', key: 's3' },
        hints: ['Di mana programmer biasanya salah menulis < atau ≤?', 'Lihat angka 17 dan 60.', 'Pilih jawaban yang berisi nilai batas dan tetangganya.'],
      },
    ],
  },
};

// ---------- Practice sets ----------
export const PRACTICE = {
  db: {
    id: 'db',
    subject: 'Sistem informasi manajemen',
    concepts: [
      { id: 'n-1nf', label: '1NF', desc: 'Nilai atomik, tanpa grup berulang.' },
      { id: 'n-2nf', label: '2NF', desc: 'Tanpa ketergantungan parsial.', requires: ['n-1nf'] },
      { id: 'n-3nf', label: '3NF', desc: 'Tanpa ketergantungan transitif.', requires: ['n-2nf'] },
    ],
    steps: [
      {
        id: 'db-1',
        type: 'mcq',
        concept: 'n-1nf',
        purpose: 'Soal 1',
        code: 'mahasiswa(nim, nama, telepon)\n2301 | Rina | 0812…, 0857…',
        prompt: 'Bentuk normal apa yang dilanggar tabel ini?',
        options: [
          { id: 'a', text: '1NF', why: '' },
          { id: 'b', text: '2NF', why: 'Kuncinya tunggal (nim), jadi ketergantungan parsial tidak mungkin terjadi.' },
          { id: 'c', text: '3NF', why: 'Masalahnya lebih mendasar: satu sel berisi dua nilai.' },
        ],
        correct: 'a',
        explain: 'Kolom telepon berisi dua nomor dalam satu sel, jadi nilainya tidak atomik. Itu pelanggaran 1NF.',
        explainCite: { sourceId: 'src-db-pdf', key: 'p21' },
        hints: ['Lihat isi kolom telepon.', 'Berapa nilai yang ada di satu sel itu?', 'Satu sel berisi lebih dari satu nilai melanggar bentuk normal paling dasar.'],
      },
      {
        id: 'db-2',
        type: 'mcq',
        concept: 'n-2nf',
        purpose: 'Soal 2',
        code: 'krs(nim, kode_mk, nama_mk, nilai)\nKunci primer: (nim, kode_mk)',
        prompt: 'Atribut mana yang menyebabkan ketergantungan parsial?',
        options: [
          { id: 'a', text: 'nilai', why: 'nilai bergantung pada nim dan kode_mk sekaligus. Itu ketergantungan penuh.' },
          { id: 'b', text: 'nama_mk', why: '' },
          { id: 'c', text: 'nim', why: 'nim adalah bagian dari kunci, bukan atribut non-kunci.' },
        ],
        correct: 'b',
        explain: 'nama_mk hanya bergantung pada kode_mk, yaitu sebagian dari kunci gabungan. Itu ketergantungan parsial yang melanggar 2NF.',
        explainCite: { sourceId: 'src-db-pdf', key: 'p24' },
        hints: ['Untuk setiap atribut non-kunci: apakah butuh nim DAN kode_mk?', 'Apakah nama mata kuliah berubah bila mahasiswanya berbeda?', 'nama_mk cukup ditentukan oleh kode_mk saja.'],
      },
      {
        id: 'db-3',
        type: 'mcq',
        concept: 'n-3nf',
        purpose: 'Soal 3',
        code: 'pelanggan(id, nama, kode_pos, kota)',
        prompt: 'Kenapa tabel ini belum memenuhi 3NF?',
        options: [
          { id: 'a', text: 'kota bergantung pada kode_pos, bukan langsung pada id', why: '' },
          { id: 'b', text: 'nama tidak atomik', why: 'nama berisi satu nilai, jadi masih atomik.' },
          { id: 'c', text: 'Kuncinya terlalu pendek', why: 'Panjang kunci tidak berpengaruh pada 3NF.' },
        ],
        correct: 'a',
        explain: 'id → kode_pos → kota adalah ketergantungan transitif. Pisahkan menjadi tabel kode_pos(kode_pos, kota).',
        explainCite: { sourceId: 'src-db-pdf', key: 'p27' },
        hints: ['Cari atribut non-kunci yang menentukan atribut non-kunci lain.', 'Kalau kode_pos-nya sama, apakah kotanya pasti sama?', 'kode_pos menentukan kota, dan id menentukan kode_pos.'],
      },
      { id: 'db-4', type: 'flashcards', concept: 'n-3nf', purpose: 'Kartu belajar', deck: 'deck-db', prompt: 'Ulangi istilah kunci dengan kartu belajar.' },
    ],
  },
  python: {
    id: 'python',
    subject: 'Pemrograman',
    concepts: [
      { id: 'p-range', label: 'range()', desc: 'Membaca batas range.' },
      { id: 'p-while', label: 'while', desc: 'Menentukan kapan while berhenti.', requires: ['p-range'] },
    ],
    steps: [
      {
        id: 'py-1',
        type: 'mcq',
        concept: 'p-range',
        purpose: 'Soal 1',
        code: 'for i in range(3):\n    print(i)',
        prompt: 'Apa keluaran kode ini?',
        options: [
          { id: 'a', text: '0 1 2', why: '' },
          { id: 'b', text: '1 2 3', why: 'range(3) dimulai dari 0.' },
          { id: 'c', text: '0 1 2 3', why: 'range(3) berhenti sebelum 3.' },
        ],
        correct: 'a',
        explain: 'range(3) menghasilkan 0, 1, 2: dimulai dari 0 dan berhenti sebelum 3.',
        explainCite: { sourceId: 'src-py-notes', key: 's1' },
        hints: ['range dimulai dari angka berapa?', 'Apakah angka 3 ikut?', 'range(n) → 0 sampai n − 1.'],
      },
      {
        id: 'py-2',
        type: 'mcq',
        concept: 'p-while',
        purpose: 'Soal 2',
        code: 'n = 10\nwhile n > 0:\n    n = n - 3',
        prompt: 'Berapa nilai n setelah perulangan selesai?',
        options: [
          { id: 'a', text: '0', why: '10 tidak habis dibagi 3, jadi n melewati 0.' },
          { id: 'b', text: '1', why: 'Saat n = 1, kondisi masih True, jadi n dikurangi lagi.' },
          { id: 'c', text: '-2', why: '' },
        ],
        correct: 'c',
        explain: 'n berubah 10 → 7 → 4 → 1 → −2. Saat n = −2, kondisi n > 0 menjadi False dan perulangan berhenti.',
        explainCite: { sourceId: 'src-py-notes', key: 's2' },
        hints: ['Tulis nilai n di setiap putaran.', 'Kondisi diperiksa sebelum setiap putaran.', '10, 7, 4, 1, … lalu?'],
      },
    ],
  },
};

// ---------- Flashcard decks ----------
export const DECKS = {
  'deck-testing': {
    id: 'deck-testing',
    title: 'Test case & black-box',
    sources: ['src-st-slides', 'src-st-notes'],
    cards: [
      { id: 'ft-1', front: 'Prasyarat', back: 'Kondisi sistem yang harus terpenuhi sebelum langkah pertama dijalankan.', example: 'Akun sudah terdaftar dan aktif.', cite: { sourceId: 'src-st-slides', key: 'p12' } },
      { id: 'ft-2', front: 'Data uji', back: 'Masukan spesifik yang dipakai, ditulis eksplisit agar setiap tester memakai nilai yang sama.', example: 'rina@contoh.id / Rahasia#2026', cite: { sourceId: 'src-st-slides', key: 'p13' } },
      { id: 'ft-3', front: 'Hasil yang diharapkan', back: 'Keadaan yang bisa diamati dan diukur untuk memutuskan lulus atau gagal.', example: 'Muncul pesan “Kata sandi salah” di bawah kolom.', cite: { sourceId: 'src-st-slides', key: 'p17' } },
      { id: 'ft-4', front: 'Black-box testing', back: 'Pengujian berdasarkan spesifikasi dan perilaku, tanpa melihat kode program.', example: 'Menguji form masuk dari dokumen kebutuhan.', cite: { sourceId: 'src-st-notes', key: 's2' } },
      { id: 'ft-5', front: 'Analisis nilai batas', back: 'Menguji nilai tepat di batas rentang dan tepat di luarnya, karena kesalahan sering muncul di sana.', example: 'Rentang 1–100 → uji 0, 1, 100, 101.', cite: { sourceId: 'src-st-notes', key: 's3' } },
    ],
  },
  'deck-db': {
    id: 'deck-db',
    title: 'Normalisasi basis data',
    sources: ['src-db-pdf'],
    cards: [
      { id: 'fd-1', front: '1NF', back: 'Setiap kolom berisi nilai atomik dan tidak ada grup berulang.', example: 'Pisahkan dua nomor telepon ke baris atau tabel lain.', cite: { sourceId: 'src-db-pdf', key: 'p21' } },
      { id: 'fd-2', front: 'Ketergantungan parsial', back: 'Atribut non-kunci yang hanya bergantung pada sebagian kunci primer gabungan.', example: 'nama_mk hanya bergantung pada kode_mk.', cite: { sourceId: 'src-db-pdf', key: 'p24' } },
      { id: 'fd-3', front: 'Ketergantungan transitif', back: 'Atribut non-kunci yang bergantung pada atribut non-kunci lain.', example: 'id → kode_pos → kota', cite: { sourceId: 'src-db-pdf', key: 'p27' } },
    ],
  },
  'deck-calc': {
    id: 'deck-calc',
    title: 'Turunan dasar',
    sources: ['src-calc-yt', 'src-calc-pdf'],
    cards: [
      { id: 'fc-1', front: 'Turunan di sebuah titik', back: 'Kemiringan garis singgung kurva di titik itu.', example: 'Untuk x² di x = 1, kemiringannya 2.', cite: { sourceId: 'src-calc-yt', key: 't0432' } },
      { id: 'fc-2', front: 'Turunan x²', back: 'f′(x) = 2x', example: 'f′(3) = 6', cite: { sourceId: 'src-calc-yt', key: 't0915' } },
      { id: 'fc-3', front: 'f′(a) = 0', back: 'Garis singgung di x = a horizontal. Titik itu disebut titik stasioner.', example: 'x² di x = 0', cite: { sourceId: 'src-calc-pdf', key: 'p38' } },
    ],
  },
};

export function getTemplate(session) {
  return session.mode === 'practice' ? PRACTICE[session.template] : LESSONS[session.template];
}

export function getCitation(cite) {
  const src = SOURCES[cite.sourceId];
  if (!src) return { state: 'unavailable' };
  const section = src.sections[cite.key];
  if (!section) return { src, state: 'unavailable' };
  return { src, section, state: 'available' };
}
