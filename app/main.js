// Japan in Numbers — the router and the page controls.
//
// Hash routes: #/ (home), #/population, #/economy, #/trade, #/health,
// #/environment, #/regions, #/sources. Controls are wired once, by
// delegation on the document, so every button, select and input a view
// renders actually does what it says: year-range selects re-draw their
// chart, the currency toggle re-prices GDP, the prefecture search and
// region filter narrow the table, sortable headers re-sort it, and tapping
// a prefecture row opens its detail panel.

import {
  economyView, environmentView, healthView, homeView, notFoundView,
  populationView, regionsView, sourcesView, tradeView,
} from './views.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));

// Per-page control state, kept across re-renders within a session.
const state = {
  population: { range: 'all' },
  economy: { range: 'all', unit: 'usd' },
  regions: { query: '', region: 'all', sortKey: 'population', sortDir: -1, selected: null },
};

const ROUTES = {
  '': { view: homeView, title: 'Japan in Numbers — population, economy, trade, health and regions' },
  population: { view: populationView, title: 'Population | Japan in Numbers' },
  economy: { view: economyView, title: 'Economy | Japan in Numbers' },
  trade: { view: tradeView, title: 'Trade | Japan in Numbers' },
  health: { view: healthView, title: 'Health & Education | Japan in Numbers' },
  environment: { view: environmentView, title: 'Environment | Japan in Numbers' },
  regions: { view: regionsView, title: 'Regions — 47 prefectures | Japan in Numbers' },
  sources: { view: sourcesView, title: 'Sources & methods | Japan in Numbers' },
};

function currentRoute() {
  const match = location.hash.match(/^#\/([a-z-]*)/);
  return match ? match[1] : '';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const entry = ROUTES[route];
  const pageState = route === 'population' ? state.population
    : route === 'economy' ? state.economy
    : route === 'regions' ? state.regions : {};
  document.title = entry ? entry.title : 'Page not found | Japan in Numbers';
  app.innerHTML = entry ? entry.view(pageState) : notFoundView();
  markActiveNav(route);
  restoreSearchFocus();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Highlight the nav link for the page on screen, for screen readers too.
function markActiveNav(route) {
  navLinks.forEach((link) => {
    const target = link.getAttribute('href').replace(/^#\//, '');
    link.classList.toggle('active', target === route);
    if (target === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

// After a re-render triggered by typing in the prefecture search, put the
// caret back where the reader left it instead of dropping focus.
function restoreSearchFocus() {
  const search = document.getElementById('pref-search');
  if (search && state.regions._typing) {
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
  state.regions._typing = false;
}

function rerender() {
  render();
}

document.addEventListener('change', (event) => {
  const control = event.target.closest('[data-control]');
  if (!control) return;
  const kind = control.dataset.control;
  if (kind === 'year-range') {
    if (control.id === 'pop-range') state.population.range = control.value;
    if (control.id === 'gdp-range') state.economy.range = control.value;
    rerender();
  }
  if (kind === 'region') {
    state.regions.region = control.value;
    rerender();
  }
});

document.addEventListener('input', (event) => {
  const control = event.target.closest('[data-control="search"]');
  if (!control) return;
  state.regions.query = control.value;
  state.regions._typing = true;
  rerender();
});

document.addEventListener('click', (event) => {
  const control = event.target.closest('[data-control]');
  if (control) {
    const kind = control.dataset.control;
    if (kind === 'unit') {
      state.economy.unit = control.dataset.unit;
      rerender();
      return;
    }
    if (kind === 'sort') {
      const key = control.dataset.key;
      if (state.regions.sortKey === key) state.regions.sortDir *= -1;
      else {
        state.regions.sortKey = key;
        state.regions.sortDir = key === 'name' || key === 'capital' || key === 'region' ? 1 : -1;
      }
      rerender();
      return;
    }
    if (kind === 'close-detail') {
      state.regions.selected = null;
      rerender();
      return;
    }
  }
  const row = event.target.closest('tr[data-prefecture]');
  if (row) {
    state.regions.selected = row.dataset.prefecture;
    rerender();
  }
});

window.addEventListener('hashchange', render);
render();
