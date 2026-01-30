// Lightweight theme helpers: set accent color and dark mode, persist to localStorage
function hexToRgb(hex) {
  hex = hex.replace('#','');
  if (hex.length === 3) hex = hex.split('').map(c=>c+c).join('');
  const num = parseInt(hex,16);
  return { r: (num>>16)&255, g: (num>>8)&255, b: num&255 };
}

function rgbToHex(r,g,b){
  return '#'+[r,g,b].map(x=>{const s = x.toString(16);return s.length===1?'0'+s:s}).join('');
}

function darken(hex, percent=18){
  const {r,g,b} = hexToRgb(hex);
  const dr = Math.max(0, Math.round(r*(1 - percent/100)));
  const dg = Math.max(0, Math.round(g*(1 - percent/100)));
  const db = Math.max(0, Math.round(b*(1 - percent/100)));
  return rgbToHex(dr,dg,db);
}

export function setAccent(hex){
  if(!hex) return;
  const root = document.documentElement;
  root.style.setProperty('--accent', hex);
  const a2 = darken(hex,20);
  root.style.setProperty('--accent-2', a2);
  root.style.setProperty('--accent-gradient', `linear-gradient(135deg, ${hex}, ${a2})`);
  localStorage.setItem('cms-accent', hex);
}

export function setDarkMode(enabled){
  const root = document.documentElement;
  if(enabled){
    root.classList.add('dark');
    // Dark mode color overrides
    root.style.setProperty('--primary', '#c9b39d');
    root.style.setProperty('--primary-dark', '#a89580');
    root.style.setProperty('--primary-light', '#e8dcc7');
    root.style.setProperty('--accent', '#b8956a');
    root.style.setProperty('--accent-light', '#d4b88a');
    root.style.setProperty('--text', '#e8e4df');
    root.style.setProperty('--text-secondary', '#b8b3ae');
    root.style.setProperty('--bg-primary', '#0f0e0d');
    root.style.setProperty('--bg-secondary', '#1a1816');
    root.style.setProperty('--bg-card', 'rgba(26, 24, 22, 0.95)');
    root.style.setProperty('--border', 'rgba(219, 203, 177, 0.15)');
    root.style.setProperty('--shadow-sm', '0 2px 8px rgba(0, 0, 0, 0.3)');
    root.style.setProperty('--shadow-md', '0 8px 24px rgba(0, 0, 0, 0.4)');
    root.style.setProperty('--shadow-lg', '0 16px 40px rgba(0, 0, 0, 0.5)');
  } else {
    root.classList.remove('dark');
    // Restore light mode colors
    root.style.setProperty('--primary', '#dbcbb1');
    root.style.setProperty('--primary-dark', '#c9b39d');
    root.style.setProperty('--primary-light', '#e8dcc7');
    root.style.setProperty('--accent', '#8b7355');
    root.style.setProperty('--accent-light', '#b8956a');
    root.style.setProperty('--text', '#1a1410');
    root.style.setProperty('--text-secondary', '#6b6560');
    root.style.setProperty('--bg-primary', '#fafaf8');
    root.style.setProperty('--bg-secondary', '#f5f3f0');
    root.style.setProperty('--bg-card', 'rgba(255, 255, 255, 0.95)');
    root.style.setProperty('--border', 'rgba(27, 20, 16, 0.08)');
    root.style.setProperty('--shadow-sm', '0 2px 8px rgba(27, 20, 16, 0.04)');
    root.style.setProperty('--shadow-md', '0 8px 24px rgba(27, 20, 16, 0.08)');
    root.style.setProperty('--shadow-lg', '0 16px 40px rgba(27, 20, 16, 0.12)');
  }
  localStorage.setItem('cms-dark', enabled ? '1' : '0');
}

export function initTheme(){
  const acc = localStorage.getItem('cms-accent');
  const bg = localStorage.getItem('cms-bg');
  const dark = localStorage.getItem('cms-dark') === '1';
  if(acc) setAccent(acc);
  if(bg) document.documentElement.style.setProperty('--bg', bg);
  setDarkMode(dark);
}

export default { setAccent, setDarkMode, initTheme };
