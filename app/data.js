// Data contoh Dompet Keluarga: anggaran keluarga Santoso (ayah, ibu, dua anak)
// di Yogyakarta. Semua angka dalam rupiah dan konsisten antar tampilan:
// jumlah transaksi per kategori sama dengan total yang dipakai grafik,
// ringkasan, dan halaman anggaran. Bulan bawaan: November 2026.

export const CATEGORIES = [
  { id: 'makan', label: 'Makan', color: '#2e7d32', light: '#e8f5e9' },
  { id: 'transport', label: 'Transport', color: '#1565c0', light: '#e3f2fd' },
  { id: 'tagihan', label: 'Tagihan', color: '#ef6c00', light: '#fff3e0' },
  { id: 'sekolah', label: 'Sekolah', color: '#6a1b9a', light: '#f3e5f5' },
  { id: 'hiburan', label: 'Hiburan', color: '#c2185b', light: '#fce4ec' },
  { id: 'lainnya', label: 'Lainnya', color: '#546e7a', light: '#eceff1' },
];

export const MONTHS = [
  { id: '2026-09', label: 'September 2026' },
  { id: '2026-10', label: 'Oktober 2026' },
  { id: '2026-11', label: 'November 2026' },
];

// Batas anggaran bulanan per kategori (Rp). Sama untuk ketiga bulan contoh.
export const BUDGETS = {
  makan: 2500000,
  transport: 900000,
  tagihan: 1400000,
  sekolah: 1200000,
  hiburan: 500000,
  lainnya: 400000,
};

export const SAVINGS_TARGET = 1500000;

export const SAVINGS_GOALS = [
  { id: 'darurat', name: 'Dana Darurat', target: 10000000, saved: 6750000, note: 'Untuk keadaan tak terduga: sakit, motor rusak, atau penghasilan tertunda.' },
  { id: 'liburan', name: 'Liburan Keluarga', target: 5000000, saved: 2300000, note: 'Rencana liburan ke pantai di libur sekolah, Juni 2027.' },
  { id: 'motor', name: 'DP Motor Baru', target: 8000000, saved: 1200000, note: 'Mengganti motor lama yang sudah sering masuk bengkel.' },
];

export const SAMPLE = {
  '2026-11': {
    income: [
      { id: 'i11-1', date: '2026-11-01', label: 'Gaji bulanan (Ayah)', amount: 8500000 },
      { id: 'i11-2', date: '2026-11-15', label: 'Jualan online (Ibu)', amount: 1200000 },
    ],
    expenses: [
      { id: 'e11-01', date: '2026-11-01', category: 'sekolah', label: 'SPP sekolah anak', amount: 750000 },
      { id: 'e11-02', date: '2026-11-02', category: 'makan', label: 'Belanja bulanan sembako', amount: 640000 },
      { id: 'e11-03', date: '2026-11-03', category: 'makan', label: 'Belanja pasar pagi', amount: 320000 },
      { id: 'e11-04', date: '2026-11-03', category: 'hiburan', label: 'Langganan streaming film', amount: 65000 },
      { id: 'e11-05', date: '2026-11-04', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e11-06', date: '2026-11-05', category: 'tagihan', label: 'Listrik PLN', amount: 385000 },
      { id: 'e11-07', date: '2026-11-06', category: 'tagihan', label: 'Air PDAM', amount: 120000 },
      { id: 'e11-08', date: '2026-11-07', category: 'tagihan', label: 'Internet rumah', amount: 299000 },
      { id: 'e11-09', date: '2026-11-08', category: 'makan', label: 'Belanja mingguan', amount: 285000 },
      { id: 'e11-10', date: '2026-11-08', category: 'sekolah', label: 'Buku & alat tulis', amount: 145000 },
      { id: 'e11-11', date: '2026-11-09', category: 'transport', label: 'Tol & parkir', amount: 85000 },
      { id: 'e11-12', date: '2026-11-09', category: 'hiburan', label: 'Nonton bioskop', amount: 120000 },
      { id: 'e11-13', date: '2026-11-10', category: 'tagihan', label: 'Iuran RT & kebersihan', amount: 50000 },
      { id: 'e11-14', date: '2026-11-10', category: 'sekolah', label: 'Les matematika', amount: 250000 },
      { id: 'e11-15', date: '2026-11-11', category: 'makan', label: 'Sayur & lauk warung', amount: 95000 },
      { id: 'e11-16', date: '2026-11-12', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e11-17', date: '2026-11-12', category: 'lainnya', label: 'Potong rambut', amount: 60000 },
      { id: 'e11-18', date: '2026-11-14', category: 'tagihan', label: 'Pulsa & paket data', amount: 100000 },
      { id: 'e11-19', date: '2026-11-15', category: 'makan', label: 'Jajan anak sekolah', amount: 75000 },
      { id: 'e11-20', date: '2026-11-16', category: 'transport', label: 'Ojek online', amount: 120000 },
      { id: 'e11-21', date: '2026-11-17', category: 'hiburan', label: 'Mainan anak', amount: 210000 },
      { id: 'e11-22', date: '2026-11-18', category: 'makan', label: 'Makan di luar bareng keluarga', amount: 180000 },
      { id: 'e11-23', date: '2026-11-19', category: 'tagihan', label: 'Gas LPG 3 kg', amount: 95000 },
      { id: 'e11-24', date: '2026-11-20', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e11-25', date: '2026-11-20', category: 'lainnya', label: 'Obat apotek', amount: 85000 },
      { id: 'e11-26', date: '2026-11-21', category: 'makan', label: 'Belanja pasar pagi', amount: 310000 },
      { id: 'e11-27', date: '2026-11-22', category: 'hiburan', label: 'Nonton bioskop', amount: 150000 },
      { id: 'e11-28', date: '2026-11-23', category: 'transport', label: 'Servis motor berkala', amount: 180000 },
      { id: 'e11-29', date: '2026-11-25', category: 'makan', label: 'Isi ulang sembako', amount: 420000 },
    ],
  },
  '2026-10': {
    income: [
      { id: 'i10-1', date: '2026-10-01', label: 'Gaji bulanan (Ayah)', amount: 8500000 },
      { id: 'i10-2', date: '2026-10-14', label: 'Jualan online (Ibu)', amount: 900000 },
    ],
    expenses: [
      { id: 'e10-01', date: '2026-10-01', category: 'sekolah', label: 'SPP sekolah anak', amount: 750000 },
      { id: 'e10-02', date: '2026-10-02', category: 'makan', label: 'Belanja bulanan sembako', amount: 580000 },
      { id: 'e10-03', date: '2026-10-04', category: 'makan', label: 'Belanja pasar pagi', amount: 310000 },
      { id: 'e10-04', date: '2026-10-05', category: 'tagihan', label: 'Listrik PLN', amount: 372000 },
      { id: 'e10-05', date: '2026-10-06', category: 'tagihan', label: 'Air PDAM', amount: 118000 },
      { id: 'e10-06', date: '2026-10-07', category: 'tagihan', label: 'Internet rumah', amount: 299000 },
      { id: 'e10-07', date: '2026-10-09', category: 'makan', label: 'Belanja mingguan', amount: 265000 },
      { id: 'e10-08', date: '2026-10-10', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e10-09', date: '2026-10-11', category: 'sekolah', label: 'Les matematika', amount: 250000 },
      { id: 'e10-10', date: '2026-10-12', category: 'hiburan', label: 'Langganan streaming film', amount: 65000 },
      { id: 'e10-11', date: '2026-10-13', category: 'makan', label: 'Sayur & lauk warung', amount: 205000 },
      { id: 'e10-12', date: '2026-10-15', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e10-13', date: '2026-10-16', category: 'makan', label: 'Makan di luar bareng keluarga', amount: 220000 },
      { id: 'e10-14', date: '2026-10-18', category: 'tagihan', label: 'Pulsa & paket data', amount: 100000 },
      { id: 'e10-15', date: '2026-10-19', category: 'makan', label: 'Belanja pasar pagi', amount: 200000 },
      { id: 'e10-16', date: '2026-10-20', category: 'transport', label: 'Ojek online', amount: 110000 },
      { id: 'e10-17', date: '2026-10-21', category: 'sekolah', label: 'Buku & alat tulis', amount: 150000 },
      { id: 'e10-18', date: '2026-10-22', category: 'hiburan', label: 'Nonton bioskop', amount: 120000 },
      { id: 'e10-19', date: '2026-10-23', category: 'lainnya', label: 'Potong rambut', amount: 55000 },
      { id: 'e10-20', date: '2026-10-24', category: 'makan', label: 'Isi ulang sembako', amount: 400000 },
      { id: 'e10-21', date: '2026-10-25', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e10-22', date: '2026-10-26', category: 'tagihan', label: 'Iuran RT & kebersihan', amount: 50000 },
      { id: 'e10-23', date: '2026-10-27', category: 'hiburan', label: 'Mainan anak', amount: 195000 },
      { id: 'e10-24', date: '2026-10-28', category: 'transport', label: 'Servis motor berkala', amount: 200000 },
      { id: 'e10-25', date: '2026-10-29', category: 'lainnya', label: 'Obat apotek', amount: 155000 },
    ],
  },
  '2026-09': {
    income: [
      { id: 'i09-1', date: '2026-09-01', label: 'Gaji bulanan (Ayah)', amount: 8500000 },
      { id: 'i09-2', date: '2026-09-16', label: 'Jualan online (Ibu)', amount: 700000 },
    ],
    expenses: [
      { id: 'e09-01', date: '2026-09-01', category: 'sekolah', label: 'SPP sekolah anak', amount: 750000 },
      { id: 'e09-02', date: '2026-09-02', category: 'makan', label: 'Belanja bulanan sembako', amount: 540000 },
      { id: 'e09-03', date: '2026-09-03', category: 'makan', label: 'Belanja pasar pagi', amount: 290000 },
      { id: 'e09-04', date: '2026-09-05', category: 'tagihan', label: 'Listrik PLN', amount: 360000 },
      { id: 'e09-05', date: '2026-09-06', category: 'tagihan', label: 'Air PDAM', amount: 115000 },
      { id: 'e09-06', date: '2026-09-07', category: 'tagihan', label: 'Internet rumah', amount: 299000 },
      { id: 'e09-07', date: '2026-09-09', category: 'makan', label: 'Belanja mingguan', amount: 250000 },
      { id: 'e09-08', date: '2026-09-10', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e09-09', date: '2026-09-11', category: 'sekolah', label: 'Les matematika', amount: 250000 },
      { id: 'e09-10', date: '2026-09-12', category: 'hiburan', label: 'Langganan streaming film', amount: 65000 },
      { id: 'e09-11', date: '2026-09-14', category: 'makan', label: 'Sayur & lauk warung', amount: 180000 },
      { id: 'e09-12', date: '2026-09-15', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e09-13', date: '2026-09-17', category: 'makan', label: 'Makan di luar bareng keluarga', amount: 190000 },
      { id: 'e09-14', date: '2026-09-18', category: 'tagihan', label: 'Pulsa & paket data', amount: 100000 },
      { id: 'e09-15', date: '2026-09-19', category: 'makan', label: 'Belanja pasar pagi', amount: 200000 },
      { id: 'e09-16', date: '2026-09-20', category: 'transport', label: 'Ojek online', amount: 95000 },
      { id: 'e09-17', date: '2026-09-21', category: 'sekolah', label: 'Buku & alat tulis', amount: 100000 },
      { id: 'e09-18', date: '2026-09-22', category: 'hiburan', label: 'Nonton bioskop', amount: 110000 },
      { id: 'e09-19', date: '2026-09-23', category: 'lainnya', label: 'Potong rambut', amount: 55000 },
      { id: 'e09-20', date: '2026-09-24', category: 'makan', label: 'Isi ulang sembako', amount: 400000 },
      { id: 'e09-21', date: '2026-09-25', category: 'transport', label: 'Bensin motor', amount: 150000 },
      { id: 'e09-22', date: '2026-09-26', category: 'tagihan', label: 'Iuran RT & kebersihan', amount: 50000 },
      { id: 'e09-23', date: '2026-09-27', category: 'hiburan', label: 'Mainan anak', amount: 135000 },
      { id: 'e09-24', date: '2026-09-28', category: 'transport', label: 'Servis motor berkala', amount: 145000 },
      { id: 'e09-25', date: '2026-09-29', category: 'lainnya', label: 'Obat apotek', amount: 75000 },
    ],
  },
};

// Tips hemat yang ditampilkan di dasbor, berganti tiap bulan.
export const TIPS = {
  '2026-11': 'Hiburan sudah melewati batas Rp 500.000. Tahan dulu nonton bioskop sampai bulan depan — ganti dengan piknik di taman yang gratis.',
  '2026-10': 'Bulan ini semua kategori aman. Sisa Rp 3.700.000 — pindahkan Rp 500.000 ekstra ke Dana Darurat selagi ada.',
  '2026-09': 'Tagihan listrik turun Rp 25.000 dari bulan lalu. Matikan lampu siang hari dan cabut charger yang tidak dipakai.',
};
