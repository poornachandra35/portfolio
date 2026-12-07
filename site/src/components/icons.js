const stroke = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';

export const icons = {
  arrowUpRight: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  download: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14"/></svg>`,
  external: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M14 5h5v5M19 5l-8 8M9 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"/></svg>`,
  github: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.55v-2.15c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12A11.5 11.5 0 0 0 12 .5Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.94 8.5H3.56V21h3.38V8.5ZM5.25 3a2 2 0 1 0 0 4.01 2 2 0 0 0 0-4.01Zm7.3 5.5H9.3V21h3.25v-6.58c0-1.74.63-2.66 1.87-2.66 1.13 0 1.62.83 1.62 2.66V21H19.3v-7.24c0-3.03-1.6-4.55-3.86-4.55-1.6 0-2.4.89-2.89 1.58V8.5Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2A2 2 0 0 1 6 3Z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>`,
  code: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14"/></svg>`,
  server: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M12 3v4m0 10v4M4.5 12h4m7 0h4M6.7 6.7l2.8 2.8m5 5 2.8 2.8m0-10.6-2.8 2.8m-5 5-2.8 2.8"/><circle cx="12" cy="12" r="2.6"/></svg>`,
  database: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>`,
  layout: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M7 18a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17.4 10 3.5 3.5 0 0 1 17 18Z"/></svg>`,
  tool: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M14.5 6a3.5 3.5 0 1 0 4.6 4.6L21 12.5 12.5 21 3 11.5 9.5 5l2 2Z"/><path d="m7 12 2 2"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 5H5v2a3 3 0 0 0 3 3m8-5h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4m-3 3h6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true" ${stroke}><path d="m4 12 5 5L20 6"/></svg>`,
};
