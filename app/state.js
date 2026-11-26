// State aplikasi: bulan aktif, data transaksi per bulan, dan penyimpanan lokal.
// Semua hitungan (total pemasukan, belanja per kategori, sisa, status batas)
// tinggal di sini supaya setiap tampilan memakai angka yang sama.

import { BUDGETS, CATEGORIES, SAMPLE, SAVINGS_GOALS, SAVINGS_TARGET } from './data.js';

const STORAGE_KEY = 'dompet-keluarga-v1';

export const state = {
  month: '2026-11',
  months: structuredClone(SAMPLE),
  goals: structuredClone(SAVINGS_GOALS),
  filterCategory: 'semua',
  editingId: null,
};

export function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && saved.months) state.months = saved.months;
    if (saved && saved.goals) state.goals = saved.goals;
    if (saved && saved.month) state.month = saved.month;
  } catch {
    // Penyimpanan lokal tidak tersedia: tetap pakai data contoh.
  }
}

export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      month: state.month,
      months: state.months,
      goals: state.goals,
    }));
  } catch {
    // Abaikan bila penyimpanan diblokir; aplikasi tetap berjalan.
  }
}

export function resetToSample() {
  state.months = structuredClone(SAMPLE);
  state.goals = structuredClone(SAVINGS_GOALS);
  save();
}

export function monthData(monthId) {
  return state.months[monthId] ?? { income: [], expenses: [] };
}

export function incomeTotal(monthId) {
  return monthData(monthId).income.reduce((sum, item) => sum + item.amount, 0);
}

export function expenseTotal(monthId) {
  return monthData(monthId).expenses.reduce((sum, item) => sum + item.amount, 0);
}

export function categoryTotals(monthId) {
  const totals = {};
  for (const category of CATEGORIES) totals[category.id] = 0;
  for (const item of monthData(monthId).expenses) {
    if (totals[item.category] !== undefined) totals[item.category] += item.amount;
  }
  return totals;
}

export function remaining(monthId) {
  return incomeTotal(monthId) - expenseTotal(monthId);
}

// Status satu kategori terhadap batasnya: 'aman' (<80%), 'hampir' (80-100%),
// 'lewat' (>100%). Dipakai pewarnaan bar, lencana, dan peringatan.
export function budgetStatus(categoryId, monthId) {
  const spent = categoryTotals(monthId)[categoryId] ?? 0;
  const limit = BUDGETS[categoryId];
  const percent = limit > 0 ? (spent / limit) * 100 : 0;
  const status = percent > 100 ? 'lewat' : percent >= 80 ? 'hampir' : 'aman';
  return { spent, limit, percent, status, left: limit - spent };
}

export function overBudgetList(monthId) {
  return CATEGORIES
    .map((category) => ({ category, ...budgetStatus(category.id, monthId) }))
    .filter((row) => row.status !== 'aman');
}

export function savingsProgress() {
  return state.goals.map((goal) => ({
    ...goal,
    percent: goal.target > 0 ? Math.min(100, (goal.saved / goal.target) * 100) : 0,
  }));
}

export function savingsTotal() {
  return state.goals.reduce((sum, goal) => sum + goal.saved, 0);
}

export function savingsTarget() {
  return SAVINGS_TARGET;
}

// --- Perubahan data (dipakai form tambah/edit dan tombol hapus) ---

export function addExpense({ date, category, label, amount }) {
  const monthId = date.slice(0, 7);
  if (!state.months[monthId]) state.months[monthId] = { income: [], expenses: [] };
  const item = {
    id: `u${Date.now().toString(36)}`,
    date,
    category,
    label: label.trim(),
    amount: Math.max(0, Math.round(amount)),
  };
  state.months[monthId].expenses.push(item);
  state.months[monthId].expenses.sort((a, b) => (a.date < b.date ? -1 : 1));
  save();
  return item;
}

export function updateExpense(id, { date, category, label, amount }) {
  for (const monthId of Object.keys(state.months)) {
    const index = state.months[monthId].expenses.findIndex((item) => item.id === id);
    if (index === -1) continue;
    const [item] = state.months[monthId].expenses.splice(index, 1);
    item.date = date;
    item.category = category;
    item.label = label.trim();
    item.amount = Math.max(0, Math.round(amount));
    const target = date.slice(0, 7);
    if (!state.months[target]) state.months[target] = { income: [], expenses: [] };
    state.months[target].expenses.push(item);
    state.months[target].expenses.sort((a, b) => (a.date < b.date ? -1 : 1));
    save();
    return item;
  }
  return null;
}

export function deleteExpense(id) {
  for (const monthId of Object.keys(state.months)) {
    const index = state.months[monthId].expenses.findIndex((item) => item.id === id);
    if (index !== -1) {
      state.months[monthId].expenses.splice(index, 1);
      save();
      return true;
    }
  }
  return false;
}

export function findExpense(id) {
  for (const monthId of Object.keys(state.months)) {
    const item = state.months[monthId].expenses.find((entry) => entry.id === id);
    if (item) return item;
  }
  return null;
}
