import React from 'react';

/** Classic Windows 98-style shell icons (SVG pixel approximations). */

const base = {
  xmlns: 'http://www.w3.org/2000/svg',
  shapeRendering: 'crispEdges',
};

export const IconFolder = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#d8a017" d="M3 8h10l2 2h14v2H3z" />
    <path fill="#ffd24a" d="M3 12h26v14H3z" />
    <path fill="#c4890d" d="M3 12h26v2H3z" />
    <path fill="#fff6c8" d="M5 14h22v2H5z" />
    <path fill="#00000022" d="M3 24h26v2H3z" />
  </svg>
);

export const IconDocument = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#fff" d="M8 3h12l6 6v20H8z" />
    <path fill="#c0c0c0" d="M20 3v6h6z" />
    <path fill="#808080" d="M8 3h12v1H8zm0 25h18v1H8zM8 3v26H7V3z" />
    <path fill="#000080" d="M11 14h12v1H11zm0 3h12v1H11zm0 3h9v1H11z" />
  </svg>
);

export const IconNotepad = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#f8f4d8" d="M7 4h18v24H7z" />
    <path fill="#c0c0c0" d="M7 4h3v24H7z" />
    <path fill="#808080" d="M7 4h18v1H7zm0 23h18v1H7z" />
    <path fill="#fff" d="M8 2h2v4H8zm4 0h2v4h-2zm4 0h2v4h-2zm4 0h2v4h-2z" />
    <path fill="#000080" d="M12 10h10v1H12zm0 3h10v1H12zm0 3h10v1H12zm0 3h8v1H12z" />
    <path fill="#c00" d="M13 9v16h1V9z" />
  </svg>
);

export const IconMail = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#e8c84a" d="M4 10h24v14H4z" />
    <path fill="#fff6a8" d="M4 10l12 9 12-9v3L16 21 4 13z" />
    <path fill="#b89220" d="M4 10h24v2L16 20 4 12z" />
    <path fill="#808080" d="M4 10v14H3V10zm25 0v14h-1V10zM4 23h24v1H4z" />
  </svg>
);

export const IconComputer = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#808080" d="M5 5h22v16H5z" />
    <path fill="#000080" d="M7 7h18v12H7z" />
    <path fill="#00a8a8" d="M8 8h16v10H8z" />
    <path fill="#c0c0c0" d="M12 21h8v2h-8zm-4 3h16v3H8z" />
    <path fill="#fff" d="M10 25h2v1h-2z" />
    <path fill="#0a0" d="M13 25h2v1h-2z" />
  </svg>
);

export const IconMsDos = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M4 5h24v22H4z" />
    <path fill="#000080" d="M4 5h24v3H4z" />
    <path fill="#000" d="M6 10h20v14H6z" />
    <path fill="#c0c0c0" d="M8 13h2v2H8zm3 0h2v2h-2zm3 0h2v2h-2z" />
    <path fill="#0f0" d="M8 18h8v2H8zm0 3h1v2H8z" />
  </svg>
);

export const IconExe = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M5 6h22v20H5z" />
    <path fill="#000080" d="M5 6h22v4H5z" />
    <path fill="#fff" d="M7 7h8v2H7z" />
    <path fill="#c00" d="M23 7h2v2h-2z" />
    <path fill="#fff" d="M7 12h18v12H7z" />
    <path fill="#000080" d="M9 14h6v6H9z" />
    <path fill="#808080" d="M17 14h6v2h-6zm0 4h6v2h-6zm0 4h4v2h-4z" />
  </svg>
);

export const IconSnake = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M5 5h22v22H5z" />
    <path fill="#000080" d="M5 5h22v4H5z" />
    <path fill="#fff" d="M7 6h10v2H7z" />
    <path fill="#003300" d="M7 11h18v14H7z" />
    <path fill="#33cc33" d="M10 20h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2zm2 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z" />
    <path fill="#ffcc00" d="M10 22h2v2h-2z" />
    <path fill="#fff" d="M22 14h2v2h-2z" />
  </svg>
);

export const IconUser = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M6 4h20v24H6z" />
    <path fill="#000080" d="M6 4h20v3H6z" />
    <path fill="#fff" d="M8 5h8v1H8z" />
    <circle cx="16" cy="14" r="5" fill="#f0c8a0" />
    <path fill="#404040" d="M11 12h10v2c0 3-2 5-5 5s-5-2-5-5z" />
    <path fill="#000080" d="M9 22c0-3 3-5 7-5s7 2 7 5v4H9z" />
  </svg>
);

export const IconSpeaker = ({ size = 16, muted = false, level = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} aria-hidden="true">
    <path fill="#000" d="M2 6h3l3-3v10l-3-3H2z" />
    <path fill="#808080" d="M2 6h3v4H2z" />
    {!muted && level >= 1 && <path fill="#000" d="M10 6c1 1 1 3 0 4" stroke="#000" strokeWidth="1" fillOpacity="0" />}
    {!muted && level >= 2 && <path fill="none" stroke="#000" strokeWidth="1" d="M11.5 4.5c1.5 1.5 1.5 5.5 0 7" />}
    {!muted && level >= 3 && <path fill="none" stroke="#000" strokeWidth="1" d="M13 3c2.2 2 2.2 8 0 10" />}
    {muted && <path stroke="#c00" strokeWidth="1.5" d="M10 5l5 6M15 5l-5 6" />}
  </svg>
);

export const IconNetwork = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M1 2h6v5H1zm8 0h6v5H9z" />
    <path fill="#000080" d="M2 3h4v3H2zm8 0h4v3h-4z" />
    <path fill="#00a8a8" d="M2.5 3.5h3v2h-3zm8 0h3v2h-3z" />
    <path fill="#808080" d="M3 7h2v2H3zm8 0h2v2h-2z" />
    <path fill="#000" d="M4 9h8v1H4z" />
    <path fill="#c0c0c0" d="M6 10h4v3H6z" />
    <path fill="#000080" d="M7 11h2v1H7z" />
  </svg>
);

export const IconShutdown = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#808080" d="M6 6h20v14H6z" />
    <path fill="#000080" d="M8 8h16v10H8z" />
    <path fill="#001133" d="M9 9h14v8H9z" />
    <path fill="#fc0" d="M14 11h4v2h-1v3h-2v-3h-1z" />
    <path fill="#c0c0c0" d="M12 20h8v2h-8zm-3 3h14v3H9z" />
    <path fill="#c00" d="M11 24h2v1h-2z" />
  </svg>
);

export const IconGithub = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M4 4h24v24H4z" />
    <path fill="#000080" d="M4 4h24v4H4z" />
    <path fill="#fff" d="M6 5h10v2H6z" />
    <path fill="#000" d="M10 12c0-2 2-4 6-4s6 2 6 4c0 3-2 4-3 5v2h-6v-2c-1-1-3-2-3-5z" />
    <path fill="#404040" d="M13 23h6v3h-6z" />
  </svg>
);

export const IconLinkedIn = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#000080" d="M4 4h24v24H4z" />
    <path fill="#fff" d="M8 13h4v11H8zm2-6a2 2 0 110 4 2 2 0 010-4zM14 13h4v1.5c.8-1 2-1.8 4-1.8 3 0 4 2 4 5V24h-4v-5c0-1.5 0-3-2-3s-2 1.2-2 3v5h-4V13z" />
  </svg>
);

export const IconGlobe = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M4 4h24v24H4z" />
    <circle cx="16" cy="16" r="9" fill="#05a6f1" />
    <path fill="none" stroke="#fff" strokeWidth="1.5" d="M7 16h18M16 7c3 3 3 15 0 18M16 7c-3 3-3 15 0 18" />
    <ellipse cx="16" cy="16" rx="9" ry="4" fill="none" stroke="#fff" strokeWidth="1.5" />
  </svg>
);

export const IconMobile = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M10 2h12v28H10z" />
    <path fill="#000080" d="M11 5h10v18H11z" />
    <path fill="#00a8a8" d="M12 6h8v16h-8z" />
    <path fill="#404040" d="M14 26h4v2h-4z" />
  </svg>
);

export const IconChat = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M4 6h24v16H12l-4 5v-5H4z" />
    <path fill="#000080" d="M4 6h24v3H4z" />
    <path fill="#fff" d="M8 13h16v2H8zm0 4h12v2H8z" />
  </svg>
);

export const IconWallpaper = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#c0c0c0" d="M3 5h26v22H3z" />
    <path fill="#4a9ad4" d="M5 7h22v16H5z" />
    <path fill="#ffd24a" d="M20 10a3 3 0 110 6 3 3 0 010-6z" />
    <path fill="#80c10a" d="M5 18l6-5 5 4 4-3 7 6v3H5z" />
    <path fill="#000080" d="M3 5h26v2H3z" />
  </svg>
);

export const IconCheck = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} aria-hidden="true">
    <path fill="none" stroke="#000" strokeWidth="2" d="M3 8l3 3 7-7" />
  </svg>
);

export const IconChevronLeft = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" {...base} aria-hidden="true">
    <path fill="#000" d="M8 2L3 6l5 4z" />
  </svg>
);

export const IconChevronRight = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" {...base} aria-hidden="true">
    <path fill="#000" d="M4 2l5 4-5 4z" />
  </svg>
);

export const IconWarning = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <path fill="#fc0" d="M16 4L30 28H2z" />
    <path fill="#000" d="M15 12h2v8h-2zm0 10h2v2h-2z" />
  </svg>
);

export const IconSuccess = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} aria-hidden="true">
    <circle cx="16" cy="16" r="12" fill="#008000" />
    <path fill="none" stroke="#fff" strokeWidth="3" d="M8 16l5 5 11-11" />
  </svg>
);

export const ICONS = {
  about: IconUser,
  projects: IconFolder,
  skills: IconDocument,
  contact: IconMail,
  terminal: IconMsDos,
  snake: IconSnake,
  notepad: IconNotepad,
  shutdown: IconShutdown,
  computer: IconComputer,
  exe: IconExe,
  github: IconGithub,
  linkedin: IconLinkedIn,
  globe: IconGlobe,
  mobile: IconMobile,
  chat: IconChat,
  wallpaper: IconWallpaper,
  check: IconCheck,
  warning: IconWarning,
  success: IconSuccess,
};

export default ICONS;
