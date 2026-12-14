#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ASSETS_DIR = path.join(ROOT, "assets");

const THEMES = {
  winter: {
    name: "WINTER",
    label: "WINTER  /  SEASONAL EDITION",
    skyTop: "#050b16",
    skyMid: "#0b1a30",
    skyBot: "#153254",
    glow: "#7dd3fc",
    accent: "#38bdf8",
    accentSoft: "#bae6fd",
    ridge1: "#16324f",
    ridge2: "#0d2238",
    ridge3: "#071424",
    surface: "#081220",
    border: "#1c3858",
    cardBg: "081220",
    cardTitle: "38bdf8",
    cardText: "e2e8f0",
    cardIcon: "7dd3fc",
    cardBorder: "1c3858",
  },
  spring: {
    name: "SPRING",
    label: "SPRING  /  SAKURA EDITION",
    skyTop: "#130b1c",
    skyMid: "#281538",
    skyBot: "#472152",
    glow: "#f9a8d4",
    accent: "#f472b6",
    accentSoft: "#fbcfe8",
    ridge1: "#361a45",
    ridge2: "#241030",
    ridge3: "#14081c",
    surface: "#150c20",
    border: "#4a2459",
    cardBg: "150c20",
    cardTitle: "f472b6",
    cardText: "fdf2f8",
    cardIcon: "f9a8d4",
    cardBorder: "4a2459",
  },
  summer: {
    name: "SUMMER",
    label: "SUMMER  /  SOLSTICE EDITION",
    skyTop: "#051622",
    skyMid: "#0c3547",
    skyBot: "#195a66",
    glow: "#fde047",
    accent: "#fbbf24",
    accentSoft: "#fef08a",
    ridge1: "#0f3f52",
    ridge2: "#0a2b3a",
    ridge3: "#051923",
    surface: "#071a26",
    border: "#194d5e",
    cardBg: "071a26",
    cardTitle: "fbbf24",
    cardText: "f0fdfa",
    cardIcon: "fde047",
    cardBorder: "194d5e",
  },
  autumn: {
    name: "AUTUMN",
    label: "AUTUMN  /  EQUINOX EDITION",
    skyTop: "#140a07",
    skyMid: "#2d150e",
    skyBot: "#542414",
    glow: "#fdba74",
    accent: "#fb923c",
    accentSoft: "#fed7aa",
    ridge1: "#3d1c11",
    ridge2: "#28110a",
    ridge3: "#160905",
    surface: "#160b07",
    border: "#592817",
    cardBg: "160b07",
    cardTitle: "fb923c",
    cardText: "fff7ed",
    cardIcon: "fdba74",
    cardBorder: "592817",
  },
};

function resolveSeason(choice) {
  if (choice && choice !== "auto" && THEMES[choice]) return choice;
  const month = new Date().getUTCMonth() + 1;
  if (month === 12 || month === 1 || month === 2) return "winter";
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  return "autumn";
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildStars(season) {
  if (season === "summer") return "";
  const pts = [
    [90, 52, 1.1], [175, 88, 0.8], [260, 42, 1.3], [355, 112, 0.9],
    [440, 64, 1.2], [530, 38, 0.8], [615, 95, 1.4], [710, 48, 1.0],
    [795, 118, 0.85], [885, 58, 1.2], [965, 84, 0.9], [1110, 46, 1.15],
    [1155, 134, 0.8], [140, 148, 0.95], [485, 138, 0.85], [760, 156, 1.05],
  ];
  return pts
    .map(
      ([x, y, r], i) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" opacity="${(0.28 + (i % 4) * 0.14).toFixed(2)}"/>`
    )
    .join("\n    ");
}

function buildParticles(season) {
  const specs = [
    [42, 6.2, 0.1, 1.1], [95, 8.4, 2.3, 0.7], [148, 5.8, 1.2, 1.25],
    [202, 7.6, 3.8, 0.8], [258, 6.5, 0.5, 1.0], [312, 9.1, 4.1, 0.65],
    [366, 6.0, 2.0, 1.15], [420, 7.9, 1.0, 0.85], [474, 5.5, 3.2, 1.2],
    [528, 8.6, 0.7, 0.75], [582, 6.8, 2.7, 1.0], [636, 7.4, 4.5, 0.9],
    [690, 5.9, 1.6, 1.15], [744, 8.8, 3.0, 0.7], [798, 6.4, 0.3, 1.05],
    [852, 7.7, 2.4, 0.85], [906, 5.7, 4.0, 1.2], [960, 8.2, 1.4, 0.75],
    [1014, 6.6, 3.5, 1.0], [1068, 7.3, 0.9, 0.9], [1122, 6.1, 2.8, 1.15],
    [1170, 8.5, 1.9, 0.75], [70, 9.4, 5.1, 0.6], [176, 6.9, 4.8, 0.95],
    [284, 8.1, 5.5, 0.7], [392, 6.3, 4.4, 1.05], [500, 9.0, 5.9, 0.65],
    [608, 6.7, 5.0, 0.95], [716, 8.3, 4.7, 0.75], [824, 6.0, 5.3, 1.1],
    [932, 8.9, 4.2, 0.7], [1040, 6.5, 5.7, 1.0], [1146, 7.8, 4.9, 0.85],
    [122, 7.2, 2.6, 0.9], [338, 5.6, 3.7, 1.1], [554, 7.5, 1.8, 0.85],
    [770, 6.2, 3.9, 1.05], [986, 7.1, 2.1, 0.9], [1094, 5.8, 3.3, 1.15],
    [230, 8.7, 1.5, 0.7], [446, 7.0, 2.9, 0.95], [662, 5.4, 0.8, 1.2],
    [878, 8.0, 3.6, 0.8], [1004, 6.9, 4.6, 0.95],
  ];

  return specs
    .map(([x, dur, delay, scale], idx) => {
      if (season === "winter") {
        const r = (2.8 * scale).toFixed(2);
        const opacity = idx % 3 === 0 ? "0.9" : idx % 3 === 1 ? "0.62" : "0.38";
        return `<g style="animation: fallSway ${dur}s linear -${delay}s infinite;"><circle cx="${x}" cy="-14" r="${r}" fill="#ffffff" opacity="${opacity}"/></g>`;
      }
      if (season === "spring") {
        const rx = (5.8 * scale).toFixed(2);
        const ry = (3.1 * scale).toFixed(2);
        const color = idx % 2 === 0 ? "#f9a8d4" : "#fbcfe8";
        return `<g style="animation: fallSway ${dur}s linear -${delay}s infinite;"><ellipse cx="${x}" cy="-16" rx="${rx}" ry="${ry}" fill="${color}" opacity="0.8" transform="rotate(${(idx * 41) % 180} ${x} -16)"/></g>`;
      }
      if (season === "summer") {
        const r = (2.6 * scale).toFixed(2);
        const color = idx % 2 === 0 ? "#fde047" : "#fef08a";
        return `<g style="animation: riseGlow ${dur}s ease-in-out -${delay}s infinite;"><circle cx="${x}" cy="590" r="${r}" fill="${color}" opacity="0.78"/></g>`;
      }
      const color = idx % 3 === 0 ? "#fb923c" : idx % 3 === 1 ? "#f59e0b" : "#dc2626";
      const s = scale;
      const d = `M ${x} -16 l ${4 * s} ${6 * s} l ${5 * s} -${2 * s} l -${3 * s} ${6 * s} l ${4 * s} ${4 * s} l -${6 * s} ${2 * s} l -${4 * s} ${5 * s} l -${4 * s} -${5 * s} l -${6 * s} -${2 * s} l ${4 * s} -${4 * s} l -${3 * s} -${6 * s} l ${5 * s} ${2 * s} z`;
      return `<g style="animation: fallSway ${dur}s linear -${delay}s infinite;"><path d="${d}" fill="${color}" opacity="0.86"/></g>`;
    })
    .join("\n    ");
}

function buildSeasonScenery(season, theme) {
  if (season === "winter") {
    return `
    <!-- Aurora borealis ribbons -->
    <g style="animation: auroraPulse 9s ease-in-out infinite;">
      <path d="M-40,175 Q240,95 540,165 T1240,115 L1240,245 Q920,210 610,255 T-40,235 Z" fill="url(#auroraGrad)" opacity="0.55"/>
    </g>
    <!-- Crescent moon -->
    <circle cx="1010" cy="118" r="42" fill="#e0f2fe" opacity="0.9"/>
    <circle cx="992" cy="108" r="39" fill="${theme.skyMid}"/>
    <!-- Snow-capped mountain layers -->
    <path d="M0,435 L140,320 L270,395 L430,285 L610,390 L790,265 L960,370 L1100,295 L1200,360 L1200,580 L0,580 Z" fill="${theme.ridge1}"/>
    <path d="M430,285 L478,318 L452,324 L430,308 L404,322 L386,318 Z" fill="#e0f2fe" opacity="0.35"/>
    <path d="M790,265 L846,304 L816,310 L790,292 L760,308 L740,304 Z" fill="#e0f2fe" opacity="0.4"/>
    <path d="M0,475 Q210,415 440,468 T920,445 T1200,462 L1200,580 L0,580 Z" fill="${theme.ridge2}"/>
    <path d="M0,518 Q320,480 650,514 T1200,498 L1200,580 L0,580 Z" fill="${theme.ridge3}"/>
    <!-- Pine silhouettes & cabin glow -->
    <path d="M935,488 L952,442 L969,488 Z M962,492 L982,430 L1002,492 Z M1055,494 L1074,436 L1093,494 Z M1088,496 L1104,452 L1120,496 Z" fill="${theme.ridge3}"/>
    <rect x="1014" y="468" width="32" height="22" rx="2" fill="${theme.ridge3}"/>
    <polygon points="1010,468 1030,452 1050,468" fill="${theme.ridge3}"/>
    <rect x="1025" y="474" width="10" height="9" rx="1" fill="#fbbf24" opacity="0.92"/>`;
  }

  if (season === "spring") {
    return `
    <circle cx="990" cy="128" r="56" fill="url(#orbGlow)" opacity="0.7"/>
    <circle cx="990" cy="128" r="34" fill="#fdf2f8" opacity="0.88"/>
    <path d="M0,420 Q240,340 520,395 T1010,360 L1200,390 L1200,580 L0,580 Z" fill="${theme.ridge1}"/>
    <path d="M0,470 Q310,410 640,462 T1200,442 L1200,580 L0,580 Z" fill="${theme.ridge2}"/>
    <path d="M0,518 Q360,485 740,514 T1200,498 L1200,580 L0,580 Z" fill="${theme.ridge3}"/>
    <!-- Stylized sakura branch on right -->
    <path d="M1200,250 Q1060,295 950,260 Q890,242 840,268" stroke="#1e0c29" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M1070,274 Q1025,235 975,220" stroke="#1e0c29" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <circle cx="842" cy="266" r="10" fill="#f9a8d4" opacity="0.85"/>
    <circle cx="910" cy="252" r="13" fill="#fbcfe8" opacity="0.8"/>
    <circle cx="975" cy="220" r="11" fill="#f472b6" opacity="0.85"/>
    <circle cx="1032" cy="244" r="14" fill="#f9a8d4" opacity="0.82"/>
    <circle cx="1115" cy="264" r="15" fill="#fbcfe8" opacity="0.78"/>`;
  }

  if (season === "summer") {
    return `
    <circle cx="980" cy="365" r="96" fill="url(#orbGlow)" opacity="0.95"/>
    <circle cx="980" cy="365" r="46" fill="#fef08a" opacity="0.92"/>
    <!-- Ocean horizon & shimmer -->
    <rect x="0" y="425" width="1200" height="155" fill="${theme.ridge2}"/>
    <line x1="910" y1="446" x2="1050" y2="446" stroke="#fef08a" stroke-width="3" opacity="0.55" stroke-linecap="round"/>
    <line x1="935" y1="464" x2="1025" y2="464" stroke="#fde047" stroke-width="2.5" opacity="0.45" stroke-linecap="round"/>
    <line x1="955" y1="482" x2="1005" y2="482" stroke="#fde047" stroke-width="2" opacity="0.35" stroke-linecap="round"/>
    <path d="M0,410 Q220,365 460,425 L0,425 Z" fill="${theme.ridge1}"/>
    <path d="M0,510 Q360,482 760,515 T1200,498 L1200,580 L0,580 Z" fill="${theme.ridge3}"/>`;
  }

  return `
    <circle cx="990" cy="140" r="78" fill="url(#orbGlow)" opacity="0.65"/>
    <circle cx="990" cy="140" r="38" fill="#fed7aa" opacity="0.86"/>
    <path d="M0,415 Q260,335 550,395 T1040,355 L1200,388 L1200,580 L0,580 Z" fill="${theme.ridge1}"/>
    <path d="M0,468 Q300,415 650,462 T1200,444 L1200,580 L0,580 Z" fill="${theme.ridge2}"/>
    <path d="M0,518 Q360,484 740,514 T1200,498 L1200,580 L0,580 Z" fill="${theme.ridge3}"/>`;
}

function buildHeroSvg(season, theme) {
  const stars = buildStars(season);
  const scenery = buildSeasonScenery(season, theme);
  const particles = buildParticles(season);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 580" width="1200" height="580" role="img" aria-label="Uwuh (hey-its-D) ${theme.name} Profile">
  <defs>
    <linearGradient id="sky" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.skyTop}"/>
      <stop offset="52%" stop-color="${theme.skyMid}"/>
      <stop offset="100%" stop-color="${theme.skyBot}"/>
    </linearGradient>
    <linearGradient id="auroraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0"/>
      <stop offset="35%" stop-color="#38bdf8" stop-opacity="0.35"/>
      <stop offset="68%" stop-color="#34d399" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#818cf8" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${theme.glow}" stop-opacity="0.9"/>
      <stop offset="55%" stop-color="${theme.accent}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${theme.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ambient" cx="82%" cy="22%" r="52%">
      <stop offset="0%" stop-color="${theme.glow}" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="${theme.skyTop}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="clip">
      <rect x="0" y="0" width="1200" height="580" rx="22" ry="22"/>
    </clipPath>
    <style>
      @keyframes fallSway {
        0% { transform: translate3d(0px, 0px, 0px); opacity: 0; }
        10% { opacity: 1; }
        50% { transform: translate3d(24px, 300px, 0px); }
        88% { opacity: 0.9; }
        100% { transform: translate3d(-12px, 610px, 0px); opacity: 0; }
      }
      @keyframes riseGlow {
        0% { transform: translate3d(0px, 0px, 0px); opacity: 0; }
        18% { opacity: 0.85; }
        50% { transform: translate3d(-18px, -300px, 0px); opacity: 0.9; }
        100% { transform: translate3d(14px, -605px, 0px); opacity: 0; }
      }
      @keyframes auroraPulse {
        0%, 100% { transform: translateY(0px) scaleY(1); opacity: 0.55; }
        50% { transform: translateY(-10px) scaleY(1.08); opacity: 0.8; }
      }
      .mono {
        font: 600 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        letter-spacing: 2px;
        fill: ${theme.accentSoft};
      }
      .hero-name {
        font: 800 66px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #ffffff;
        letter-spacing: -1.5px;
      }
      .hero-handle {
        font: 500 22px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: ${theme.accent};
      }
      .hero-bio {
        font: 400 19px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #cbd5e1;
      }
      .bar-label {
        font: 600 13.5px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #f1f5f9;
      }
      .bar-sub {
        font: 400 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: #94a3b8;
      }
    </style>
  </defs>

  <g clip-path="url(#clip)">
    <rect width="1200" height="580" fill="url(#sky)"/>
    <rect width="1200" height="580" fill="url(#ambient)"/>
    ${stars}
    ${scenery}
    ${particles}

    <!-- Subtle outer border -->
    <rect x="0.75" y="0.75" width="1198.5" height="578.5" rx="22" ry="22" fill="none" stroke="${theme.border}" stroke-width="1.5"/>

    <!-- Top seasonal status indicator -->
    <circle cx="80" cy="76" r="5" fill="${theme.accent}"/>
    <circle cx="80" cy="76" r="10" fill="${theme.accent}" opacity="0.22"/>
    <text x="102" y="80" class="mono">${escapeXml(theme.label)}</text>

    <!-- Main typography -->
    <text x="74" y="182" class="hero-name">Uwuh</text>
    <text x="272" y="182" class="hero-handle">@hey-its-D</text>

    <text x="76" y="232" class="hero-bio">Systems &amp; automation developer building lightweight Chromium bridges,</text>
    <text x="76" y="262" class="hero-bio">local-first MCP servers, and zero-dependency Rust tooling.</text>

    <!-- Frosted bottom capability bar -->
    <rect x="74" y="458" width="1052" height="68" rx="14" fill="${theme.surface}" fill-opacity="0.78" stroke="${theme.border}" stroke-width="1"/>

    <!-- Col 1 -->
    <path d="M112,482 l10,-6 l10,6 v12 l-10,6 l-10,-6 z" fill="none" stroke="${theme.accent}" stroke-width="1.8"/>
    <text x="148" y="488" class="bar-label">Rust Native Binaries</text>
    <text x="148" y="507" class="bar-sub">Single executable, zero runtime bloat</text>

    <line x1="425" y1="472" x2="425" y2="512" stroke="${theme.border}" stroke-width="1"/>

    <!-- Col 2 -->
    <circle cx="462" cy="492" r="10" fill="none" stroke="${theme.accent}" stroke-width="1.8"/>
    <circle cx="462" cy="492" r="3.5" fill="${theme.accent}"/>
    <text x="488" y="488" class="bar-label">Chromium CDP</text>
    <text x="488" y="507" class="bar-sub">Real browser sessions &amp; overlays</text>

    <line x1="775" y1="472" x2="775" y2="512" stroke="${theme.border}" stroke-width="1"/>

    <!-- Col 3 -->
    <rect x="802" y="482" width="20" height="20" rx="4" fill="none" stroke="${theme.accent}" stroke-width="1.8"/>
    <path d="M808,492 h8 M812,488 v8" stroke="${theme.accent}" stroke-width="1.8" stroke-linecap="round"/>
    <text x="838" y="488" class="bar-label">Model Context Protocol</text>
    <text x="838" y="507" class="bar-sub">Open-source AGPL-3.0 workflows</text>
  </g>
</svg>
`;
}

function buildFeaturedWorkSvg(theme) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 210" width="1200" height="210" role="img" aria-label="Featured Project: Browser Bridge">
  <defs>
    <clipPath id="fwclip">
      <rect x="0" y="0" width="1200" height="210" rx="18" ry="18"/>
    </clipPath>
    <style>
      .eyebrow {
        font: 600 11px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        letter-spacing: 1.8px;
        fill: ${theme.accent};
      }
      .ptitle {
        font: 700 28px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #ffffff;
      }
      .pdesc {
        font: 400 15px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #cbd5e1;
      }
      .tag {
        font: 600 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: ${theme.accentSoft};
      }
      .flow-box {
        font: 600 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: #f8fafc;
      }
    </style>
  </defs>
  <g clip-path="url(#fwclip)">
    <rect width="1200" height="210" fill="${theme.surface}"/>
    <rect x="0.75" y="0.75" width="1198.5" height="208.5" rx="18" ry="18" fill="none" stroke="${theme.border}" stroke-width="1.5"/>

    <!-- Left content -->
    <text x="48" y="46" class="eyebrow">FEATURED REPOSITORY  /  HEY-ITS-D/BROWSER-BRIDGE</text>
    <text x="48" y="86" class="ptitle">Browser Bridge</text>
    <text x="48" y="118" class="pdesc">Universal Chromium MCP + CDP bridge for Brave, Chrome, and Edge.</text>
    <text x="48" y="140" class="pdesc">Single-binary Rust server (~1.5 MB), live human-like cursor overlay, and instant take-control.</text>

    <!-- Metadata pills -->
    <rect x="48" y="158" width="84" height="28" rx="6" fill="${theme.skyMid}" stroke="${theme.border}" stroke-width="1"/>
    <text x="90" y="176" text-anchor="middle" class="tag">v2.1.7</text>

    <rect x="142" y="158" width="108" height="28" rx="6" fill="${theme.skyMid}" stroke="${theme.border}" stroke-width="1"/>
    <text x="196" y="176" text-anchor="middle" class="tag">AGPL-3.0</text>

    <rect x="260" y="158" width="136" height="28" rx="6" fill="${theme.skyMid}" stroke="${theme.border}" stroke-width="1"/>
    <text x="328" y="176" text-anchor="middle" class="tag">RUST + MV3</text>

    <!-- Right minimal architecture flow -->
    <rect x="752" y="42" width="400" height="126" rx="12" fill="${theme.skyTop}" stroke="${theme.border}" stroke-width="1"/>

    <rect x="774" y="64" width="104" height="34" rx="7" fill="${theme.skyMid}" stroke="${theme.accent}" stroke-width="1"/>
    <text x="826" y="85" text-anchor="middle" class="flow-box">AI Agent</text>

    <line x1="878" y1="81" x2="906" y2="81" stroke="${theme.accent}" stroke-width="1.5"/>

    <rect x="906" y="64" width="104" height="34" rx="7" fill="${theme.skyMid}" stroke="${theme.border}" stroke-width="1"/>
    <text x="958" y="85" text-anchor="middle" class="flow-box">Rust MCP</text>

    <line x1="1010" y1="81" x2="1038" y2="81" stroke="${theme.accent}" stroke-width="1.5"/>

    <rect x="1038" y="64" width="92" height="34" rx="7" fill="${theme.skyMid}" stroke="${theme.border}" stroke-width="1"/>
    <text x="1084" y="85" text-anchor="middle" class="flow-box">Chromium</text>

    <text x="952" y="136" text-anchor="middle" class="eyebrow">OPEN REPOSITORY  -&gt;</text>
  </g>
</svg>
`;
}

function buildTerminalSvg(season, theme) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 310" width="1200" height="310" role="img" aria-label="Neofetch Terminal Profile Card">
  <defs>
    <clipPath id="termclip">
      <rect x="0" y="0" width="1200" height="310" rx="18" ry="18"/>
    </clipPath>
    <style>
      @keyframes blink {
        0%, 49% { opacity: 1; }
        50%, 100% { opacity: 0; }
      }
      .tbar {
        font: 500 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: #64748b;
      }
      .prompt {
        font: 600 14px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: ${theme.accent};
      }
      .cmd {
        font: 500 14px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: #e2e8f0;
      }
      .tkey {
        font: 700 14px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: ${theme.accent};
      }
      .tval {
        font: 400 14px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        fill: #cbd5e1;
      }
      .cursor {
        animation: blink 1.1s step-end infinite;
      }
    </style>
  </defs>
  <g clip-path="url(#termclip)">
    <rect width="1200" height="310" fill="#090d16"/>
    <rect width="1200" height="38" fill="#0d1320"/>
    <line x1="0" y1="38" x2="1200" y2="38" stroke="${theme.border}" stroke-width="1"/>
    <rect x="0.75" y="0.75" width="1198.5" height="308.5" rx="18" ry="18" fill="none" stroke="${theme.border}" stroke-width="1.5"/>

    <!-- Window controls -->
    <circle cx="24" cy="19" r="5.5" fill="#ef4444" opacity="0.85"/>
    <circle cx="42" cy="19" r="5.5" fill="#f59e0b" opacity="0.85"/>
    <circle cx="60" cy="19" r="5.5" fill="#10b981" opacity="0.85"/>
    <text x="600" y="23" text-anchor="middle" class="tbar">uwuh@hey-its-D: ~ (zsh)</text>

    <!-- Left geometric emblem -->
    <rect x="44" y="62" width="212" height="212" rx="16" fill="${theme.surface}" stroke="${theme.border}" stroke-width="1"/>
    <path d="M106,104 L156,104 C194,104 216,128 216,168 C216,208 194,232 156,232 L106,232 Z" fill="none" stroke="${theme.accent}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M130,132 L154,132 C176,132 188,146 188,168 C188,190 176,204 154,204 L130,204 Z" fill="${theme.accent}" opacity="0.22"/>
    <circle cx="106" cy="168" r="7" fill="${theme.accent}"/>

    <!-- Right neofetch rows -->
    <text x="296" y="78" class="prompt">uwuh@hey-its-D</text>
    <text x="422" y="78" class="cmd">~ % fetch --profile</text>
    <line x1="296" y1="90" x2="1152" y2="90" stroke="${theme.border}" stroke-width="1"/>

    <text x="296" y="118" class="tkey">user</text>
    <text x="412" y="118" class="tval">Uwuh (@hey-its-D)</text>

    <text x="296" y="144" class="tkey">focus</text>
    <text x="412" y="144" class="tval">Autonomous AI Tooling, Chromium CDP Bridges, Native Rust</text>

    <text x="296" y="170" class="tkey">flagship</text>
    <text x="412" y="170" class="tval">Browser Bridge (hey-its-D/browser-bridge)</text>

    <text x="296" y="196" class="tkey">stack</text>
    <text x="412" y="196" class="tval">Rust, JavaScript (ES2024 / MV3), TypeScript, Node.js, Linux</text>

    <text x="296" y="222" class="tkey">license</text>
    <text x="412" y="222" class="tval">GNU AGPL-3.0-or-later (Open Source)</text>

    <text x="296" y="248" class="tkey">season</text>
    <text x="412" y="248" class="tval">${escapeXml(theme.label)}</text>

    <text x="296" y="278" class="prompt">uwuh@hey-its-D</text>
    <text x="422" y="278" class="cmd">~ %</text>
    <rect x="454" y="265" width="9" height="16" fill="${theme.accent}" class="cursor"/>
  </g>
</svg>
`;
}

function buildFooterSvg(theme) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 72" width="1200" height="72" role="img" aria-label="Seasonal Footer">
  <defs>
    <clipPath id="fclip">
      <rect x="0" y="0" width="1200" height="72" rx="14" ry="14"/>
    </clipPath>
    <style>
      .ftext {
        font: 600 11.5px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        letter-spacing: 1.6px;
        fill: ${theme.accentSoft};
      }
    </style>
  </defs>
  <g clip-path="url(#fclip)">
    <rect width="1200" height="72" fill="${theme.surface}"/>
    <path d="M0,38 C280,66 560,12 860,44 C1020,60 1120,34 1200,26 L1200,72 L0,72 Z" fill="${theme.skyMid}" opacity="0.65"/>
    <rect x="0.75" y="0.75" width="1198.5" height="70.5" rx="14" ry="14" fill="none" stroke="${theme.border}" stroke-width="1.5"/>
    <text x="600" y="41" text-anchor="middle" class="ftext">ACTIVE THEME: ${escapeXml(theme.name)}  /  AUTO-UPDATES EVERY SEASON VIA GITHUB ACTIONS</text>
  </g>
</svg>
`;
}

function buildReadme(theme) {
  return `<div align="center">

<img src="assets/hero-scene.svg" alt="Uwuh (hey-its-D) Seasonal Hero" width="100%" />

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3200&pause=1000&color=${theme.cardTitle}&center=true&vCenter=true&width=720&height=44&lines=Building+Universal+Chromium+Bridges+for+AI+Agents;Single-Binary+Rust+MCP+Servers+%26+Zero-Bloat+Tooling;Open-Source+Software+Under+GNU+AGPL-3.0" alt="Typing SVG" />

</div>

<br/>

<div align="center">
  <img src="assets/terminal-card.svg" alt="Neofetch Terminal Profile" width="100%" />
</div>

<br/>

<div align="center">
  <a href="https://github.com/hey-its-D/browser-bridge">
    <img src="assets/featured-work.svg" alt="Browser Bridge - Featured Repository" width="100%" />
  </a>
</div>

<br/>

<div align="center">
  <img src="https://skillicons.dev/icons?i=rust,js,ts,nodejs,html,css,git,github,linux,vscode&theme=dark&perline=10" alt="Tech Stack" />
</div>

<br/>

<div align="center">
  <img src="profile-3d-contrib/profile-season-animate.svg" alt="3D Seasonal Contribution Graph" width="100%" />
</div>

<br/>

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hey-its-D/hey-its-D/output/github-contribution-grid-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/hey-its-D/hey-its-D/output/github-contribution-grid-snake.svg" />
    <img alt="Contribution Snake Animation" src="https://raw.githubusercontent.com/hey-its-D/hey-its-D/output/github-contribution-grid-snake-dark.svg" width="100%" />
  </picture>
</div>

<br/>

<div align="center">
  <img src="https://github-readme-activity-graph.vercel.app/graph?username=hey-its-D&bg_color=${theme.cardBg}&color=${theme.cardTitle}&line=${theme.cardTitle}&point=${theme.cardText}&area=true&hide_border=false&border_color=${theme.cardBorder}&radius=14" alt="Activity Graph" width="100%" />
</div>

<br/>

<div align="center">
  <img height="175" src="https://github-readme-stats.vercel.app/api?username=hey-its-D&show_icons=true&hide_border=false&bg_color=${theme.cardBg}&title_color=${theme.cardTitle}&text_color=${theme.cardText}&icon_color=${theme.cardIcon}&border_color=${theme.cardBorder}&border_radius=14" alt="GitHub Stats"/>
  <img height="175" src="https://github-readme-stats.vercel.app/api/top-langs/?username=hey-its-D&layout=compact&hide_border=false&bg_color=${theme.cardBg}&title_color=${theme.cardTitle}&text_color=${theme.cardText}&border_color=${theme.cardBorder}&border_radius=14" alt="Top Languages"/>
</div>

<div align="center">
  <img src="https://streak-stats.demolab.com/?user=hey-its-D&background=${theme.cardBg}&border=${theme.cardBorder}&stroke=${theme.cardBorder}&ring=${theme.cardTitle}&fire=${theme.cardTitle}&currStreakNum=${theme.cardText}&sideNums=${theme.cardText}&currStreakLabel=${theme.cardTitle}&sideLabels=${theme.cardText}&dates=${theme.cardText}&border_radius=14" alt="GitHub Streak"/>
</div>

<br/>

<details>
<summary><strong>Seasonal Automation Schedule</strong></summary>

This profile automatically switches its animated scenery, terminal palette, and analytics colors on the 1st of every month via [\`.github/workflows/seasonal-theme.yml\`](.github/workflows/seasonal-theme.yml):

| Months | Season | Scene |
| :--- | :--- | :--- |
| **Dec - Feb** | Winter | Arctic Aurora, Snow-Capped Mountains & Falling Snow |
| **Mar - May** | Spring | Twilight Blossom Branch & Drifting Sakura Petals |
| **Jun - Aug** | Summer | Ocean Solstice Horizon & Rising Fireflies |
| **Sep - Nov** | Autumn | Amber Dusk Ridges & Falling Maple Leaves |

</details>

<div align="center">
  <img src="assets/footer-bar.svg" alt="Seasonal Footer" width="100%" />
</div>
`;
}

const argIdx = process.argv.indexOf("--season");
const choice = argIdx !== -1 ? process.argv[argIdx + 1] : "auto";
const season = resolveSeason(choice);
const theme = THEMES[season];

fs.mkdirSync(ASSETS_DIR, { recursive: true });
fs.writeFileSync(path.join(ASSETS_DIR, "hero-scene.svg"), buildHeroSvg(season, theme), "utf8");
fs.writeFileSync(path.join(ASSETS_DIR, "terminal-card.svg"), buildTerminalSvg(season, theme), "utf8");
fs.writeFileSync(path.join(ASSETS_DIR, "featured-work.svg"), buildFeaturedWorkSvg(theme), "utf8");
fs.writeFileSync(path.join(ASSETS_DIR, "footer-bar.svg"), buildFooterSvg(theme), "utf8");
fs.writeFileSync(path.join(ROOT, "README.md"), buildReadme(theme), "utf8");

console.log(`Generated seasonal profile for: ${season} (${theme.label})`);
