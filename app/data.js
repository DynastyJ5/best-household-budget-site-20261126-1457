// DompetKeluarga — data for the Hartono household (fictional example figures, November 2026).
// Everything lives in this file + localStorage; nothing is fetched from the network.
export const STORE_KEY = 'dompetkeluarga-v1';

export const CATEGORIES = [
  { id: 'belanja',   name: 'Belanja Harian',     color: '#1e6b4a', kind: 'out' },
  { id: 'makan',     name: 'Makan di Luar',      color: '#dd8f1f', kind: 'out' },
  { id: 'transport', name: 'Transportasi',       color: '#2f6f8f', kind: 'out' },
  { id: 'tagihan',   name: 'Tagihan & Utilitas', color: '#7a5ea8', kind: 'out' },
  { id: 'rumah',     name: 'Rumah Tangga',       color: '#8a6d3b', kind: 'out' },
  { id: 'kesehatan', name: 'Kesehatan',          color: '#b3372a', kind: 'out' },
  { id: 'pendidikan',name: 'Pendidikan',         color: '#3d7a5c', kind: 'out' },
  { id: 'hiburan',   name: 'Hiburan',            color: '#c25e8a', kind: 'out' },
  { id: 'pakaian',   name: 'Pakaian',            color: '#5b7a8a', kind: 'out' },
  { id: 'lainnya',   name: 'Lainnya',            color: '#8a8a7a', kind: 'out' },
  { id: 'gaji',      name: 'Gaji',               color: '#1e6b4a', kind: 'in' },
  { id: 'usaha',     name: 'Usaha Sampingan',    color: '#2f6f8f', kind: 'in' },
  { id: 'lain-masuk',name: 'Pemasukan Lain',     color: '#8a8a7a', kind: 'in' },
];

export const MONTHS = [
  { id: '2026-06', name: 'Juni 2026' },
  { id: '2026-07', name: 'Juli 2026' },
  { id: '2026-08', name: 'Agustus 2026' },
  { id: '2026-09', name: 'September 2026' },
  { id: '2026-10', name: 'Oktober 2026' },
  { id: '2026-11', name: 'November 2026' },
];

// Monthly totals for the past five months, so the report page has a real trend.
export const HISTORY = {
  '2026-06': { income: 14800000, expense: 10250000 },
  '2026-07': { income: 14900000, expense: 11400000 },
  '2026-08': { income: 15200000, expense: 9870000 },
  '2026-09': { income: 14800000, expense: 10850000 },
  '2026-10': { income: 15400000, expense: 11120000 },
};

export const SEED_BUDGETS = {
  belanja: 3200000, makan: 900000, transport: 1200000, tagihan: 1450000,
  rumah: 600000, kesehatan: 500000, pendidikan: 1100000, hiburan: 450000,
  pakaian: 300000, lainnya: 250000,
};

export const SEED_GOALS = [
  { id: 'darurat',  name: 'Dana Darurat',     target: 30000000, saved: 18500000, note: 'Enam bulan pengeluaran pokok, di deposito.' },
  { id: 'liburan',  name: 'Liburan Keluarga', target: 8000000,  saved: 3200000,  note: 'Yogyakarta, libur sekolah Desember.' },
  { id: 'rumah-dp', name: 'DP Rumah',        target: 150000000, saved: 42000000, note: 'Target akad kredit awal 2028.' },
  { id: 'sekolah',  name: 'Pendidikan Anak', target: 25000000, saved: 9750000,  note: 'Biaya masuk SMP Nara, tahun ajaran baru.' },
];

// Transactions for November 2026 (1–26 Nov). id, date, kind, category, note, amount (Rp).
export const SEED_TX = [
  { id: 't01', date: '2026-11-01', kind: 'out', cat: 'belanja',    note: 'Belanja mingguan — pasar & supermarket', amount: 486000 },
  { id: 't02', date: '2026-11-01', kind: 'out', cat: 'tagihan',    note: 'Listrik PLN (token)',                    amount: 350000 },
  { id: 't03', date: '2026-11-02', kind: 'out', cat: 'transport', note: 'Bensin motor — Pertamina',              amount: 120000 },
  { id: 't04', date: '2026-11-02', kind: 'out', cat: 'makan',      note: 'Makan siang keluarga — warteg',         amount: 87000 },
  { id: 't05', date: '2026-11-03', kind: 'out', cat: 'pendidikan',note: 'Les matematika Nara',                   amount: 400000 },
  { id: 't06', date: '2026-11-04', kind: 'out', cat: 'belanja',    note: 'Sayur & buah — tukang sayur',           amount: 142000 },
  { id: 't07', date: '2026-11-05', kind: 'in',  cat: 'gaji',       note: 'Gaji November — PT Cakra Media',        amount: 12500000 },
  { id: 't08', date: '2026-11-05', kind: 'out', cat: 'tagihan',    note: 'Internet rumah (Indihome)',             amount: 345000 },
  { id: 't09', date: '2026-11-06', kind: 'out', cat: 'rumah',      note: 'Sabun, detergen, tisu',                amount: 186000 },
  { id: 't10', date: '2026-11-07', kind: 'out', cat: 'hiburan',    note: 'Bioskop — 2 tiket + popcorn',           amount: 175000 },
  { id: 't11', date: '2026-11-08', kind: 'out', cat: 'belanja',    note: 'Belanja mingguan — supermarket',        amount: 512000 },
  { id: 't12', date: '2026-11-08', kind: 'out', cat: 'makan',      note: 'Makan malam — resto ayam geprek',       amount: 132000 },
  { id: 't13', date: '2026-11-09', kind: 'out', cat: 'transport', note: 'Tol + parkir kantor',                   amount: 95000 },
  { id: 't14', date: '2026-11-10', kind: 'out', cat: 'kesehatan', note: 'Periksa gigi Nara — klinik',            amount: 250000 },
  { id: 't15', date: '2026-11-11', kind: 'out', cat: 'belanja',    note: 'Beras 10 kg + minyak goreng',          amount: 168000 },
  { id: 't16', date: '2026-11-12', kind: 'in',  cat: 'usaha',      note: 'Jualan kue — pesanan arisan',           amount: 2300000 },
  { id: 't17', date: '2026-11-12', kind: 'out', cat: 'tagihan',    note: 'Air PDAM',                             amount: 128000 },
  { id: 't18', date: '2026-11-13', kind: 'out', cat: 'pakaian',    note: 'Seragam sekolah Nara (2 stel)',         amount: 275000 },
  { id: 't19', date: '2026-11-14', kind: 'out', cat: 'makan',      note: 'Sarapan — bubur & kopi',               amount: 54000 },
  { id: 't20', date: '2026-11-15', kind: 'out', cat: 'belanja',    note: 'Belanja mingguan — pasar',              amount: 498000 },
  { id: 't21', date: '2026-11-16', kind: 'out', cat: 'transport', note: 'Servis motor berkala',                 amount: 210000 },
  { id: 't22', date: '2026-11-17', kind: 'out', cat: 'pendidikan',note: 'Buku & alat tulis Nara',                amount: 186000 },
  { id: 't23', date: '2026-11-18', kind: 'out', cat: 'tagihan',    note: 'Iuran RT + keamanan',                  amount: 150000 },
  { id: 't24', date: '2026-11-19', kind: 'out', cat: 'belanja',    note: 'Daging & ayam — tukang daging',         amount: 224000 },
  { id: 't25', date: '2026-11-20', kind: 'out', cat: 'hiburan',    note: 'Langganan streaming (bulanan)',         amount: 149000 },
  { id: 't26', date: '2026-11-21', kind: 'out', cat: 'makan',      note: 'Makan siang — soto + es teh',           amount: 96000 },
  { id: 't27', date: '2026-11-22', kind: 'out', cat: 'belanja',    note: 'Belanja mingguan — supermarket',        amount: 531000 },
  { id: 't28', date: '2026-11-23', kind: 'out', cat: 'transport', note: 'Bensin mobil — Pertamina',              amount: 300000 },
  { id: 't29', date: '2026-11-24', kind: 'out', cat: 'kesehatan', note: 'Vitamin & obat flu',                    amount: 87000 },
  { id: 't30', date: '2026-11-25', kind: 'out', cat: 'rumah',      note: 'Perbaiki keran bocor — tukang',         amount: 125000 },
  { id: 't31', date: '2026-11-26', kind: 'out', cat: 'lainnya',    note: 'Kado ulang tahun Ibu',                 amount: 200000 },
];

export function seedState() {
  return {
    month: '2026-11',
    tx: SEED_TX.map((t) => ({ ...t })),
    budgets: { ...SEED_BUDGETS },
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.tx) || typeof parsed.budgets !== 'object' || !Array.isArray(parsed.goals)) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* storage full or blocked: in-memory only */ }
}

export function resetState() {
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

export const fmtRp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${d} ${names[m - 1]} ${y}`;
};
export const catById = (id) => CATEGORIES.find((c) => c.id === id) || { name: id, color: '#888' };
export const monthName = (id) => (MONTHS.find((m) => m.id === id) || { name: id }).name;

export function monthTotals(state, monthId) {
  let income = 0, expense = 0;
  for (const t of state.tx) {
    if (!t.date.startsWith(monthId)) continue;
    if (t.kind === 'in') income += t.amount; else expense += t.amount;
  }
  if (monthId !== '2026-11' && HISTORY[monthId]) {
    income = HISTORY[monthId].income;
    expense = HISTORY[monthId].expense;
  }
  return { income, expense, left: income - expense };
}

export function spendByCategory(state, monthId) {
  const out = {};
  for (const t of state.tx) {
    if (t.kind !== 'out' || !t.date.startsWith(monthId)) continue;
    out[t.cat] = (out[t.cat] || 0) + t.amount;
  }
  return out;
}
