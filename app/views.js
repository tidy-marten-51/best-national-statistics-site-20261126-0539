// Page views for Japan in Numbers. Each view is a function that returns an
// HTML string for one hash route. All figures come from data.js and every
// figure on the page carries its source and year in a `.source` line, so a
// reader can check any number without leaving the page.

import {
  AGE_STRUCTURE, ENERGY_MIX, ENVIRONMENT, GDP_SERIES, HEADLINES,
  HEALTH_EDUCATION, INFLATION_SERIES, LIFE_SERIES, POPULATION_SERIES,
  PREFECTURES, REGIONS, SECTORS, SOURCES, TRADE_PARTNERS, TRADE_PRODUCTS,
  TRADE_SERIES, UNEMPLOYMENT_SERIES, VITAL_SERIES, densityOf,
} from './data.js';
import { barChart, lineChart, shareBars } from './charts.js';

function sourceLine(source, year) {
  return `<p class="source">Source: ${source} · ${year}</p>`;
}

function card(item) {
  return `<article class="stat-card"><h3>${item.label}</h3>`
    + `<p class="stat-value">${item.value}</p><p class="stat-note">${item.note}</p>`
    + sourceLine(item.source, item.year) + '</article>';
}

function yearRangeSelect(id, choices, current) {
  const options = choices.map((c) => `<option value="${c}"${c === current ? ' selected' : ''}>${c}</option>`).join('');
  return `<label class="control">Years <select id="${id}" data-control="year-range">${options}</select></label>`;
}

function sliceSeries(series, range) {
  if (range === 'all') return series;
  const from = Number(range);
  return series.filter((p) => p.year >= from);
}

function toPoints(series, key) {
  return series.map((p) => ({ x: String(p.year), y: p[key] }));
}

// ---------------------------------------------------------------- home
export function homeView() {
  const popPoints = toPoints(POPULATION_SERIES, 'value');
  const gdpPoints = toPoints(GDP_SERIES, 'usd');
  const cards = HEADLINES.map(card).join('');
  return `<section class="hero">
      <p class="eyebrow">Japan · 47 prefectures · updated November 2026</p>
      <h1>Japan in numbers</h1>
      <p class="lede">The population, the economy, trade, health, education and the
      environment of Japan — real figures from the country's own statistical
      offices and the World Bank, each with its source and year, in charts and
      tables you can sort, filter and explore.</p>
      <nav class="quick-links" aria-label="Sections">
        <a href="#/population">Population</a><a href="#/economy">Economy</a>
        <a href="#/trade">Trade</a><a href="#/health">Health &amp; Education</a>
        <a href="#/environment">Environment</a><a href="#/regions">Regions</a>
      </nav>
    </section>
    <section aria-labelledby="key-figures">
      <h2 id="key-figures">Key figures at a glance</h2>
      <div class="stat-grid">${cards}</div>
    </section>
    <section class="two-col" aria-labelledby="pop-chart">
      <div class="panel"><h2 id="pop-chart">A century of population</h2>
        ${lineChart(popPoints, { label: 'Japan population by census year, millions', unit: 'm' })}
        <p>Population peaked at 128.1 million in the 2010 census and has fallen
        at every count since. The 2025 census recorded the steepest five-year
        fall since censuses began in 1920.</p>
        ${sourceLine(SOURCES.census, '1920–2025')}</div>
      <div class="panel"><h2>GDP, 2015–2025</h2>
        ${lineChart(gdpPoints, { label: 'Japan nominal GDP in trillion US dollars', unit: 'tn', decimals: 2 })}
        <p>In yen the economy kept growing — ¥609 trillion in 2024 — but a weak
        yen shrank its dollar size to $4.02 trillion, behind Germany.</p>
        ${sourceLine(SOURCES.worldBank, '2015–2025')}</div>
    </section>
    <section class="panel" aria-labelledby="about">
      <h2 id="about">How to read this site</h2>
      <p>Every figure names its source and year. Charts are drawn from the same
      data the tables show, so the numbers always agree. Nothing on this site
      is fetched from the internet: the whole site is its own files, and it
      works offline. Start with the <a href="#/population">population</a> page
      for the demographic story, or <a href="#/regions">regions</a> to compare
      all 47 prefectures. The full list of sources is on the
      <a href="#/sources">sources page</a>.</p>
    </section>`;
}

// ---------------------------------------------------------------- population
export function populationView(state) {
  const range = state.range || 'all';
  const pop = sliceSeries(POPULATION_SERIES, range);
  const vital = VITAL_SERIES.slice(-6);
  const rows = vital.map((v) => `<tr><td>${v.year}</td><td>${v.births.toLocaleString('en-US')}</td>`
    + `<td>${v.deaths.toLocaleString('en-US')}</td><td>${(v.births - v.deaths).toLocaleString('en-US')}</td>`
    + `<td>${v.fertility.toFixed(2)}</td></tr>`).join('');
  return `<section>
      <p class="eyebrow">Population</p>
      <h1>123 million people, and falling</h1>
      <p class="lede">Japan's population has shrunk every year since 2011. Births fell
      below 800,000 for the first time in 2022, while deaths passed 1.5 million
      the same year. Only Tokyo and Okinawa grew between the 2020 and 2025
      censuses; 45 prefectures shrank.</p>
      <div class="chart-controls">${yearRangeSelect('pop-range', ['all', '1950', '1990'], range)}</div>
      <div class="panel"><h2>Population at each census</h2>
        ${lineChart(toPoints(pop, 'value'), { label: 'Japan population by census year, millions', unit: 'm' })}
        ${sourceLine(SOURCES.census, '1920–2025')}</div>
      <div class="two-col">
        <div class="panel"><h2>Who lives here, 2025</h2>
          ${shareBars(AGE_STRUCTURE.map((a) => ({ label: `${a.group} years`, value: a.share })))}
          <p>29.4% of the population is 65 or older — about 36.2 million people.
          Children under 15 number 13.5 million, 10.9% of the total.</p>
          ${sourceLine(SOURCES.statBureau, '2025 estimate')}</div>
        <div class="panel"><h2>Births, deaths, fertility</h2>
          <table class="data-table"><thead><tr><th>Year</th><th>Births (000s)</th>
          <th>Deaths (000s)</th><th>Natural change</th><th>Fertility</th></tr></thead>
          <tbody>${rows}</tbody></table>
          <p>Natural decrease in 2024 was about 898,000 — the largest on record.</p>
          ${sourceLine(SOURCES.mhlw + '; ' + SOURCES.worldBank, '2019–2024')}</div>
      </div>
      <div class="panel"><h2>Largest prefectures</h2>
        <p>Tokyo alone holds 14.2 million people — more than one in nine
        residents of Japan. The three largest prefectures hold 31.2 million,
        a quarter of the country.</p>
        ${shareBars(PREFECTURES.slice().sort((a, b) => b.population - a.population).slice(0, 5)
          .map((p) => ({ label: p.name, value: p.population })))}
        ${sourceLine(SOURCES.statBureau, '2024 estimates')}
        <p><a href="#/regions">Compare all 47 prefectures →</a></p></div>
    </section>`;
}

// ---------------------------------------------------------------- economy
export function economyView(state) {
  const range = state.range || 'all';
  const unit = state.unit || 'usd';
  const gdp = sliceSeries(GDP_SERIES, range);
  const points = gdp.map((p) => ({ x: String(p.year), y: unit === 'usd' ? p.usd : p.yen }));
  const unitLabel = unit === 'usd' ? 'US$ trillion' : '¥ trillion';
  return `<section>
      <p class="eyebrow">Economy</p>
      <h1>The world's fourth-largest economy</h1>
      <p class="lede">Nominal GDP was ¥609.3 trillion in 2024 — $4.02 trillion at the
      year's exchange rate. Growth has averaged under 1% a year for three
      decades, while prices, flat for a generation, have now risen above the
      Bank of Japan's 2% target for four years running.</p>
      <div class="chart-controls">
        ${yearRangeSelect('gdp-range', ['all', '2015', '2020'], range)}
        <span class="control">Currency
          <button type="button" class="toggle${unit === 'usd' ? ' active' : ''}" data-control="unit" data-unit="usd">US$</button>
          <button type="button" class="toggle${unit === 'yen' ? ' active' : ''}" data-control="unit" data-unit="yen">¥</button>
        </span>
      </div>
      <div class="panel"><h2>Nominal GDP, ${unitLabel}</h2>
        ${lineChart(points, { label: `Japan nominal GDP in ${unitLabel}`, unit: unit === 'usd' ? 'tn' : 'tn ¥', decimals: 2 })}
        ${sourceLine(SOURCES.worldBank + '; ' + SOURCES.cabinet, '2015–2025')}</div>
      <div class="two-col">
        <div class="panel"><h2>What the economy is made of</h2>
          ${shareBars(SECTORS.map((s) => ({ label: s.name, value: s.share })))}
          <p>Services dominate at 71.4% of GDP; manufacturing is about a fifth
          of industry's 26.8%. Agriculture is barely 1%.</p>
          ${sourceLine(SOURCES.worldBank, '2024')}</div>
        <div class="panel"><h2>Prices and jobs</h2>
          <dl class="facts">
            <div><dt>GDP per person</dt><dd>$32,465 (2024)</dd></div>
            <div><dt>GDP per person, PPP</dt><dd>$52,364 (2024)</dd></div>
            <div><dt>Government debt</dt><dd>213.6% of GDP (2024, IMF)</dd></div>
            <div><dt>Current account</dt><dd>+4.9% of GDP (2025)</dd></div>
            <div><dt>Foreign reserves</dt><dd>$1.4 trillion (2025)</dd></div>
            <div><dt>Policy rate</dt><dd>1.25% (Bank of Japan, October 2026)</dd></div>
          </dl>
          ${sourceLine(SOURCES.worldBank + '; ' + SOURCES.imf, '2024–2025')}</div>
      </div>
      <div class="two-col">
        <div class="panel"><h2>Inflation (CPI), % a year</h2>
          ${lineChart(toPoints(INFLATION_SERIES, 'value'), { label: 'Consumer price inflation, percent per year', unit: '%' })}
          ${sourceLine(SOURCES.worldBank, '2015–2025')}</div>
        <div class="panel"><h2>Unemployment, % of labour force</h2>
          ${lineChart(toPoints(UNEMPLOYMENT_SERIES, 'value'), { label: 'Unemployment rate, percent of labour force', unit: '%' })}
          ${sourceLine(SOURCES.worldBank, '2015–2025')}</div>
      </div>
    </section>`;
}

// ---------------------------------------------------------------- trade
export function tradeView() {
  const tradePoints = TRADE_SERIES.map((t) => ({ x: String(t.year), y: t.exports }));
  const importPoints = TRADE_SERIES.map((t) => ({ x: String(t.year), y: t.imports }));
  const partnerRows = TRADE_PARTNERS.map((p) => `<tr><td>${p.partner}</td>`
    + `<td>$${p.exports.toFixed(1)}bn</td><td>${p.exportsShare.toFixed(1)}%</td>`
    + `<td>$${p.imports.toFixed(1)}bn</td><td>${p.importsShare.toFixed(1)}%</td></tr>`).join('');
  const productRows = TRADE_PRODUCTS.map((p) => `<tr><td>${p.group}</td>`
    + `<td>${p.exports.toFixed(1)}%</td><td>${p.imports.toFixed(1)}%</td></tr>`).join('');
  return `<section>
      <p class="eyebrow">Trade</p>
      <h1>An exporting nation that imports its fuel</h1>
      <p class="lede">Japan exported $707.5 billion of goods in 2024 and imported $743.1
      billion — a goods deficit of $35.6 billion, driven by fuel. Counting
      services, exports were $921.0 billion and imports $958.4 billion. Cars,
      machinery and electronics make up nearly 60% of what Japan sells.</p>
      <div class="panel"><h2>Goods trade, $ billion</h2>
        ${lineChart(tradePoints, { label: 'Exports of goods, billion US dollars', unit: 'bn', series: importPoints, decimals: 0 })}
        <p class="legend"><span class="swatch swatch-a"></span>Exports
        <span class="swatch swatch-b"></span>Imports</p>
        ${sourceLine(SOURCES.mof, '2015–2024')}</div>
      <div class="two-col">
        <div class="panel"><h2>Top trading partners, 2024</h2>
          <table class="data-table"><thead><tr><th>Partner</th><th>Exports</th>
          <th>Share</th><th>Imports</th><th>Share</th></tr></thead>
          <tbody>${partnerRows}</tbody></table>
          ${sourceLine(SOURCES.mof, '2024')}</div>
        <div class="panel"><h2>What Japan trades, 2024</h2>
          <table class="data-table"><thead><tr><th>Product group</th>
          <th>Share of exports</th><th>Share of imports</th></tr></thead>
          <tbody>${productRows}</tbody></table>
          <p>Mineral fuels are a quarter of imports but under 2% of exports —
          Japan imports almost all of its oil and gas.</p>
          ${sourceLine(SOURCES.mof, '2024')}</div>
      </div>
      <div class="panel"><h2>Trade in context</h2>
        <dl class="facts">
          <div><dt>Exports of goods &amp; services</dt><dd>22.0% of GDP (2024)</dd></div>
          <div><dt>Trade balance, goods &amp; services</dt><dd>−$37.4bn (2024)</dd></div>
          <div><dt>Export markets</dt><dd>204 countries (2024)</dd></div>
          <div><dt>World rank, goods exporter</dt><dd>5th (2024)</dd></div>
          <div><dt>World rank, goods importer</dt><dd>6th (2024)</dd></div>
          <div><dt>Current account surplus</dt><dd>$194bn, 4.9% of GDP (2025)</dd></div>
        </dl>
        ${sourceLine(SOURCES.worldBank + '; ' + SOURCES.mof, '2024–2025')}</div>
    </section>`;
}

// ---------------------------------------------------------------- health & education
export function healthView() {
  const cards = HEALTH_EDUCATION.map(card).join('');
  return `<section>
      <p class="eyebrow">Health &amp; Education</p>
      <h1>The longest lives on earth</h1>
      <p class="lede">Life expectancy at birth is 84.0 years — 87.1 for women — and infant
      mortality is 1.8 per 1,000 births, among the lowest anywhere. The same
      ageing that strains pensions and hospitals also shows in schools:
      classrooms are shrinking as the number of children falls.</p>
      <div class="panel"><h2>Life expectancy at birth, years</h2>
        ${lineChart(toPoints(LIFE_SERIES, 'value'), { label: 'Life expectancy at birth in years', unit: ' yrs', decimals: 1 })}
        ${sourceLine(SOURCES.worldBank, '2015–2024')}</div>
      <div class="stat-grid">${cards}</div>
      <div class="panel"><h2>Reading the numbers</h2>
        <p>Japan spends 10.9% of GDP on health — less than the United States'
        16.6% — yet achieves the world's longest lives, through universal
        coverage in place since 1961 and the most hospital beds per person in
        the OECD. In education, 15-year-olds scored 536 in PISA mathematics in
        2022, second among OECD members, and 65% of 25- to 34-year-olds hold a
        tertiary qualification. Public education spending, at 3.2% of GDP, is
        below the OECD average — families carry more of the cost through
        private spending and cram schools.</p>
        ${sourceLine(SOURCES.oecd + '; ' + SOURCES.worldBank, '2022–2023')}</div>
    </section>`;
}

// ---------------------------------------------------------------- environment
export function environmentView() {
  const cards = ENVIRONMENT.map(card).join('');
  return `<section>
      <p class="eyebrow">Environment</p>
      <h1>Two-thirds forest, one island chain</h1>
      <p class="lede">Japan is 68.4% forest and famously mountainous — only about 12% of
      its land is arable. Energy is the hard problem: almost all fossil fuel
      is imported, so the power mix and the climate target are the same
      argument.</p>
      <div class="stat-grid">${cards}</div>
      <div class="two-col">
        <div class="panel"><h2>Electricity generation mix, 2024</h2>
          ${shareBars(ENERGY_MIX.map((e) => ({ label: e.source, value: e.share })))}
          ${sourceLine(SOURCES.meti, '2024')}</div>
        <div class="panel"><h2>Climate in brief</h2>
          <dl class="facts">
            <div><dt>CO₂ per person</dt><dd>7.8 tonnes (2024)</dd></div>
            <div><dt>CO₂, total</dt><dd>about 960m tonnes (2024)</dd></div>
            <div><dt>2030 target</dt><dd>−46% vs 2013 (government pledge)</dd></div>
            <div><dt>Net-zero target</dt><dd>2050 (government pledge)</dd></div>
            <div><dt>Renewables target</dt><dd>36–38% of power by 2030</dd></div>
            <div><dt>Forest cover</dt><dd>68.4% (2022)</dd></div>
          </dl>
          <p>Emissions per person have fallen from 9.7 tonnes in 2013, but fossil
          fuels still generate 58.5% of electricity.</p>
          ${sourceLine(SOURCES.worldBank + '; ' + SOURCES.meti, '2022–2024')}</div>
      </div>
    </section>`;
}

// ---------------------------------------------------------------- regions
export function regionsView(state) {
  const query = (state.query || '').toLowerCase();
  const region = state.region || 'all';
  let rows = PREFECTURES.slice();
  if (region !== 'all') rows = rows.filter((p) => p.region === region);
  if (query) rows = rows.filter((p) => p.name.toLowerCase().includes(query) || p.capital.toLowerCase().includes(query));
  const sortKey = state.sortKey || 'population';
  const sortDir = state.sortDir || -1;
  const valueOf = (p) => (sortKey === 'density' ? densityOf(p) : p[sortKey]);
  rows.sort((a, b) => {
    const va = valueOf(a);
    const vb = valueOf(b);
    if (typeof va === 'string') return sortDir * va.localeCompare(vb);
    return sortDir * (va - vb);
  });
  const totalPop = rows.reduce((sum, p) => sum + p.population, 0);
  const regionOptions = ['all'].concat(REGIONS).map((r) => `<option value="${r}"${r === region ? ' selected' : ''}>${r === 'all' ? 'All regions' : r}</option>`).join('');
  const headers = [
    ['name', 'Prefecture'], ['capital', 'Capital'], ['region', 'Region'],
    ['population', 'Population (m)'], ['area', 'Area (km²)'], ['density', 'Density (/km²)'],
  ];
  const head = headers.map(([key, label]) => {
    const arrow = sortKey === key ? (sortDir === 1 ? ' ▲' : ' ▼') : '';
    return `<th><button type="button" class="sort-btn" data-control="sort" data-key="${key}" aria-sort="${sortKey === key ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'}">${label}${arrow}</button></th>`;
  }).join('');
  const body = rows.map((p) => `<tr data-prefecture="${p.name}"><td>${p.name}</td><td>${p.capital}</td>`
    + `<td>${p.region}</td><td>${p.population.toFixed(2)}</td>`
    + `<td>${p.area.toLocaleString('en-US')}</td><td>${densityOf(p).toLocaleString('en-US')}</td></tr>`).join('');
  const selected = state.selected ? PREFECTURES.find((p) => p.name === state.selected) : null;
  const detail = selected ? `<aside class="detail-panel" aria-live="polite">
      <h2>${selected.name} Prefecture</h2>
      <dl class="facts">
        <div><dt>Capital</dt><dd>${selected.capital}</dd></div>
        <div><dt>Region</dt><dd>${selected.region}</dd></div>
        <div><dt>Population</dt><dd>${selected.population.toFixed(2)} million</dd></div>
        <div><dt>Area</dt><dd>${selected.area.toLocaleString('en-US')} km²</dd></div>
        <div><dt>Density</dt><dd>${densityOf(selected).toLocaleString('en-US')} people per km²</dd></div>
        <div><dt>Share of Japan</dt><dd>${((selected.population / 123.05) * 100).toFixed(1)}% of the population</dd></div>
      </dl>
      <p>${selected.name === 'Tokyo' ? 'The capital and by far the largest prefecture — 14.2 million people in 2,194 km², the densest in Japan.' : ''}</p>
      <button type="button" class="toggle" data-control="close-detail">Close</button>
    </aside>` : '';
  return `<section>
      <p class="eyebrow">Regions</p>
      <h1>All 47 prefectures</h1>
      <p class="lede">Search, filter by region, or sort any column. Tap a row to see a
      prefecture's details. Tokyo holds 11.5% of the country; Tottori, the
      smallest, holds 0.4%.</p>
      <div class="chart-controls">
        <label class="control">Search <input type="search" id="pref-search" data-control="search"
          placeholder="Prefecture or capital…" value="${state.query || ''}" aria-label="Search prefectures"></label>
        <label class="control">Region <select id="pref-region" data-control="region">${regionOptions}</select></label>
      </div>
      <p class="result-count" aria-live="polite">${rows.length} of 47 prefectures
        · combined population ${totalPop.toFixed(2)} million (2024 estimates)</p>
      <div class="table-wrap"><table class="data-table regions-table">
        <thead><tr>${head}</tr></thead><tbody>${body || '<tr><td colspan="6">No prefecture matches that search.</td></tr>'}</tbody>
      </table></div>
      ${sourceLine(SOURCES.statBureau + ' (population estimates); ' + SOURCES.gsia + ' (areas)', '2024')}
      ${detail}
    </section>`;
}

// ---------------------------------------------------------------- sources
export function sourcesView() {
  return `<section>
      <p class="eyebrow">Sources &amp; methods</p>
      <h1>Where every figure comes from</h1>
      <p class="lede">Figures are shown as published, with the reference year beside each
      one. Where two publishers disagree — for example the World Bank's and
      the IMF's dollar GDP — the page names which one it uses. Prefecture
      populations are rounded estimates; totals may not sum exactly.</p>
      <div class="panel"><h2>Publishers</h2>
        <ul class="source-list">
          <li><strong>Statistics Bureau of Japan</strong> — population census and estimates, age structure, prefecture populations.</li>
          <li><strong>Cabinet Office of Japan</strong> — national accounts, GDP in yen.</li>
          <li><strong>Ministry of Finance</strong> — trade statistics, customs figures for exports and imports.</li>
          <li><strong>Ministry of Health, Labour and Welfare</strong> — vital statistics: births, deaths, fertility.</li>
          <li><strong>Agency for Natural Resources and Energy (METI)</strong> — electricity generation mix, renewables.</li>
          <li><strong>Geospatial Information Authority of Japan</strong> — land area, prefecture areas.</li>
          <li><strong>World Bank, World Development Indicators</strong> — GDP in dollars, inflation, unemployment, life expectancy, fertility, health and education spending, CO₂, forest cover.</li>
          <li><strong>IMF, World Economic Outlook</strong> — government debt, current account, policy context.</li>
          <li><strong>OECD</strong> — doctors and hospital beds, PISA scores, tertiary attainment, education comparisons.</li>
          <li><strong>Ministry of the Environment</strong> — municipal waste and recycling.</li>
          <li><strong>UNDP Human Development Report</strong> — expected years of schooling.</li>
        </ul>
      </div>
      <div class="panel"><h2>Methods &amp; notes</h2>
        <ul class="source-list">
          <li>Population figures are the census count where a census year is given (1920–2025) and the Statistics Bureau's estimates otherwise.</li>
          <li>GDP in dollars uses the World Bank's current-dollar series; the yen series is the Cabinet Office's. The two differ because of the exchange rate.</li>
          <li>Prefecture density is population divided by area, from the same two published figures.</li>
          <li>Trade partner shares are goods trade from customs figures; goods-and-services totals are the national accounts and need not add to the customs total.</li>
          <li>This site is a static set of files. It makes no network requests and stores nothing about its visitors.</li>
        </ul>
      </div>
    </section>`;
}

export function notFoundView() {
  return `<section><h1>Page not found</h1>
    <p class="lede">That section does not exist. Try the <a href="#/">home page</a>,
    or one of the sections: <a href="#/population">Population</a>,
    <a href="#/economy">Economy</a>, <a href="#/trade">Trade</a>,
    <a href="#/health">Health &amp; Education</a>,
    <a href="#/environment">Environment</a>, <a href="#/regions">Regions</a>.</p></section>`;
}
