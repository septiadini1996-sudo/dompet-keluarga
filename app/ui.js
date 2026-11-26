// Tampilan (views): semua halaman dirender dari state yang sama — dasbor,
// daftar transaksi, anggaran per kategori, tabungan, dan laporan bulanan.
// Setiap nilai rupiah diformat dengan cara yang sama di semua halaman.

import { BUDGETS, CATEGORIES, MONTHS, SAVINGS_TARGET, TIPS } from './data.js';
import {
  addExpense, budgetStatus, categoryTotals, deleteExpense, expenseTotal,
  findExpense, incomeTotal, monthData, overBudgetList, remaining,
  resetToSample, savingsProgress, savingsTotal, state, updateExpense,
} from './state.js';
import { drawBars, drawDonut, formatShort } from './charts.js';

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function formatRupiah(amount) {
  return `Rp ${Number(amount).toLocaleString('id-ID')}`;
}

function formatDate(iso) {
  const [, month, day] = iso.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${day} ${names[month - 1]}`;
}

function monthLabel(monthId) {
  return (MONTHS.find((m) => m.id === monthId) ?? { label: monthId }).label;
}

function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[5];
}

function monthSwitcher() {
  const options = MONTHS.map(
    (m) => `<option value="${m.id}" ${m.id === state.month ? 'selected' : ''}>${m.label}</option>`,
  ).join('');
  return `<label class="month-switch">Bulan: <select id="month-select" aria-label="Pilih bulan">${options}</select></label>`;
}

function statusBadge(status, percent) {
  if (status === 'lewat') return `<span class="badge badge-danger">LEWAT ${Math.round(percent)}%</span>`;
  if (status === 'hampir') return `<span class="badge badge-warn">Hampir habis ${Math.round(percent)}%</span>`;
  return `<span class="badge badge-ok">Aman ${Math.round(percent)}%</span>`;
}

function budgetBarRow(category, status) {
  const width = Math.min(100, status.percent);
  const barClass = status.status === 'lewat' ? 'bar-over' : status.status === 'hampir' ? 'bar-warn' : 'bar-ok';
  return `<div class="budget-row">
    <div class="budget-head"><span class="dot" style="background:${category.color}"></span>
      <strong>${category.label}</strong> ${statusBadge(status.status, status.percent)}
      <span class="budget-numbers">${formatRupiah(status.spent)} / ${formatRupiah(status.limit)}</span></div>
    <div class="bar"><div class="${barClass}" style="width:${width}%"></div></div>
    <p class="budget-note">${status.status === 'lewat'
      ? `Melewati batas sebesar ${formatRupiah(status.spent - status.limit)}. Kurangi belanja kategori ini bulan depan.`
      : status.status === 'hampir'
        ? `Sisa ${formatRupiah(status.left)} lagi sebelum batas. Hati-hati di sisa bulan ini.`
        : `Masih sisa ${formatRupiah(status.left)} dari batas bulan ini.`}</p>
  </div>`;
}

function transactionRows(expenses) {
  return expenses.map((item) => {
    const category = categoryById(item.category);
    return `<tr>
      <td>${formatDate(item.date)}</td>
      <td><span class="dot" style="background:${category.color}"></span> ${escapeHtml(item.label)}</td>
      <td>${category.label}</td>
      <td class="num">−${formatRupiah(item.amount)}</td>
      <td class="actions">
        <button class="btn-small" data-edit="${item.id}">Ubah</button>
        <button class="btn-small btn-danger-outline" data-delete="${item.id}">Hapus</button>
      </td>
    </tr>`;
  }).join('');
}

// ---------------- Dasbor ----------------

export function renderDashboard() {
  const monthId = state.month;
  const income = incomeTotal(monthId);
  const spent = expenseTotal(monthId);
  const left = remaining(monthId);
  const totals = categoryTotals(monthId);
  const alerts = overBudgetList(monthId);
  const goals = savingsProgress();
  const recent = [...monthData(monthId).expenses]
    .sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);
  const donutRows = CATEGORIES.map((c) => ({ label: c.label, value: totals[c.id], color: c.color }));
  const barMonths = MONTHS.map((m) => ({
    label: m.label.split(' ')[0],
    income: incomeTotal(m.id),
    spent: expenseTotal(m.id),
  }));

  return `<section class="hero">
    <div>
      <h1>Anggaran Keluarga Santoso</h1>
      <p class="subtitle">Uang masuk, uang keluar, dan tabungan keluarga — tercatat rapi tiap bulan, tanpa aplikasi berbayar.</p>
      <p class="hero-meta">Anggota: Ayah · Ibu · 2 anak &nbsp;·&nbsp; Yogyakarta &nbsp;·&nbsp; ${monthLabel(monthId)}</p>
    </div>
    ${monthSwitcher()}
  </section>

  <section class="cards" aria-label="Ringkasan bulan ini">
    <article class="card card-income"><span class="card-label">Pemasukan</span><strong class="card-value">${formatRupiah(income)}</strong><span class="card-sub">Gaji Rp 8.500.000 + jualan online</span></article>
    <article class="card card-spent"><span class="card-label">Pengeluaran</span><strong class="card-value">${formatRupiah(spent)}</strong><span class="card-sub">${monthData(monthId).expenses.length} transaksi tercatat</span></article>
    <article class="card card-left"><span class="card-label">Sisa Budget</span><strong class="card-value">${formatRupiah(left)}</strong><span class="card-sub">Target tabungan bulan ini ${formatRupiah(SAVINGS_TARGET)}</span></article>
    <article class="card card-save"><span class="card-label">Total Tabungan</span><strong class="card-value">${formatRupiah(savingsTotal())}</strong><span class="card-sub">3 tujuan tabungan berjalan</span></article>
  </section>

  ${alerts.length ? `<section class="alerts" role="alert">
    <h2>⚠ Peringatan Anggaran</h2>
    <ul>${alerts.map((row) => `<li><strong>${row.category.label}</strong> sudah ${Math.round(row.percent)}% dari batas ${formatRupiah(row.limit)} — terpakai ${formatRupiah(row.spent)}${row.status === 'lewat' ? `, lewat ${formatRupiah(row.spent - row.limit)}` : ''}.</li>`).join('')}</ul>
  </section>` : ''}

  <section class="grid-2">
    <article class="panel">
      <h2>Belanja per Kategori</h2>
      <p class="panel-sub">Donat: dari mana uang keluar paling banyak bulan ini.</p>
      <canvas id="chart-donut" aria-label="Grafik donat belanja per kategori"></canvas>
      <ul class="legend">${donutRows.map((row) => `<li><span class="dot" style="background:${row.color}"></span>${row.label}<strong>${formatShort(row.value)}</strong></li>`).join('')}</ul>
    </article>
    <article class="panel">
      <h2>Pemasukan vs Belanja</h2>
      <p class="panel-sub">Batang: tiga bulan terakhir, pemasukan selalu di atas belanja.</p>
      <canvas id="chart-bars" aria-label="Grafik batang pemasukan dan belanja per bulan"></canvas>
      <p class="legend-line"><span class="swatch swatch-income"></span> Pemasukan &nbsp; <span class="swatch swatch-spent"></span> Belanja</p>
    </article>
  </section>

  <section class="grid-2">
    <article class="panel">
      <h2>Anggaran per Kategori</h2>
      <p class="panel-sub">Bar: seberapa jauh tiap kategori memakai batasnya. <a href="#/anggaran">Lihat semua anggaran →</a></p>
      ${CATEGORIES.map((c) => budgetBarRow(c, budgetStatus(c.id, monthId))).join('')}
    </article>
    <article class="panel">
      <h2>Transaksi Terakhir</h2>
      <p class="panel-sub">8 transaksi terbaru bulan ini. <a href="#/transaksi">Lihat &amp; kelola semua →</a></p>
      <table class="table"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead>
      <tbody>${transactionRows(recent)}</tbody></table>
      <p class="panel-actions"><a class="btn" href="#/transaksi">+ Tambah Transaksi</a></p>
    </article>
  </section>

  <section class="grid-2">
    <article class="panel">
      <h2>Target Tabungan</h2>
      <p class="panel-sub">Tabungan bulan ini ${formatRupiah(SAVINGS_TARGET)} dari sisa ${formatRupiah(left)}. <a href="#/tabungan">Kelola tabungan →</a></p>
      ${goals.map((goal) => `<div class="goal-row">
        <div class="goal-head"><strong>${escapeHtml(goal.name)}</strong><span>${formatRupiah(goal.saved)} / ${formatRupiah(goal.target)} · ${Math.round(goal.percent)}%</span></div>
        <div class="bar"><div class="bar-save" style="width:${goal.percent}%"></div></div>
      </div>`).join('')}
    </article>
    <article class="panel tip-panel">
      <h2>💡 Tips Hemat Bulan Ini</h2>
      <p>${escapeHtml(TIPS[monthId] ?? '')}</p>
      <p class="tip-foot">Sisa bebas setelah tabungan: <strong>${formatRupiah(left - SAVINGS_TARGET)}</strong>. Aman untuk dana tak terduga.</p>
    </article>
  </section>`;
}

export function afterDashboardRender() {
  const totals = categoryTotals(state.month);
  const donut = document.getElementById('chart-donut');
  if (donut) drawDonut(donut, CATEGORIES.map((c) => ({ label: c.label, value: totals[c.id], color: c.color })));
  const bars = document.getElementById('chart-bars');
  if (bars) {
    drawBars(bars, MONTHS.map((m) => ({
      label: m.label.split(' ')[0],
      income: incomeTotal(m.id),
      spent: expenseTotal(m.id),
    })));
  }
}

// ---------------- Transaksi ----------------

function expenseForm(editing) {
  const item = editing ? findExpense(editing) : null;
  const date = item?.date ?? `${state.month}-26`;
  const options = CATEGORIES.map(
    (c) => `<option value="${c.id}" ${item?.category === c.id ? 'selected' : ''}>${c.label}</option>`,
  ).join('');
  return `<form id="expense-form" class="form-panel">
    <h2>${item ? 'Ubah Transaksi' : 'Tambah Transaksi Baru'}</h2>
    <div class="form-grid">
      <label>Tanggal<input type="date" name="date" value="${date}" required></label>
      <label>Kategori<select name="category">${options}</select></label>
      <label>Keterangan<input type="text" name="label" value="${item ? escapeHtml(item.label) : ''}" placeholder="cth: Belanja pasar pagi" required maxlength="80"></label>
      <label>Jumlah (Rp)<input type="number" name="amount" value="${item?.amount ?? ''}" placeholder="150000" min="0" step="1000" required></label>
    </div>
    <p class="form-actions">
      <button class="btn" type="submit">${item ? 'Simpan Perubahan' : 'Simpan Transaksi'}</button>
      ${item ? '<button class="btn btn-ghost" type="button" id="cancel-edit">Batal</button>' : ''}
    </p>
    <p class="form-note">Transaksi tersimpan di browser ini saja (penyimpanan lokal) — tidak dikirim ke mana pun.</p>
  </form>`;
}

export function renderTransactions() {
  const monthId = state.month;
  const all = [...monthData(monthId).expenses].sort((a, b) => (a.date < b.date ? 1 : -1));
  const filtered = state.filterCategory === 'semua'
    ? all
    : all.filter((item) => item.category === state.filterCategory);
  const spent = expenseTotal(monthId);
  const filterOptions = ['semua', ...CATEGORIES.map((c) => c.id)].map(
    (id) => `<option value="${id}" ${state.filterCategory === id ? 'selected' : ''}>${id === 'semua' ? 'Semua kategori' : categoryById(id).label}</option>`,
  ).join('');
  return `<section class="page-head">
    <div><h1>Transaksi — ${monthLabel(monthId)}</h1>
    <p class="subtitle">${filtered.length} transaksi ditampilkan · total belanja ${formatRupiah(spent)} dari pemasukan ${formatRupiah(incomeTotal(monthId))}.</p></div>
    ${monthSwitcher()}
  </section>
  ${expenseForm(state.editingId)}
  <section class="panel">
    <div class="filter-row">
      <label>Filter kategori: <select id="filter-category">${filterOptions}</select></label>
      <button class="btn btn-ghost" id="reset-sample" type="button">Kembalikan Data Contoh</button>
    </div>
    <table class="table"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th>Aksi</th></tr></thead>
    <tbody>${filtered.length ? transactionRows(filtered) : '<tr><td colspan="5">Belum ada transaksi untuk filter ini.</td></tr>'}</tbody></table>
  </section>`;
}

// ---------------- Anggaran ----------------

export function renderBudget() {
  const monthId = state.month;
  const totalLimit = CATEGORIES.reduce((sum, c) => sum + BUDGETS[c.id], 0);
  const spent = expenseTotal(monthId);
  return `<section class="page-head">
    <div><h1>Anggaran Bulanan — ${monthLabel(monthId)}</h1>
    <p class="subtitle">Total batas belanja ${formatRupiah(totalLimit)} · terpakai ${formatRupiah(spent)} (${Math.round((spent / totalLimit) * 100)}%) · sisa batas ${formatRupiah(totalLimit - spent)}.</p></div>
    ${monthSwitcher()}
  </section>
  <section class="panel">
    <h2>Batas per Kategori</h2>
    <p class="panel-sub">Atur batas di awal bulan, lalu pantau tiap kategori. Yang melewati batas ditandai merah.</p>
    ${CATEGORIES.map((c) => budgetBarRow(c, budgetStatus(c.id, monthId))).join('')}
  </section>
  <section class="panel">
    <h2>Cara Membaca Anggaran Ini</h2>
    <ul class="read-list">
      <li><strong>Aman (hijau)</strong> — pemakaian di bawah 80% batas. Masih longgar.</li>
      <li><strong>Hampir habis (kuning)</strong> — pemakaian 80–100%. Tahan belanja kategori ini sampai gajian berikutnya.</li>
      <li><strong>Lewat (merah)</strong> — pemakaian di atas 100%. Ambil dari sisa kategori lain atau kurangi bulan depan.</li>
      <li>Batas total ${formatRupiah(totalLimit)} disusun dari pemasukan ${formatRupiah(incomeTotal(monthId))} dikurangi target tabungan ${formatRupiah(SAVINGS_TARGET)} dan cadangan ${formatRupiah(incomeTotal(monthId) - totalLimit - SAVINGS_TARGET)}.</li>
    </ul>
  </section>`;
}

// ---------------- Tabungan ----------------

export function renderSavings() {
  const goals = savingsProgress();
  const total = savingsTotal();
  const targetTotal = goals.reduce((sum, g) => sum + g.target, 0);
  return `<section class="page-head">
    <div><h1>Target Tabungan</h1>
    <p class="subtitle">Terkumpul ${formatRupiah(total)} dari total target ${formatRupiah(targetTotal)} (${Math.round((total / targetTotal) * 100)}%). Tabungan bulan ini: ${formatRupiah(SAVINGS_TARGET)}.</p></div>
    ${monthSwitcher()}
  </section>
  <section class="grid-2">
    ${goals.map((goal) => `<article class="panel goal-card">
      <h2>${escapeHtml(goal.name)}</h2>
      <p class="goal-big">${formatRupiah(goal.saved)}</p>
      <p class="panel-sub">dari target ${formatRupiah(goal.target)} · ${Math.round(goal.percent)}% tercapai · kurang ${formatRupiah(goal.target - goal.saved)}</p>
      <div class="bar bar-tall"><div class="bar-save" style="width:${goal.percent}%"></div></div>
      <p>${escapeHtml(goal.note)}</p>
      <p class="goal-eta">Dengan tabungan ${formatRupiah(SAVINGS_TARGET)} per bulan, target ini tercapai sekitar ${Math.max(1, Math.ceil((goal.target - goal.saved) / SAVINGS_TARGET))} bulan lagi.</p>
    </article>`).join('')}
  </section>
  <section class="panel">
    <h2>Aturan Tabungan Keluarga</h2>
    <ul class="read-list">
      <li>Tabungan dipisah di awal gajian, bukan dari sisa belanja — ${formatRupiah(SAVINGS_TARGET)} langsung masuk rekening tabungan tiap tanggal 1.</li>
      <li>Dana Darurat diisi dulu sampai ${formatRupiah(10000000)} sebelum menambah target liburan.</li>
      <li>Tabungan tidak dipakai untuk belanja bulanan; kalau terpaksa, dicatat sebagai pinjaman yang dikembalikan bulan depan.</li>
    </ul>
  </section>`;
}

// ---------------- Laporan ----------------

export function renderReport() {
  const rows = MONTHS.map((m) => {
    const income = incomeTotal(m.id);
    const spent = expenseTotal(m.id);
    const left = income - spent;
    const totals = categoryTotals(m.id);
    const top = [...CATEGORIES].sort((a, b) => totals[b.id] - totals[a.id])[0];
    return `<tr>
      <td><strong>${m.label}</strong></td>
      <td class="num">${formatRupiah(income)}</td>
      <td class="num">${formatRupiah(spent)}</td>
      <td class="num">${formatRupiah(left)}</td>
      <td>${top.label} (${formatRupiah(totals[top.id])})</td>
      <td class="num">${Math.round((left / income) * 100)}%</td>
    </tr>`;
  }).join('');
  const monthId = state.month;
  const totals = categoryTotals(monthId);
  return `<section class="page-head">
    <div><h1>Laporan Bulanan</h1>
    <p class="subtitle">Perbandingan tiga bulan terakhir: pemasukan, belanja, sisa, dan kategori terbesar tiap bulan.</p></div>
    ${monthSwitcher()}
  </section>
  <section class="panel">
    <h2>Ringkasan per Bulan</h2>
    <table class="table"><thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Belanja</th><th class="num">Sisa</th><th>Kategori Terbesar</th><th class="num">Tingkat Tabung</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <p class="panel-sub">Tingkat tabung = sisa dibagi pemasukan. Keluarga Santoso menabung 35–43% dari pemasukan tiap bulan.</p>
  </section>
  <section class="panel">
    <h2>Rincian ${monthLabel(monthId)}</h2>
    <p class="panel-sub">Pemasukan ${formatRupiah(incomeTotal(monthId))} · belanja ${formatRupiah(expenseTotal(monthId))} · sisa ${formatRupiah(remaining(monthId))}.</p>
    <table class="table"><thead><tr><th>Kategori</th><th class="num">Terpakai</th><th class="num">Batas</th><th class="num">Sisa Batas</th><th>Status</th></tr></thead>
    <tbody>${CATEGORIES.map((c) => {
      const s = budgetStatus(c.id, monthId);
      return `<tr><td><span class="dot" style="background:${c.color}"></span> ${c.label}</td><td class="num">${formatRupiah(s.spent)}</td><td class="num">${formatRupiah(s.limit)}</td><td class="num">${formatRupiah(s.left)}</td><td>${statusBadge(s.status, s.percent)}</td></tr>`;
    }).join('')}</tbody></table>
    <p class="panel-actions"><a class="btn" href="#/transaksi">Kelola Transaksi</a> <a class="btn btn-ghost" href="#/anggaran">Lihat Anggaran</a></p>
  </section>`;
}

// ---------------- Pengkabelan peristiwa ----------------

export function bindEvents(app, rerender) {
  const monthSelect = document.getElementById('month-select');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      state.month = monthSelect.value;
      state.editingId = null;
      rerender();
    });
  }
  const form = document.getElementById('expense-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        date: String(data.get('date')),
        category: String(data.get('category')),
        label: String(data.get('label')),
        amount: Number(data.get('amount')),
      };
      if (!payload.label || !(payload.amount > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(payload.date)) return;
      if (state.editingId) updateExpense(state.editingId, payload);
      else addExpense(payload);
      state.editingId = null;
      state.month = payload.date.slice(0, 7);
      rerender();
    });
    const cancel = document.getElementById('cancel-edit');
    if (cancel) cancel.addEventListener('click', () => { state.editingId = null; rerender(); });
  }
  const filter = document.getElementById('filter-category');
  if (filter) filter.addEventListener('change', () => { state.filterCategory = filter.value; rerender(); });
  const reset = document.getElementById('reset-sample');
  if (reset) reset.addEventListener('click', () => { resetToSample(); state.editingId = null; rerender(); });
  app.querySelectorAll('[data-edit]').forEach((button) => {
    button.addEventListener('click', () => {
      state.editingId = button.getAttribute('data-edit');
      const item = findExpense(state.editingId);
      if (item) state.month = item.date.slice(0, 7);
      if (!location.hash.startsWith('#/transaksi')) {
        location.hash = '#/transaksi';
        return; // render ulang terjadi lewat hashchange, form sudah terisi
      }
      rerender();
      document.getElementById('expense-form')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
  app.querySelectorAll('[data-delete]').forEach((button) => {
    button.addEventListener('click', () => {
      if (window.confirm('Hapus transaksi ini?')) {
        deleteExpense(button.getAttribute('data-delete'));
        rerender();
      }
    });
  });
}
