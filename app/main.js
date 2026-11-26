// Router dan titik masuk Dompet Keluarga. Rute hash:
//   #/            Dasbor
//   #/transaksi   Daftar + tambah/ubah/hapus transaksi
//   #/anggaran    Batas anggaran per kategori
//   #/tabungan    Target tabungan
//   #/laporan     Laporan per bulan
// window.__shotReady menandai halaman selesai dirender (dipakai skrip screenshot).

import { loadSaved } from './state.js';
import {
  afterDashboardRender, bindEvents, renderBudget, renderDashboard,
  renderReport, renderSavings, renderTransactions,
} from './ui.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

function currentRoute() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transaksi')) return 'transaksi';
  if (hash.startsWith('#/anggaran')) return 'anggaran';
  if (hash.startsWith('#/tabungan')) return 'tabungan';
  if (hash.startsWith('#/laporan')) return 'laporan';
  return 'dasbor';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  let html = '';
  let after = null;
  if (route === 'transaksi') html = renderTransactions();
  else if (route === 'anggaran') html = renderBudget();
  else if (route === 'tabungan') html = renderSavings();
  else if (route === 'laporan') html = renderReport();
  else { html = renderDashboard(); after = afterDashboardRender; }
  app.innerHTML = html;
  for (const link of navLinks) {
    const target = link.getAttribute('href');
    const linkRoute = target === '#/' ? 'dasbor' : target.slice(2);
    link.classList.toggle('active', linkRoute === route);
    if (linkRoute === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  bindEvents(app, render);
  if (after) after();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

loadSaved();
window.addEventListener('hashchange', render);
render();
