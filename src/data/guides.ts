import { EducationGuide } from '../types';

export const EDUCATION_GUIDES: EducationGuide[] = [
  {
    id: 'jerigen-hidroponik',
    code: 'PND-01',
    title: 'Mengubah Jerigen Bekas Menjadi Modul Hidroponik',
    category: 'Upcycle Barang Bekas',
    duration: '45 Menit',
    difficulty: 'Pemula',
    wasteDiverted: '1 jerigen HDPE (±420g)',
    estimatedCost: 'Rp 15.000 – Rp 25.000',
    summary:
      'Manfaatkan jerigen minyak goreng atau deterjen 5 liter menjadi wadah tanam sistem sumbu (wick system) untuk kangkung, selada, dan daun bawang di teras sempit.',
    intro:
      'Jerigen plastik jenis HDPE (#2) memiliki dinding tebal, tahan sinar matahari, dan food-grade bila sebelumnya dipakai untuk bahan pangan. Alih-alih menumpuk di gudang atau berakhir di TPA, potong presisi untuk menciptakan modul kebun dapur vertikal tanpa pompa listrik.',
    diagram: 'hydroponic-jerrycan',
    materials: [
      '1 buah jerigen bekas ukuran 5 liter (HDPE bersih, bebas residu bahan kimia keras)',
      '3 buah gelas plastik bekas atau netpot diameter 5 cm',
      'Kain flanel bekas atau sumbu kompor sepanjang 25 cm (3 potong)',
      'Media tanam: sekam bakar, rockwool, atau cocopeat lembap',
      'Nutrisi AB Mix sayuran daun (5 ml pekatan A + 5 ml pekatan B per liter air)',
      'Bibit sayuran cepat panen (kangkung, pakcoy, atau selada hijau)',
    ],
    tools: [
      'Cutter tajam atau gergaji besi mini',
      'Spidol permanen & penggaris',
      'Solder listrik atau paku panas untuk melubangi sumbu',
      'Amplas halus nomor 240 untuk merapikan tepi potongan',
    ],
    steps: [
      {
        title: 'Cuci Bersih dan Ukur Bidang Tanam',
        detail:
          'Bilas bagian dalam jerigen menggunakan air hangat dan sedikit sabun lerak hingga bebas minyak. Posisikan jerigen secara horizontal dengan sisi gagang menghadap ke samping, lalu tandai tiga lingkaran diameter 4,8 cm di permukaan atas dengan jarak antarpusat minimal 9 cm.',
        tip: 'Gunakan bibir gelas bekas sebagai mal lingkaran agar lubang pas menahan bibir netpot.',
      },
      {
        title: 'Potong Lubang Tanam dan Haluskan Tepi',
        detail:
          'Panaskan ujung cutter atau gunakan solder untuk menembus awal garis pola, kemudian potong mengikuti garis lingkaran. Gosok tepian lubang dengan amplas halus agar tidak melukai tangan maupun batang tanaman muda.',
      },
      {
        title: 'Pasang Sumbu Kapiler pada Netpot',
        detail:
          'Lubangi bagian dasar setiap gelas bekas di 4–6 titik. Masukkan potongan kain flanel bekas menembus dasar gelas sehingga sekitar 8 cm berada di dalam media tanam dan 15 cm menjuntai ke dasar jerigen untuk menyedot larutan nutrisi.',
      },
      {
        title: 'Isi Larutan Nutrisi dan Tanam Bibit',
        detail:
          'Campurkan 3,5 liter air bersih dengan nutrisi AB Mix sesuai takaran (sekitar 600–800 ppm untuk bibit muda), lalu tuangkan ke dalam jerigen melalui mulut tutupnya. Pastikan ujung kain flanel tercelup sempurna, namun dasar netpot memiliki celah udara 2 cm dari permukaan air.',
        tip: 'Lapisi sisi luar jerigen dengan kardus bekas atau cat akrilik gelap bila jerigen berwarna bening agar lumut tidak tumbuh di dalam air.',
      },
      {
        title: 'Perawatan Mingguan & Panen Berkelanjutan',
        detail:
          'Letakkan modul di area yang mendapat sinar matahari pagi minimal 4–5 jam. Periksa ketinggian air setiap 4 hari sekali melalui mulut jerigen. Sayuran daun seperti pakcoy dan kangkung siap dipanen dalam 25–30 hari.',
      },
    ],
    pitfallNote:
      'Hindari menggunakan jerigen bekas pestisida, oli mesin, atau pembersih lantai berklorin tinggi untuk menanam bahan pangan konsumsi.',
  },
  {
    id: 'bokashi-apartemen',
    code: 'PND-02',
    title: 'Teknik Bokashi untuk Sisa Dapur Apartemen',
    category: 'Kompos Rumah Tangga',
    duration: '15 Menit / Hari',
    difficulty: 'Pemula',
    wasteDiverted: '12–18 kg organik / bulan',
    estimatedCost: 'Rp 35.000 (dedak aktivator)',
    summary:
      'Fermentasi anaerob bebas bau busuk dan belatung untuk mengolah sisa sayur, kulit buah, hingga tulang kecil langsung di bawah wastafel apartemen.',
    intro:
      'Lebih dari 55% timbulan sampah rumah tangga di kota besar Indonesia adalah sisa makanan. Ketika dibuang ke TPA, sampah organik membusuk tanpa oksigen dan melepaskan gas metana. Metode Bokashi dari Jepang memanfaatkan mikroorganisme lokal (EM4) dalam wadah kedap udara sehingga prosesnya bersih, cepat, dan aman untuk hunian tanpa halaman tanah.',
    diagram: 'bokashi-apartment',
    materials: [
      '1 set ember Bokashi 20L kedap udara dengan saringan dasar dan keran lindi',
      '500g dedak bokashi (campuran bekatul, molase/gula merah, dan EM4 pertanian)',
      'Sisa dapur harian: potongan sayur, ampas kopi, kulit buah, cangkang telur remuk',
      'Botol kaca bekas 500ml untuk menampung pupuk organik cair (air lindi)',
    ],
    tools: [
      'Talang atau piring penekan plastik untuk memadatkan sampah',
      'Pisau dapur untuk mencacah sisa bahan berukuran besar',
      'Sendok takar makan untuk menabur dedak aktivator',
    ],
    steps: [
      {
        title: 'Cacah Sisa Dapur Menjadi Potongan Kecil',
        detail:
          'Sebelum masuk ke ember, potong kulit buah keras atau batang sayur menjadi ukuran 2–3 cm. Permukaan potongan yang kecil mempercepat koloni bakteri asam laktat bekerja merata.',
        tip: 'Tiriskan kuah berlebih atau air rebusan terlebih dahulu agar kadar kelembapan dalam ember tetap terkendali.',
      },
      {
        title: 'Susun Lapisan dan Taburi Dedak Bokashi',
        detail:
          'Taburkan 2 sendok makan dedak aktivator di dasar saringan ember. Masukkan sisa dapur setebal 4–5 cm, tekan kuat dengan penekan untuk membuang kantong udara, lalu taburi kembali 1–2 sendok makan dedak secara merata.',
      },
      {
        title: 'Tutup Rapat Tanpa Celah Oksigen',
        detail:
          'Segera tutup rapat ember setelah selesai mengisi. Usahakan membuka ember hanya sekali sehari (kumpulkan sisa harian terlebih dahulu di wadah kecil bertutup di meja dapur).',
      },
      {
        title: 'Panen Air Lindi Setiap 3–4 Hari',
        detail:
          'Buka keran di bagian bawah ember secara berkala untuk mengalirkan cairan fermentasi (teh bokashi). Cairan ini beraroma asam manis seperti tape. Encerkan dengan air bersih rasio 1:100 untuk menyiram tanaman pot, atau tuang murni ke saluran wastafel guna mengurai lemak pipa.',
      },
      {
        title: 'Matangkan Fermentasi 14 Hari Setelah Penuh',
        detail:
          'Saat ember penuh, taburkan lapisan dedak ekstra di puncak, tutup rapat, dan diamkan selama 14 hari di sudut teduh. Setelah matang, bahan akan terlihat seperti acar berjamur putih halus — siap dicampur ke pot tanah (rasio 1:2) atau disalurkan ke kebun komunitas terdekat.',
      },
    ],
    pitfallNote:
      'Jika muncul aroma busuk menyengat atau jamur berwarna hijau/hitam, berarti udara masuk terlalu banyak atau air lindi lupa dikuras. Tambahkan 3 sendok dedak ekstra dan pastikan karet tutup rapat.',
  },
  {
    id: 'upcycle-kain-perca-tenun',
    code: 'PND-03',
    title: 'Upcycle Kain Perca Tenun Menjadi Tote Bag Tahan Beban',
    category: 'Upcycle Barang Bekas',
    duration: '90 Menit',
    difficulty: 'Menengah',
    wasteDiverted: '±320g limbah tekstil',
    estimatedCost: 'Rp 10.000 (benang & webbing)',
    summary:
      'Menggabungkan sisa potongan kain tenun ikat dan celana denim lama dengan teknik jahitan Prancis (French seam) untuk tas belanja harian berkapasitas 8 kg.',
    intro:
      'Industri konveksi dan penjahit rumahan menyisakan 15–20% potongan kain perca berkualitas tinggi yang kerap dibakar atau dibuang. Dengan memadukan tekstur kuat kain denim bekas sebagai alas beban dan kain perca tenun sebagai panel badan, Anda menghasilkan tas belanja abadi yang tak lekang tren.',
    diagram: 'woven-tote',
    materials: [
      '4–6 lembar kain perca tenun/katun tebal (minimal ukuran 15 × 20 cm)',
      '1 potong kaki celana jeans/denim bekas untuk panel dasar penopang',
      '1,3 meter tali webbing katun bekas tas atau potongan pinggang denim (dibagi 2)',
      'Benang jahit polyester/katun kuat nomor 40 (warna senada atau kontras terakota)',
    ],
    tools: [
      'Mesin jahit rumahan (atau jarum tangan besar nomor 7 untuk jahit jelujur padat)',
      'Gunting kain tajam & pendedel benang',
      'Jarum pentul, kapur jahit, dan setrika uap',
    ],
    steps: [
      {
        title: 'Rancang Komposisi Panel Patchwork (38 × 42 cm)',
        detail:
          'Setrika semua kain perca hingga rata. Tata potongan kain di meja hingga membentuk dua lembar panel utama berukuran 38 × 42 cm (termasuk kampuh 1,5 cm). Letakkan potongan paling tebal atau denim pada sepertiga bagian bawah agar tas berdiri tegak.',
      },
      {
        title: 'Sambungkan Perca dengan Jahitan Tindas (Topstitch)',
        detail:
          'Jahit setiap sambungan perca dengan kampuh 1 cm, lalu buka kampuh ke satu sisi dengan setrika dan jahit tindas tepat 2 mm dari garis sambungan. Teknik ini mengunci serat tenun agar tidak mudah terurai saat dicuci.',
      },
      {
        title: 'Gabungkan Badan Tas Menggunakan French Seam',
        detail:
          'Satukan panel depan dan belakang dengan sisi baik menghadap luar, jahit tepi samping dan bawah selebar 5 mm. Balik tas sehingga sisi buruk menghadap luar, setrika tepinya, lalu jahit ulang selebar 1 cm. Seluruh tepi kain mentah kini terbungkus rapi di dalam tanpa butuh mesin obras.',
      },
      {
        title: 'Bentuk Sudut Gusset Dasar 10 cm',
        detail:
          'Dalam kondisi tas masih terbalik, cubit kedua sudut bawah hingga membentuk segitiga sama kaki. Ukur garis melintang selebar 10 cm dari ujung lancip, tandai dengan kapur, lalu jahit lurus. Ini memberi ruang alas lebar untuk membawa toples kaca dan sayur belanjaan.',
      },
      {
        title: 'Pasang Tali Bahu dengan Jahitan Kotak Silang (Box-X)',
        detail:
          'Lipat bibir atas tas dua kali (1 cm lalu 2,5 cm) dan setrika. Selipkan ujung tali webbing 4 cm ke dalam lipatan, jarak 10 cm dari tepi kiri dan kanan. Kunci setiap pangkal tali menggunakan pola jahitan persegi dengan garis silang di tengah agar kuat menahan beban hingga 8 kg.',
        tip: 'Cuci tas dengan air dingin dan sabun lerak agar warna alami tenun tidak luntur.',
      },
    ],
    pitfallNote:
      'Jangan mencampur kain elastis (spandeks/kaos tipis) dengan kain tenun kaku dalam satu panel tanpa pelapis, karena tarikan beban akan membuat bentuk tas melengkung.',
  },
  {
    id: 'audit-sampah-kamar-mandi',
    code: 'PND-04',
    title: 'Audit Sampah Kamar Mandi dalam 15 Menit',
    category: 'Belanja Curah (Bulk)',
    duration: '15 Menit',
    difficulty: 'Pemula',
    wasteDiverted: '24–36 botol plastik / tahun',
    estimatedCost: 'Rp 0 (Audit & substitusi bertahap)',
    summary:
      'Metode pemetaan cepat untuk mengidentifikasi plastik sekali pakai tersembunyi di kamar mandi dan strategi transisi ke toko curah tanpa memboroskan stok lama.',
    intro:
      'Kamar mandi sering menjadi penyumbang plastik multilapis dan botol sekali pakai terbesar kedua setelah dapur—mulai dari sachet sampo, pasta gigi berbahan laminasi aluminium-plastik, hingga spons sintetis berbahan poliuretan. Audit 15 menit ini membantu Anda beralih secara tenang, realistis, dan hemat biaya.',
    diagram: 'bathroom-audit',
    materials: [
      'Kertas bekas dan pulpen untuk mencatat inventaris',
      '2–3 botol kaca atau botol pompa lama yang sudah ada di rumah (untuk wadah isi ulang)',
      'Daftar toko curah (bulk store) atau bank sampah terdekat di kota Anda',
    ],
    tools: [
      'Timer ponsel 15 menit',
      'Kardus kecil untuk memilah kemasan kosong yang sudah dibersihkan',
    ],
    steps: [
      {
        title: 'Menit 0–5: Keluarkan dan Kelompokkan Semua Kemasan',
        detail:
          'Kumpulkan seluruh produk perawatan tubuh dari rak kamar mandi ke atas handuk kering. Pisahkan menjadi tiga kelompok: (A) Masih dipakai harian, (B) Produk hampir habis, dan (C) Kemasan kosong atau produk yang tidak pernah terpakai lagi.',
      },
      {
        title: 'Menit 5–9: Prinsip Utama — Habiskan Dulu yang Sudah Ada',
        detail:
          'Gaya hidup minim sampah tidak dimulai dengan membuang botol plastik yang masih berisi penuh demi membeli botol estetik baru. Tandai 3 item yang paling cepat habis setiap bulan (biasanya sabun cair, sampo, dan spons mandi) sebagai prioritas penggantian pertama.',
      },
      {
        title: 'Menit 9–12: Siapkan Wadah Refill & Substitusi Padat',
        detail:
          'Cuci dan keringkan botol pompa bekas yang paling kokoh untuk dibawa ke toko curah lokal (refill sabun cair, lerak, atau sampo). Untuk barang yang tak punya opsi curah, pilih format padat tanpa kemasan plastik: sabun batang cold-process, sampo bar, sikat gigi bambu, dan loofah kering alami.',
        tip: 'Beli wadah sabun batang berongga atau beralas kayu agar sabun tidak lembek dan bertahan hingga 2 kali lebih lama.',
      },
      {
        title: 'Menit 12–15: Bersihkan & Salurkan Kemasan Kosong',
        detail:
          'Bilas bersih sisa cairan di dalam botol kosong (terutama HDPE #2 dan PET #1), lepas label plastik bila mudah dikelupas, keringkan, lalu simpan di kotak setor bank sampah. Kemasan sachet multilayer yang sulit didaur ulang sebaiknya tidak dibeli ulang pada siklus belanja berikutnya.',
      },
    ],
    pitfallNote:
      'Transisi mendadak serentak sering terasa mahal dan melelahkan. Ganti cukup satu produk setiap kali stok lama benar-benar habis agar kebiasaan baru bertahan jangka panjang.',
  },
];
