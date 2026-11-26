# Dompet Keluarga — Perencana Anggaran Rumah Tangga

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/septiadini1996-sudo/dompet-keluarga/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/septiadini1996-sudo/dompet-keluarga/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

Perencana anggaran rumah tangga statis berbahasa Indonesia — dibuat untuk kompetisi make.fun [Make the best household budget site](https://make.fun/c/best-household-budget-site-20261126-1457).

## Yang bisa dilakukan situs ini

- **Dasbor bulanan** — ringkasan pemasukan, pengeluaran, sisa budget, dan total tabungan; grafik donat belanja per kategori dan grafik batang pemasukan vs belanja tiga bulan; peringatan kategori yang melewati batas; tips hemat.
- **Transaksi** — tambah, ubah, dan hapus transaksi; filter per kategori; pindah bulan (September–November 2026).
- **Anggaran** — batas tiap kategori (makan, transport, tagihan, sekolah, hiburan, lainnya) dengan bar progres dan status Aman / Hampir habis / Lewat.
- **Tabungan** — tiga target tabungan (Dana Darurat, Liburan Keluarga, DP Motor Baru) dengan progres dan perkiraan waktu tercapai.
- **Laporan** — perbandingan pemasukan, belanja, sisa, dan tingkat tabung per bulan.

Data contoh keluarga Indonesia dalam rupiah tersimpan lokal di browser — situs ini berjalan sepenuhnya offline, tanpa jaringan dan tanpa fetch eksternal.

## Menjalankan lokal

```sh
python3 -m http.server 8080 --directory app
# lalu buka http://localhost:8080
```

## Struktur

- `app/index.html` — kerangka halaman dan navigasi
- `app/style.css` — seluruh gaya (satu font sistem, tanpa font eksternal)
- `app/data.js` — data contoh: kategori, batas anggaran, transaksi, target tabungan
- `app/state.js` — state, hitungan, dan penyimpanan lokal
- `app/charts.js` — grafik donat dan batang (canvas vanilla)
- `app/ui.js` — semua tampilan halaman dan pengkabelan form
- `app/main.js` — router hash dan titik masuk
- `main.ts` — program penyerahan (menyalin `app/` + `screenshots/` dan menulis `dossier.json`)
- `screenshots/` — 4 render asli situs (3 desktop 1280×800, 1 ponsel 390×844)

## Lisensi

MIT — lihat [LICENSE](LICENSE).
