export const DEFAULT_N8N_WEBHOOK_URL =
  'https://n8n-n8n.awzz6p.easypanel.host/webhook/lingkar-bumi-faq';

export const QUICK_REPLY_CHIPS = [
  'Cara mulai hidup minim sampah?',
  'Apa saja perlengkapan wajib kampanye?',
  'Bahan bekas apa saja yang bisa di-upcycle?',
  'Bagaimana cara kerja komposter Bokashi?',
];

interface FallbackRule {
  keywords: string[];
  answer: string;
}

const FALLBACK_RULES: FallbackRule[] = [
  {
    keywords: ['mulai', 'pemula', 'minim sampah', 'zero waste', '5r', 'langkah'],
    answer:
      'Memulai hidup minim sampah paling efektif dilakukan bertahap dengan prinsip **5R**:\n\n- **Tolak (Refuse):** Tolak sedotan, alat makan plastik, dan kantong kresek saat jajan.\n- **Kurangi (Reduce):** Habiskan dulu stok barang di rumah sebelum membeli perlengkapan baru.\n- **Guna Ulang (Reuse):** Bawa tumbler, tas kain, dan set alat makan kayu setiap bepergian.\n- **Daur Ulang (Recycle):** Pilah plastik bersih (HDPE/PET), kardus, dan kaca ke bank sampah terdekat.\n- **Komposkan (Rot):** Olah sisa dapur organik dengan ember Bokashi agar tidak menghasilkan gas metana di TPA.\n\nCoba cek juga **Kalkulator Jejak Sampah** di bagian atas untuk melihat dampak kebiasaan kecil Anda.',
  },
  {
    keywords: ['wajib', 'perlengkapan', 'kit', 'barang', 'bawa', 'daftar', 'lerak', 'loofah', 'tas', 'jati'],
    answer:
      'Berikut 6 **Perlengkapan Wajib Kampanye Lingkar Bumi** untuk memutus sampah sekali pakai harian:\n\n- **Tas Belanja Terpal / Kain Upcycle** — menggantikan 250+ kantong kresek per tahun.\n- **Set Alat Makan Kayu & Kantong Kain** — menggantikan 350+ alat makan plastik per tahun.\n- **Ember Komposter Bokashi 20L + Dedak EM4** — mengolah sisa dapur tanpa bau busuk.\n- **Botol Kaca Isi Ulang & Sabun Lerak** — bebas kemasan sachet dan ramah saluran air.\n- **Wadah & Tatakan dari Tutup Botol HDPE** — pemanfaatan nyata plastik terpilah.\n- **Loofah Gambas & Sikat Sabut Kelapa** — cuci piring bebas luruh mikroplastik.\n\nAnda dapat menandai perlengkapan yang sudah dimiliki di bagian **Perlengkapan Wajib Kampanye**.',
  },
  {
    keywords: ['upcycle', 'bahan bekas', 'barang bekas', 'jerigen', 'perca', 'terpal', 'tutup botol'],
    answer:
      'Hampir semua material awet di rumah bisa naik kelas lewat proses **upcycle**:\n\n- **Jerigen HDPE bekas:** Dapat diubah menjadi modul hidroponik sistem sumbu untuk kebun dapur.\n- **Tutup botol plastik (#2 HDPE):** Dicacah dan dipres panas menjadi tatakan gelas, tray, atau karabiner.\n- **Kain perca tenun & denim bekas:** Dijadikan tote bag tahan beban 8 kg atau kantong belanja curah.\n- **Terpal truk & ban dalam:** Dimanfaatkan perajin mitra kami menjadi tas tahan hujan.\n\nAnda dapat membaca tutorial lengkapnya di bagian **Edukasi & Daur Ulang**.',
  },
  {
    keywords: ['bokashi', 'kompos', 'komposter', 'organik', 'bau', 'lindi', 'apartemen'],
    answer:
      'Komposter **Bokashi** bekerja dengan metode **fermentasi anaerob** (tanpa oksigen) menggunakan dedak aktivator EM4:\n\n- Masukkan sisa sayur, kulit buah, atau ampas kopi yang sudah dicacah ke dalam ember.\n- Taburkan 1–2 sendok makan dedak Bokashi di setiap lapisan, tekan padat, lalu tutup rapat.\n- Kuras **air lindi** dari keran setiap 3–4 hari (bisa diencerkan 1:100 sebagai pupuk cair tanaman).\n- Setelah penuh, diamkan 14 hari hingga terfermentasi sempurna tanpa bau busuk maupun belatung—sangat cocok untuk dapur apartemen.',
  },
  {
    keywords: ['titik kumpul', 'bank sampah', 'setor', 'jemput', 'penjemputan', 'kontak', 'email', 'lokasi'],
    answer:
      'Untuk koordinasi **penjemputan sampah daur ulang** (plastik HDPE/PET bersih terpilah, botol kaca, kertas, maupun material layak upcycle), silakan hubungi kami melalui:\n\n- **Email:** halo@lingkarbumi.id\n\nSertakan jenis material terpilah, perkiraan berat, dan alamat penjemputan agar tim kami dapat menjadwalkan rute terdekat.',
  },
];

export function getOfflineFaqReply(input: string): string {
  const normalized = input.toLowerCase();

  for (const rule of FALLBACK_RULES) {
    if (rule.keywords.some((kw) => normalized.includes(kw))) {
      return rule.answer;
    }
  }

  return 'Terima kasih telah bertanya kepada **Tanya Lingkar**. Anda dapat menanyakan topik seputar:\n\n- Cara memulai gaya hidup minim sampah (5R)\n- Daftar perlengkapan wajib kampanye Lingkar Bumi\n- Panduan upcycle jerigen, kain perca, & tutup botol HDPE\n- Cara kerja komposter Bokashi untuk apartemen\n- Koordinasi penjemputan sampah daur ulang (halo@lingkarbumi.id)';
}
