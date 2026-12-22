'use strict';
const glyph={
 search:'<circle cx="10.6" cy="10.6" r="7.1"/><path d="m16 16 5 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.6M3 12h.6M3 19h.6"/>',
 layers:'<path d="m3 7 9-4.5L21 7l-9 4.5L3 7Zm0 5 9 4.5 9-4.5M3 17l9 4.5 9-4.5"/>',
 book:'<path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
 start:'<path d="M13 5c3-3 6-3 9-3 0 3 0 6-3 9l-7 7-6-6 7-7ZM7 11H2l3-4 6 .1M13 17v5l4-3V13M7 18c-1 3-5 4-5 4s1-4 4-5"/><circle cx="16.5" cy="7.5" r="1.7"/>',
 file:'<path d="M6 2h8l5 5v15H5V2zm8 0v6h5M8 13h7M8 17h5"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 10 9-5M3 7l9 5v10M7.5 4.5l9 5"/>',
 branch:'<path d="M6 3v12m2.7 3c5.1-.7 9.3-2.8 9.3-9"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/>',
 split:'<path d="M12 21v-5c0-3-3-4-6-5-2-1-2-2-2-5m8 10c0-3 3-4 6-5 2-1 2-2 2-5M1 8l3-3 3 3m10 0 3-3 3 3"/>',
 judge:'<path d="M12 2 4 5v6c0 6 4.5 9 8 11 3.5-2 8-5 8-11V5zM8 12l3 3 5-6"/>',
 target:'<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="12" r="4.6"/><path d="M12 11.6v.8M12 1v3M12 20v3M1 12h3M20 12h3"/>',
 scope:'<circle cx="10" cy="10" r="7"/><path d="m15.3 15.3 6 6M7 10h2l1.5-3 1.5 6 1.4-3H15"/>',
 play:'<circle cx="12" cy="12" r="9.2"/><path d="m10 8 6 4-6 4z"/>',
 spark:'<path d="M10 4c1.5 7 2 7.5 9 9-7 1.6-7.5 2-9 9-1.6-7-2-7.4-9-9 7-1.5 7.4-2 9-9Zm9-2v6m-3-3h6"/>',
 filter:'<path d="M3 4h18v3l-7 7v5l-4 2v-7L3 7z"/>',
 training:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z"/>',
 gate:'<path d="M12 2 3 6v6q1 6 9 10 8-4 9-10V6Z"/><path d="M9.5 12.5a2.5 2.5 0 1 1 5 0c0 1-.7 1.5-1.5 2v2h-2v-2q-1.5-.5-1.5-2"/>',
 idea:'<path d="M9 18h6M10 22h4M9 15c0-2-4-3-4-7a7 7 0 0 1 14 0c0 4-4 5-4 7M12 15V9M9.5 8l2.5 2L14.5 8"/>',
 lab:'<path d="M8 3h8M10 3v6l-6.2 10A1.4 1.4 0 0 0 5 21h14a1.4 1.4 0 0 0 1.2-2L14 9V3M7 14h10"/>',
 data:'<ellipse cx="12" cy="5.5" rx="8.4" ry="3.5"/><path d="M3.6 5.5v13a8.4 3.5 0 0 0 16.8 0v-13M3.6 12a8.4 3.5 0 0 0 16.8 0"/>',
 compare:'<path d="M12 3v17M4 6h16M7 21h10M5.5 6l-4 8h8L5.5 6ZM18.5 6l-4 8h8l-4-8ZM2 14q3.5 4 7 0m6 0q3.5 4 7 0"/>',
 engine:'<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 7v4M5 16v-5h14v5"/>',
 tune:'<path d="M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11"/><circle cx="10" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 burger:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 star:'<path d="m12 2 3 6.4 7 1-5.1 5 1.2 7L12 18l-6.1 3.4 1.2-7L2 9.4l7-1z"/>',
 link:'<path d="m9 15 6-6M6 12l-2 2a4.2 4.2 0 0 0 6 6l3-3M11 7l3-3a4.2 4.2 0 0 1 6 6l-2 2"/>',
 copy:'<rect x="8.5" y="8.5" width="12.5" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>',
 ok:'<path d="m4 12 5 5L20 6"/>',
 chat:'<path d="M4 17a8.8 8.8 0 0 1-1.7-5.5C2.3 6.4 6.6 3 12 3c5.3 0 9.7 3.4 9.7 8.5S17.3 20 12 20q-2.5 0-4.4-.9L3 21zM8 10h8M8 14h5"/>',
 code:'<path d="m7 7-5 5 5 5M17 7l5 5-5 5m-3-14-4 18"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
 dark:'<path d="M21 14.2A9.4 9.4 0 1 1 9.8 3a8.05 8.05 0 0 0 11.2 11.2Z"/>',
 light:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.3 4.3 6 6m12 12 1.7 1.7m-15.4 0L6 18M18 6l1.7-1.7"/>',
 terminal:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
 chart:'<path d="M3 3v17h18M8 16v-5m5 5V6m5 10V9"/>',
 gh:'<path stroke="none" fill="currentColor" d="M12 .65a11.6 11.6 0 0 0-3.67 22.6c.58.11.79-.25.79-.56v-2.16c-3.23.7-3.92-1.37-3.92-1.37-.52-1.34-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.09 1.77 1.2 1.77 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.74-1.55-2.58-.3-5.3-1.3-5.3-5.76 0-1.27.45-2.31 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.32 3.2 1.19a11.4 11.4 0 0 1 5.82 0C17.8 4 18.8 4 18.8 4c2.2-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.86 1.2 3.12 0 4.47-2.6 5.45-5.32 5.74.42.37.79 1.08.79 2.18v3.2c0 .32.21.68.8.56A11.6 11.6 0 0 0 12 .65Z"/>'
}
function ic(k,s=19){return `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${glyph[k]}</svg>`}
const logo=`<svg aria-hidden="true" width="39" height="39" viewBox="0 0 46 46"><defs><linearGradient id="lg" x1="0" y1="0" x2="0.9" y2="1"><stop stop-color="#00d5c0"/><stop offset="0.64" stop-color="#08a89e"/><stop offset="1" stop-color="#0d8bc8"/></linearGradient></defs><g transform="rotate(-32 23 23)" fill="none" stroke="url(#lg)" stroke-width="3.4"><ellipse cx="23" cy="18.5" rx="19.3" ry="10.3"/><path d="M3.7 18.5v4.6c0 5.7 8.65 10.3 19.3 10.3s19.3-4.6 19.3-10.3v-4.6M3.7 23.1v4.6c0 5.7 8.65 10.3 19.3 10.3s19.3-4.6 19.3-10.3v-4.6"/><ellipse cx="23" cy="18.5" rx="9.1" ry="4.6" stroke-width="2.7"/></g></svg>`;

// Keep the framework and the live observatory in the same language.
function siteLanguage() {
  const fallback = navigator.language.startsWith('zh') ? 0 : 1;
  try {
    const choice = localStorage.getItem('tracelite-lang');
    return choice === 'zh-CN' ? 0 : choice === 'en' ? 1 : fallback;
  } catch { return fallback; }
}
function setSiteLanguage(value) {
  try { localStorage.setItem('tracelite-lang', value ? 'en' : 'zh-CN'); } catch {}
}
