// DompetKeluarga — pages. Every control on every page does what it says:
// add/delete transactions, edit budgets, add to a savings goal, switch month,
// filter the transaction list. State persists in localStorage (see data.js).
import { CATEGORIES, HISTORY, MONTHS, catById, fmtDate, fmtRp, monthName, monthTotals, spendByCategory } from './data.js';
import { donut, hbars, trendBars } from './charts.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const $ = (sel, root = document) => root.querySelector(sel);

export function navActive(route) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
}

function statCard(label, value, sub, tone = '') {
  return `<div class="card stat ${tone}"><div class="label">${label}</div><div class="value">${value}</div><div class="sub">${sub}</div></div>`;
}

function txRow(t, deletable) {
  const c = catById(t.cat);
  const amt = t.kind === 'in'
    ? `<span class="amt-in">+${fmtRp(t.amount)}</span>`
    : `<span class="amt-out">−${fmtRp(t.amount)}</span>`;
  return `<tr>
    <td>${fmtDate(t.date)}</td>
    <td><span class="cat-dot" style="background:${c.color}"></span>${esc(t.note)}</td>
    <td>${esc(c.name)}</td>
    <td class="num">${amt}</td>
    ${deletable ? `<td><button class="danger" data-del="${t.id}">Hapus</button></td>` : ''}
  </tr>`;
}

function txTable(tx, deletable = false) {
  if (!tx.length) return '<p class="empty">Belum ada transaksi untuk pilihan ini.</p>';
  return `<div class="tbl-wrap"><table>
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th>${deletable ? '<th></th>' : ''}</tr></thead>
    <tbody>${tx.map((t) => txRow(t, deletable)).join('')}</tbody>
  </table></div>`;
}

// ---------- Beranda ----------
export function viewHome(state, save, rerender) {
  const m = state.month;
  const tot = monthTotals(state, m);
  const byCat = spendByCategory(state, m);
  const rows = CATEGORIES.filter((c) => c.kind === 'out')
    .map((c) => ({ label: c.name, value: byCat[c.id] || 0, color: c.color }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const top = rows[0];
  const recent = state.tx.filter((t) => t.date.startsWith(m)).slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const budgetTotal = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const pct = budgetTotal ? Math.round((tot.expense / budgetTotal) * 100) : 0;
  const savingsRate = tot.income ? Math.max(0, Math.round((tot.left / tot.income) * 100)) : 0;

  return `
  <h1>Beranda — ${esc(monthName(m))}</h1>
  <p class="lede">Keluarga Hartono, 4 orang, Jakarta. Pemasukan bulan ini ${fmtRp(tot.income)}, pengeluaran ${fmtRp(tot.expense)} — ${tot.left >= 0 ? `tersisa ${fmtRp(tot.left)} untuk ditabung` : `lebih ${fmtRp(-tot.left)} dari pemasukan`}.</p>
  <div class="grid cards-4">
    ${statCard('Pemasukan', fmtRp(tot.income), 'Gaji + usaha sampingan')}
    ${statCard('Pengeluaran', fmtRp(tot.expense), `${pct}% dari total anggaran`, pct > 100 ? 'bad' : '')}
    ${statCard('Sisa', fmtRp(Math.max(0, tot.left)), tot.left < 0 ? 'Pengeluaran melebihi pemasukan' : `${savingsRate}% pemasukan bisa ditabung`, tot.left < 0 ? 'bad' : 'good')}
    ${statCard('Total Anggaran', fmtRp(budgetTotal), '10 kategori pengeluaran')}
  </div>

  <div class="section grid cards-2">
    <section class="card">
      <h2>Pengeluaran per kategori</h2>
      ${rows.length ? hbars(rows.slice(0, 8)) : '<p class="empty">Belum ada pengeluaran bulan ini.</p>'}
      ${top ? `<p class="small muted">Terbesar: <strong>${esc(top.label)}</strong> — ${fmtRp(top.value)}.</p>` : ''}
    </section>
    <section class="card">
      <h2>Transaksi terbaru</h2>
      ${txTable(recent)}
      <p><a href="#/transaksi">Lihat semua transaksi →</a></p>
    </section>
  </div>

  <div class="section grid cards-2">
    <section class="card">
      <h2>Tambah transaksi cepat</h2>
      <form id="quick-add">
        <div class="row">
          <label class="f">Jenis
            <select name="kind"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select>
          </label>
          <label class="f">Kategori <select name="cat" id="quick-cat"></select></label>
        </div>
        <div class="row">
          <label class="f">Jumlah (Rp) <input name="amount" type="number" min="1000" step="500" value="50000" required></label>
          <label class="f">Tanggal <input name="date" type="date" value="2026-11-26" required></label>
        </div>
        <label class="f">Keterangan <input name="note" type="text" maxlength="80" placeholder="cth. Belanja sayur" required></label>
        <div class="btn-row"><button type="submit">Simpan transaksi</button><span class="small muted" id="quick-msg"></span></div>
      </form>
    </section>
    <section class="card">
      <h2>Anggaran bulan ini</h2>
      ${Object.entries(state.budgets).slice(0, 5).map(([id, b]) => {
        const spent = byCat[id] || 0;
        const p = b ? Math.min(100, Math.round((spent / b) * 100)) : 0;
        const c = catById(id);
        const cls = spent > b ? 'over' : p >= 80 ? 'warn' : '';
        return `<div style="margin-bottom:12px"><div class="bar-row"><span><span class="cat-dot" style="background:${c.color}"></span>${esc(c.name)}</span><span>${fmtRp(spent)} / ${fmtRp(b)}</span></div><div class="bar ${cls}"><i style="width:${p}%"></i></div></div>`;
      }).join('')}
      <p><a href="#/anggaran">Lihat semua anggaran →</a></p>
    </section>
  </div>`;
}

// ---------- Transaksi ----------
export function viewTransactions(state, save, rerender, filter) {
  const m = state.month;
  const cats = CATEGORIES.filter((c) => c.kind === 'out');
  const tx = state.tx.filter((t) => t.date.startsWith(m))
    .filter((t) => filter.kind === 'all' || t.kind === filter.kind)
    .filter((t) => filter.cat === 'all' || t.cat === filter.cat)
    .filter((t) => !filter.q || t.note.toLowerCase().includes(filter.q.toLowerCase()))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const tot = monthTotals(state, m);

  return `
  <h1>Transaksi — ${esc(monthName(m))}</h1>
  <p class="lede">${tx.length} transaksi tercatat. Pemasukan ${fmtRp(tot.income)} · pengeluaran ${fmtRp(tot.expense)}.</p>
  <div class="card">
    <div class="chip-row" role="group" aria-label="Filter jenis">
      ${[['all', 'Semua'], ['out', 'Pengeluaran'], ['in', 'Pemasukan']].map(([v, l]) =>
        `<button class="chip" data-f-kind="${v}" aria-pressed="${filter.kind === v}">${l}</button>`).join('')}
    </div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <label class="f">Kategori
        <select id="f-cat"><option value="all">Semua kategori</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}" ${filter.cat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
        </select>
      </label>
      <label class="f">Cari keterangan <input id="f-q" type="search" placeholder="cth. pasar" value="${esc(filter.q)}"></label>
    </div>
    ${txTable(tx, true)}
  </div>
  <div class="section card">
    <h2>Tambah transaksi</h2>
    <form id="tx-add">
      <div class="row">
        <label class="f">Jenis
          <select name="kind"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select>
        </label>
        <label class="f">Kategori <select name="cat" id="tx-cat"></select></label>
      </div>
      <div class="row">
        <label class="f">Jumlah (Rp) <input name="amount" type="number" min="1000" step="500" value="100000" required></label>
        <label class="f">Tanggal <input name="date" type="date" value="2026-11-26" required></label>
      </div>
      <label class="f">Keterangan <input name="note" type="text" maxlength="80" placeholder="cth. Bayar les piano" required></label>
      <div class="btn-row"><button type="submit">Simpan transaksi</button><span class="small muted" id="tx-msg"></span></div>
    </form>
  </div>`;
}

// ---------- Anggaran ----------
export function viewBudgets(state, save, rerender) {
  const byCat = spendByCategory(state, state.month);
  const budgetTotal = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const spentTotal = Object.values(byCat).reduce((s, v) => s + v, 0);
  const over = CATEGORIES.filter((c) => c.kind === 'out' && (byCat[c.id] || 0) > (state.budgets[c.id] || 0));

  return `
  <h1>Anggaran — ${esc(monthName(state.month))}</h1>
  <p class="lede">Total anggaran ${fmtRp(budgetTotal)}, terpakai ${fmtRp(spentTotal)} (${budgetTotal ? Math.round((spentTotal / budgetTotal) * 100) : 0}%). Ubah angka anggaran kapan saja — perubahan langsung tersimpan.</p>
  ${over.length ? `<p class="tip"><strong>Perhatian:</strong> ${over.map((c) => esc(c.name)).join(', ')} sudah melewati anggaran bulan ini.</p>` : `<p class="tip"><strong>Bagus:</strong> semua kategori masih dalam anggaran bulan ini.</p>`}
  <div class="section grid cards-2">
  ${CATEGORIES.filter((c) => c.kind === 'out').map((c) => {
    const b = state.budgets[c.id] || 0;
    const spent = byCat[c.id] || 0;
    const p = b ? Math.min(100, Math.round((spent / b) * 100)) : 0;
    const cls = spent > b ? 'over' : p >= 80 ? 'warn' : '';
    const pill = spent > b ? '<span class="pill over">Lewat anggaran</span>' : p >= 80 ? '<span class="pill warn">Hampir habis</span>' : '<span class="pill">Aman</span>';
    return `<section class="card">
      <div class="goal-head"><strong><span class="cat-dot" style="background:${c.color}"></span>${esc(c.name)}</strong>${pill}</div>
      <div class="bar ${cls}"><i style="width:${p}%"></i></div>
      <div class="bar-row"><span>${fmtRp(spent)} terpakai</span><span>${p}% dari ${fmtRp(b)}</span></div>
      <form class="budget-form" data-cat="${c.id}" style="margin-top:12px">
        <label class="f">Anggaran bulanan (Rp)
          <input type="number" name="budget" min="0" step="50000" value="${b}" required>
        </label>
        <button class="small-btn" type="submit">Simpan anggaran</button>
      </form>
    </section>`;
  }).join('')}
  </div>`;
}

// ---------- Tujuan ----------
export function viewGoals(state, save, rerender) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Tujuan Tabungan</h1>
  <p class="lede">Terkumpul ${fmtRp(totalSaved)} dari target ${fmtRp(totalTarget)} (${Math.round((totalSaved / totalTarget) * 100)}%). Menabung Rp 500.000 tiap bulan untuk Dana Darurat membuatnya penuh pada Mei 2028.</p>
  <div class="section grid cards-2">
  ${state.goals.map((g) => {
    const p = Math.min(100, Math.round((g.saved / g.target) * 100));
    const left = Math.max(0, g.target - g.saved);
    return `<section class="card">
      <div class="goal-head"><strong>${esc(g.name)}</strong><span class="pill">${p}%</span></div>
      <div class="bar"><i style="width:${p}%"></i></div>
      <div class="bar-row"><span>${fmtRp(g.saved)} terkumpul</span><span>target ${fmtRp(g.target)}</span></div>
      <p class="small muted">${esc(g.note)} Sisa ${fmtRp(left)} lagi.</p>
      <form class="goal-form" data-goal="${g.id}">
        <label class="f">Tambah tabungan (Rp)
          <input type="number" name="add" min="10000" step="10000" value="100000" required>
        </label>
        <button class="small-btn" type="submit">Tambah ke tabungan</button>
      </form>
    </section>`;
  }).join('')}
  </div>`;
}

// ---------- Laporan ----------
export function viewReport(state) {
  const m = state.month;
  const tot = monthTotals(state, m);
  const byCat = spendByCategory(state, m);
  const rows = CATEGORIES.filter((c) => c.kind === 'out')
    .map((c) => ({ label: c.name, value: byCat[c.id] || 0, color: c.color }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const trend = MONTHS.map((mo) => {
    const t = mo.id === '2026-11' ? tot : HISTORY[mo.id];
    return { label: mo.name.split(' ')[0], income: t.income, expense: t.expense };
  });
  const biggest = state.tx.filter((t) => t.kind === 'out' && t.date.startsWith(m))
    .sort((a, b) => b.amount - a.amount).slice(0, 5);
  const avgDaily = Math.round(tot.expense / 26);

  return `
  <h1>Laporan — ${esc(monthName(m))}</h1>
  <p class="lede">Ringkasan bulan berjalan (1–26 November 2026). Rata-rata pengeluaran harian ${fmtRp(avgDaily)}; pengeluaran terbesar bulan ini ${biggest.length ? `${esc(biggest[0].note)} (${fmtRp(biggest[0].amount)})` : '—'}.</p>
  <div class="grid cards-4">
    ${statCard('Pemasukan', fmtRp(tot.income), 'Nov 2026', 'good')}
    ${statCard('Pengeluaran', fmtRp(tot.expense), 'Nov 2026', 'bad')}
    ${statCard('Sisa', fmtRp(tot.left), 'Untuk tabungan & tujuan', tot.left >= 0 ? 'good' : 'bad')}
    ${statCard('Tingkat tabungan', (tot.income ? Math.max(0, Math.round((tot.left / tot.income) * 100)) : 0) + '%', 'Dari pemasukan')}
  </div>
  <div class="section grid cards-2">
    <section class="card">
      <h2>Tren 6 bulan — pemasukan vs pengeluaran</h2>
      ${trendBars(trend)}
      <div class="legend"><span><span class="cat-dot" style="background:#1e6b4a"></span>Pemasukan</span><span><span class="cat-dot" style="background:#b3372a"></span>Pengeluaran</span></div>
      <p class="small muted">Juni–Oktober dari catatan bulanan; November dari transaksi di atas.</p>
    </section>
    <section class="card">
      <h2>Porsi pengeluaran</h2>
      ${donut(rows, { center: fmtRp(tot.expense).replace('Rp ', 'Rp\u00a0'), centerSub: 'total belanja' })}
      <div class="legend">${rows.slice(0, 6).map((r) => `<span><span class="cat-dot" style="background:${r.color}"></span>${esc(r.label)}</span>`).join('')}</div>
    </section>
  </div>
  <div class="section grid cards-2">
    <section class="card">
      <h2>Pengeluaran per kategori</h2>
      <div class="tbl-wrap"><table>
        <thead><tr><th>Kategori</th><th class="num">Jumlah</th><th class="num">Porsi</th><th class="num">Anggaran</th></tr></thead>
        <tbody>${rows.map((r) => {
          const c = CATEGORIES.find((x) => x.name === r.label);
          const b = state.budgets[c.id] || 0;
          return `<tr><td><span class="cat-dot" style="background:${r.color}"></span>${esc(r.label)}</td><td class="num">${fmtRp(r.value)}</td><td class="num">${tot.expense ? Math.round((r.value / tot.expense) * 100) : 0}%</td><td class="num">${fmtRp(b)}</td></tr>`;
        }).join('')}</tbody>
      </table></div>
    </section>
    <section class="card">
      <h2>5 pengeluaran terbesar</h2>
      ${txTable(biggest)}
      <p class="small muted">Belanja Harian tetap yang terbesar — wajar untuk keluarga 4 orang — tapi Makan di Luar bisa ditekan: 4 kali makan di luar bulan ini menghabiskan ${fmtRp(rows.find((r) => r.label === 'Makan di Luar')?.value || 0)}.</p>
    </section>
  </div>`;
}

// ---------- Wiring: called after each render ----------
export function wirePage(app, state, save, rerender, route, filter) {
  const fillCats = (sel, kind) => {
    const el = $(sel, app);
    if (!el) return;
    el.innerHTML = CATEGORIES.filter((c) => c.kind === kind)
      .map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
  };
  const kindSel = (form) => form.querySelector('[name="kind"]');
  const bindAddForm = (formId, msgId) => {
    const form = document.getElementById(formId);
    if (!form) return;
    fillCats('#' + formId + ' [name="cat"]', 'out');
    kindSel(form).addEventListener('change', (e) => fillCats('#' + formId + ' [name="cat"]', e.target.value));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const amount = Number(fd.get('amount'));
      const note = String(fd.get('note')).trim();
      if (!amount || amount < 1000 || !note) return;
      state.tx.push({
        id: 'u' + Date.now().toString(36),
        date: String(fd.get('date')),
        kind: String(fd.get('kind')),
        cat: String(fd.get('cat')),
        note, amount,
      });
      save();
      const msg = document.getElementById(msgId);
      if (msg) msg.textContent = 'Tersimpan — dasbor dan laporan sudah diperbarui.';
      form.reset();
      setTimeout(rerender, 600);
    });
  };
  bindAddForm('quick-add', 'quick-msg');
  bindAddForm('tx-add', 'tx-msg');

  app.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tx = state.tx.filter((t) => t.id !== btn.dataset.del);
      save();
      rerender();
    });
  });

  app.querySelectorAll('[data-f-kind]').forEach((btn) => {
    btn.addEventListener('click', () => {
      filter.kind = btn.dataset.fKind;
      rerender();
    });
  });
  const fCat = $('#f-cat', app);
  if (fCat) fCat.addEventListener('change', () => { filter.cat = fCat.value; rerender(); });
  const fQ = $('#f-q', app);
  if (fQ) fQ.addEventListener('input', () => { filter.q = fQ.value; rerender(); });

  app.querySelectorAll('.budget-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = Number(new FormData(form).get('budget'));
      if (Number.isFinite(v) && v >= 0) {
        state.budgets[form.dataset.cat] = Math.round(v);
        save();
        rerender();
      }
    });
  });

  app.querySelectorAll('.goal-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = Number(new FormData(form).get('add'));
      const goal = state.goals.find((g) => g.id === form.dataset.goal);
      if (goal && Number.isFinite(v) && v > 0) {
        goal.saved = Math.min(goal.target, goal.saved + Math.round(v));
        save();
        rerender();
      }
    });
  });
}
