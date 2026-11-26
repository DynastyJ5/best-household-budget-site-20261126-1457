// DompetKeluarga — hand-drawn SVG charts, no libraries.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtShort = (n) => {
  if (n >= 1e6) return (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1e3) return Math.round(n / 1e3) + ' rb';
  return String(Math.round(n));
};

// Horizontal bars: [{label, value, color}] — biggest bar fills the width.
export function hbars(rows, opts = {}) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  const W = 640, rowH = opts.rowH || 34, labelW = opts.labelW || 140;
  const H = rows.length * rowH + 8;
  const parts = [`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang">`];
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, ((W - labelW - 110) * r.value) / max);
    parts.push(
      `<text x="0" y="${y + 15}" font-size="13" fill="#22312a">${esc(r.label)}</text>`,
      `<rect x="${labelW}" y="${y + 4}" width="${w}" height="16" rx="4" fill="${r.color}"/>`,
      `<text x="${labelW + w + 8}" y="${y + 17}" font-size="12" fill="#5c6f64">${fmtShort(r.value)}</text>`,
    );
  });
  parts.push('</svg>');
  return parts.join('');
}

// Donut: [{label, value, color}].
export function donut(rows, opts = {}) {
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const R = 70, C = 2 * Math.PI * R, cx = 90, cy = 90;
  let offset = 0;
  const arcs = rows.map((r) => {
    const frac = r.value / total;
    const dash = frac * C;
    const el = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${r.color}" stroke-width="26" stroke-dasharray="${dash.toFixed(1)} ${(C - dash).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"/>`;
    offset += dash;
    return el;
  }).join('');
  const center = opts.center || '';
  return `<svg class="chart" viewBox="0 0 180 180" style="max-width:200px;margin:0 auto" role="img" aria-label="Grafik donat">
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#eee7d3" stroke-width="26"/>
    ${arcs}
    <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="700" fill="#22312a">${esc(center)}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5c6f64">${esc(opts.centerSub || '')}</text>
  </svg>`;
}

// Grouped bars (income vs expense) over months: [{label, income, expense}].
export function trendBars(rows) {
  const W = 640, H = 240, base = 200, top = 16;
  const max = Math.max(1, ...rows.flatMap((r) => [r.income, r.expense]));
  const slot = W / rows.length, bw = Math.min(34, slot / 3.4);
  const parts = [`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik tren bulanan">`];
  parts.push(`<line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="#e4dcc9" stroke-width="1"/>`);
  rows.forEach((r, i) => {
    const x0 = i * slot + slot / 2;
    const hi = ((base - top) * r.income) / max;
    const he = ((base - top) * r.expense) / max;
    parts.push(
      `<rect x="${(x0 - bw - 3).toFixed(1)}" y="${(base - hi).toFixed(1)}" width="${bw}" height="${hi.toFixed(1)}" rx="3" fill="#1e6b4a"/>`,
      `<rect x="${(x0 + 3).toFixed(1)}" y="${(base - he).toFixed(1)}" width="${bw}" height="${he.toFixed(1)}" rx="3" fill="#b3372a"/>`,
      `<text x="${x0.toFixed(1)}" y="${base + 18}" text-anchor="middle" font-size="12" fill="#5c6f64">${esc(r.label)}</text>`,
    );
  });
  parts.push('</svg>');
  return parts.join('');
}
