// Hand-drawn SVG charts for Japan in Numbers. No libraries: each chart is a
// string of SVG built from the data it is given, with axes, gridlines and
// value labels, so the page stays small and loads with no network at all.

function niceMax(rawMax) {
  if (rawMax <= 0) return 1;
  const power = Math.pow(10, Math.floor(Math.log10(rawMax)));
  const scaled = rawMax / power;
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const step of steps) {
    if (scaled <= step) return step * power;
  }
  return 10 * power;
}

function niceMin(rawMin) {
  if (rawMin >= 0) return 0;
  const power = Math.pow(10, Math.floor(Math.log10(Math.abs(rawMin))));
  const scaled = Math.abs(rawMin) / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  return -step * power;
}

function formatTick(value, decimals) {
  if (Math.abs(value) >= 1000) return String(Math.round(value).toLocaleString('en-US'));
  const text = value.toFixed(decimals === undefined ? 1 : decimals);
  return text.replace(/\.0$/, '');
}

// A line chart. `points` is [{x: label, y: number}], `series` optionally a
// second series [{x, y}] drawn in the accent colour. Returns an SVG string.
export function lineChart(points, options) {
  const opts = options || {};
  const width = opts.width || 720;
  const height = opts.height || 300;
  const pad = { left: 56, right: 16, top: 14, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const all = points.concat(opts.series || []);
  const values = all.map((p) => p.y);
  const max = niceMax(Math.max.apply(null, values) * 1.04);
  const min = niceMin(Math.min.apply(null, values) * 0.98);
  const span = max - min || 1;
  const xAt = (i) => pad.left + (i / (points.length - 1 || 1)) * plotW;
  const yAt = (v) => pad.top + (1 - (v - min) / span) * plotH;
  const decimals = opts.decimals === undefined ? 1 : opts.decimals;

  let grid = '';
  const ticks = 4;
  for (let t = 0; t <= ticks; t++) {
    const v = min + (span * t) / ticks;
    const y = yAt(v);
    grid += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" class="grid"/>`
      + `<text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" class="axis" text-anchor="end">${formatTick(v, decimals)}</text>`;
  }

  let labels = '';
  const step = Math.max(1, Math.ceil(points.length / 8));
  points.forEach((p, i) => {
    if (i % step === 0 || i === points.length - 1) {
      labels += `<text x="${xAt(i).toFixed(1)}" y="${height - 8}" class="axis" text-anchor="middle">${p.x}</text>`;
    }
  });

  function pathOf(series) {
    return series.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  }

  const area = `${pathOf(points)} L${xAt(points.length - 1).toFixed(1)},${yAt(min).toFixed(1)} L${xAt(0).toFixed(1)},${yAt(min).toFixed(1)} Z`;
  let dots = '';
  points.forEach((p, i) => {
    dots += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="3.2" class="dot"><title>${p.x}: ${p.y}</title></circle>`;
  });

  let second = '';
  if (opts.series) {
    second = `<path d="${pathOf(opts.series)}" class="line line-b" fill="none"/>`;
    opts.series.forEach((p, i) => {
      second += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="3" class="dot dot-b"><title>${p.x}: ${p.y}</title></circle>`;
    });
  }

  const last = points[points.length - 1];
  const first = points[0];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${opts.label || 'Line chart'}" class="chart-svg">`
    + grid + labels
    + `<path d="${area}" class="area"/>`
    + `<path d="${pathOf(points)}" class="line" fill="none"/>`
    + second + dots
    + `<text x="${xAt(0).toFixed(1)}" y="${(yAt(first.y) - 10).toFixed(1)}" class="value-label">${formatTick(first.y, decimals)}${opts.unit || ''}</text>`
    + `<text x="${xAt(points.length - 1).toFixed(1)}" y="${(yAt(last.y) - 10).toFixed(1)}" class="value-label" text-anchor="end">${formatTick(last.y, decimals)}${opts.unit || ''}</text>`
    + '</svg>';
}

// A vertical bar chart. `bars` is [{label, value}]. Returns an SVG string.
export function barChart(bars, options) {
  const opts = options || {};
  const width = opts.width || 720;
  const height = opts.height || 300;
  const pad = { left: 56, right: 16, top: 24, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max.apply(null, bars.map((b) => b.value)) * 1.08);
  const min = opts.baseline === false ? niceMin(Math.min.apply(null, bars.map((b) => b.value)) * 0.95) : 0;
  const span = max - min || 1;
  const slot = plotW / bars.length;
  const barW = Math.min(46, slot * 0.62);
  const yAt = (v) => pad.top + (1 - (v - min) / span) * plotH;

  let grid = '';
  for (let t = 0; t <= 4; t++) {
    const v = min + (span * t) / 4;
    const y = yAt(v);
    grid += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" class="grid"/>`
      + `<text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" class="axis" text-anchor="end">${formatTick(v, opts.decimals)}</text>`;
  }

  let body = '';
  bars.forEach((b, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = yAt(b.value);
    const colour = opts.negative && b.value < 0 ? 'bar bar-neg' : (i % 2 === 0 ? 'bar' : 'bar bar-alt');
    body += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, yAt(min) - y).toFixed(1)}" rx="3" class="${colour}"><title>${b.label}: ${b.value}</title></rect>`
      + `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="value-label" text-anchor="middle">${formatTick(b.value, opts.decimals)}${opts.unit || ''}</text>`
      + `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" class="axis" text-anchor="middle">${b.label}</text>`;
  });

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${opts.label || 'Bar chart'}" class="chart-svg">`
    + grid + body + '</svg>';
}

// A horizontal bar list, used for shares and rankings: label, bar, value.
export function shareBars(rows, options) {
  const opts = options || {};
  const max = Math.max.apply(null, rows.map((r) => r.value));
  const unit = opts.unit || '%';
  const items = rows.map((r) => {
    const pct = Math.max(2, (r.value / max) * 100);
    return `<li class="share-row"><span class="share-label">${r.label}</span>`
      + `<span class="share-track"><span class="share-fill" style="width:${pct.toFixed(1)}%"></span></span>`
      + `<span class="share-value">${r.value}${unit}</span></li>`;
  }).join('');
  return `<ul class="share-bars">${items}</ul>`;
}
