// SCC THEME SWITCHER
const LIGHT_VARS = {
  '--navy':       '#f4f4f4',
  '--navy2':      '#e8e8e8',
  '--cream':      '#1a1a2e',
  '--muted':      '#444444',
  '--gold':       '#8a6200',
  '--gold-light': '#a07000',
};

const DARK_VARS = {
  '--navy':       '#080e1c',
  '--navy2':      '#0f1c33',
  '--cream':      '#f0e6cc',
  '--muted':      '#7a6e5f',
  '--gold':       '#c9920a',
  '--gold-light': '#f0c040',
};

function applyTheme(mode) {
  const vars = mode === 'light' ? LIGHT_VARS : DARK_VARS;
  const root = document.documentElement;
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));

  // Body background
  document.body.style.background = mode === 'light' ? '#f4f4f4' : '#080e1c';

  // bg-cross
  const bgCross = document.querySelector('.bg-cross');
  if (bgCross) bgCross.style.color = mode === 'light' ? '#8a620018' : '#c9920a06';

  // All cards — make backgrounds light/dark
  document.querySelectorAll('.scc-card, .stat-card, .nav-card, .zone-card, .detail-card, .selected-scc, .admin-note').forEach(el => {
    el.style.background = mode === 'light'
      ? 'linear-gradient(145deg, #ffffff, #eeeeee)'
      : '';
    el.style.borderColor = mode === 'light' ? '#c9920a55' : '';
  });

  // Zone list cards text
  document.querySelectorAll('.zone-name, .zone-count').forEach(el => {
    el.style.color = mode === 'light' ? '#1a1a2e' : '';
  });

  // Zone list SCC items
  document.querySelectorAll('.zone-scc-item').forEach(el => {
    el.style.color = mode === 'light' ? '#333333' : '';
  });

  // Map SVG zones — brighten fill opacity in light mode
  document.querySelectorAll('.zone-shape').forEach(el => {
    el.style.fillOpacity = mode === 'light' ? '0.9' : '0.7';
    el.style.strokeWidth = mode === 'light' ? '2.5' : '1.5';
  });

  // SVG text inside map
  document.querySelectorAll('svg text').forEach(el => {
    // Keep zone label colors, just make them more visible
    el.style.fontWeight = mode === 'light' ? '800' : '';
  });

  // Header background
  const header = document.querySelector('header');
  if (header) header.style.background = mode === 'light'
    ? 'linear-gradient(135deg, #dde4f0, #c8d4e8)'
    : '';

  // Nav tabs background
  const navTabs = document.querySelector('nav.tabs');
  if (navTabs) navTabs.style.background = mode === 'light' ? '#dde4f0' : '';

  // Input and select fields
  document.querySelectorAll('input, select, textarea').forEach(el => {
    el.style.background = mode === 'light' ? '#ffffff' : '';
    el.style.color = mode === 'light' ? '#1a1a2e' : '';
    el.style.borderColor = mode === 'light' ? '#c9920a55' : '';
  });

  // SCC descriptions and zone text
  document.querySelectorAll('.scc-desc, .scc-zone, .detail-desc, .detail-zone, .page-sub').forEach(el => {
    el.style.color = mode === 'light' ? '#444444' : '';
  });

  // SCC names
  document.querySelectorAll('.scc-name, .detail-name, .page-title, .welcome-main').forEach(el => {
    el.style.color = mode === 'light' ? '#1a1a2e' : '';
  });

  // Update button
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.innerHTML = mode === 'light' ? ' Dark' : ' Light';
    btn.style.background = mode === 'light' ? '#8a6200' : '#c9920a';
  }

  localStorage.setItem('scc_theme', mode);
}

function toggleTheme() {
  const current = localStorage.getItem('scc_theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

function injectThemeButton() {
  if (document.getElementById('theme-toggle-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'theme-toggle-btn';
  btn.onclick = toggleTheme;
  btn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 9999;
    background: #c9920a;
    color: #080e1c;
    border: none;
    border-radius: 30px;
    padding: 10px 18px;
    font-size: 13px;
    font-family: 'Cinzel', serif;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 20px #00000044;
    letter-spacing: 1px;
    transition: opacity .2s;
  `;
  document.body.appendChild(btn);
}

// Auto-run
document.addEventListener('DOMContentLoaded', function () {
  injectThemeButton();
  const saved = localStorage.getItem('scc_theme') || 'dark';
  applyTheme(saved);
});

