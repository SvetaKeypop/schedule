(function () {
  const SVG_NS = "http://www.w3.org/2000/svg";

  const icons = {
    brand: `
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="3" width="14" height="18" rx="2.2" fill="#fff"/>
        <rect x="4" y="3" width="3.2" height="18" rx="1" fill="rgba(0,0,0,0.18)"/>
        <path d="M9.5 8.5H15M9.5 12H15M9.5 15.5H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`,
    chevronLeft: `
      <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
        <path d="M11 4L5 10L11 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    chevronRight: `
      <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
        <path d="M5 4L11 10L5 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    pin: `
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path d="M5.5 1C3.5 1 2 2.5 2 4.4C2 6.8 5.5 10.5 5.5 10.5C5.5 10.5 9 6.8 9 4.4C9 2.5 7.5 1 5.5 1Z" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="5.5" cy="4.4" r="1.2" fill="currentColor"/>
      </svg>`,
    check: `
      <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
        <path d="M1 4.5L3.5 7L8 1.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    arrow: `
      <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
        <path d="M1 1L5 5L1 9" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      </svg>`,
    back: `
      <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
        <path d="M7 1L1 7L7 13" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    sun: `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="3" stroke="currentColor" stroke-width="1.5"/>
        <path d="M9 2V3.5M9 14.5V16M2 9H3.5M14.5 9H16M4 4L5 5M13 13L14 14M4 14L5 13M13 5L14 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
    moon: `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M14.5 11C13.5 11.3 12.5 11.5 11.5 11.5C7.9 11.5 5 8.6 5 5C5 4 5.2 3 5.5 2C3.4 2.8 2 4.8 2 7.2C2 10.4 4.6 13 7.8 13C10.2 13 12.2 11.6 14.5 11Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>`,
    info: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="8" cy="5.2" r="0.8" fill="currentColor"/>
        <path d="M8 7.5V11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`,
    bigCheck: `
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M2 7L6 11L12 3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    journal: `
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3.5" y="3" width="14" height="16" rx="2.2" stroke="currentColor" stroke-width="1.6"/>
        <path d="M7 7.5H14M7 11H14M7 14.5H11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        <rect x="3.5" y="3" width="3" height="16" rx="1" fill="currentColor" fill-opacity="0.15"/>
      </svg>`,
    gear: `
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="3" stroke="currentColor" stroke-width="1.6"/>
        <path d="M11 2.5V4.5M11 17.5V19.5M4.5 11H2.5M19.5 11H17.5M5.7 5.7L7.1 7.1M14.9 14.9L16.3 16.3M5.7 16.3L7.1 14.9M14.9 7.1L16.3 5.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
  };

  window.ICONS = icons;
})();
