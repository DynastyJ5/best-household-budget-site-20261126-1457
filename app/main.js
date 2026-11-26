// DompetKeluarga — bootstrap: month picker, hash router, render loop.
import { MONTHS, loadState, resetState, saveState } from './data.js';
import { navActive, viewBudgets, viewGoals, viewHome, viewReport, viewTransactions, wirePage } from './views.js';

let state = loadState();
const filter = { kind: 'all', cat: 'all', q: '' };
const app = document.getElementById('app');
const monthSel = document.getElementById('month');

monthSel.innerHTML = MONTHS.map((m) => `<option value="${m.id}">${m.name}</option>`).join('');
monthSel.value = state.month;
monthSel.addEventListener('change', () => {
  state.month = monthSel.value;
  saveState(state);
  render();
});

function save() { saveState(state); }

function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transaksi')) return 'transaksi';
  if (hash.startsWith('#/anggaran')) return 'anggaran';
  if (hash.startsWith('#/tujuan')) return 'tujuan';
  if (hash.startsWith('#/laporan')) return 'laporan';
  return 'home';
}

function render() {
  const r = route();
  navActive(r);
  monthSel.value = state.month;
  if (r === 'transaksi') app.innerHTML = viewTransactions(state, save, render, filter);
  else if (r === 'anggaran') app.innerHTML = viewBudgets(state, save, render);
  else if (r === 'tujuan') app.innerHTML = viewGoals(state, save, render);
  else if (r === 'laporan') app.innerHTML = viewReport(state);
  else app.innerHTML = viewHome(state, save, render);
  wirePage(app, state, save, render, r, filter);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);

// Reset to the example figures, from the footer.
const foot = document.querySelector('.foot .wrap');
const resetBtn = document.createElement('button');
resetBtn.className = 'ghost small-btn';
resetBtn.textContent = 'Kembalikan data contoh';
resetBtn.addEventListener('click', () => {
  state = resetState();
  monthSel.value = state.month;
  render();
});
foot.appendChild(resetBtn);

render();
