#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ASSETS_DIR = path.join(ROOT, "assets");

const THEMES = {
  winter: {
    name: "Winter",
    emoji: "❄️",
    badgeLabel: "Winter Snowfall Edition",
    tagline: "Quiet snowy nights, crisp Rust binaries & autonomous browser bridges",
    skyTop: "#071324",
    skyMid: "#0f2744",
    skyBot: "#1b3f66",
    glow: "#7dd3fc",
    accent: "#38bdf8",
    accentSoft: "#bae6fd",
    hillBack: "#132c47",
    hillFront: "#0a1c30",
    pillBg: "rgba(56, 189, 248, 0.16)",
    pillBorder: "rgba(186, 230, 253, 0.35)",
    cardBg: "0b1628",
    cardTitle: "38bdf8",
    cardText: "e2e8f0",
    cardIcon: "7dd3fc",
    cardBorder: "1e3a5f",
    badgeHex: "38bdf8",
    wave1: "#0f2744",
    wave2: "#1b3f66",
    wave3: "#38bdf8",
  },
  spring: {
    name: "Spring",
    emoji: "🌸",
    badgeLabel: "Spring Sakura Edition",
    tagline: "Blooming sakura petals, fresh ideas & fast Chromium automation",
    skyTop: "#1c1229",
    skyMid: "#351d47",
    skyBot: "#592b5e",
    glow: "#f9a8d4",
    accent: "#f472b6",
    accentSoft: "#fbcfe8",
    hillBack: "#2f193d",
    hillFront: "#1c0e26",
    pillBg: "rgba(244, 114, 182, 0.16)",
    pillBorder: "rgba(251, 207, 232, 0.38)",
    cardBg: "1b1126",
    cardTitle: "f472b6",
    cardText: "fdf2f8",
    cardIcon: "f9a8d4",
    cardBorder: "5b2b63",
    badgeHex: "f472b6",
    wave1: "#351d47",
    wave2: "#592b5e",
    wave3: "#f472b6",
  },
  summer: {
    name: "Summer",
    emoji: "☀️",
    badgeLabel: "Summer Golden Hour Edition",
    tagline: "Warm golden rays, ocean breeze & zero-bloat developer tools",
    skyTop: "#071f2e",
    skyMid: "#0e4359",
    skyBot: "#1f6f78",
    glow: "#fde047",
    accent: "#fbbf24",
    accentSoft: "#fef08a",
    hillBack: "#0d3849",
    hillFront: "#06212e",
    pillBg: "rgba(251, 191, 36, 0.16)",
    pillBorder: "rgba(254, 240, 138, 0.38)",
    cardBg: "091d2b",
    cardTitle: "fbbf24",
    cardText: "f0fdfa",
    cardIcon: "fde047",
    cardBorder: "1b5768",
    badgeHex: "f59e0b",
    wave1: "#0e4359",
    wave2: "#1f6f78",
    wave3: "#fbbf24",
  },
  autumn: {
    name: "Autumn",
    emoji: "🍂",
    badgeLabel: "Autumn Maple Edition",
    tagline: "Falling amber leaves, cozy evenings & resilient open-source craft",
    skyTop: "#1c100b",
    skyMid: "#3b1d12",
    skyBot: "#692e18",
    glow: "#fdba74",
    accent: "#fb923c",
    accentSoft: "#fed7aa",
    hillBack: "#34190f",
    hillFront: "#1e0d07",
    pillBg: "rgba(251, 146, 60, 0.16)",
    pillBorder: "rgba(254, 215, 170, 0.38)",
    cardBg: "1b100b",
    cardTitle: "fb923c",
    cardText: "fff7ed",
    cardIcon: "fdba74",
    cardBorder: "6c3219",
    badgeHex: "f97316",
    wave1: "#3b1d12",
    wave2: "#692e18",
    wave3: "#fb923c",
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

function buildParticles(season) {
  const specs = [
    [65, 5.2, 0.0, 1.0], [130, 6.4, 1.4, 0.8], [205, 4.8, 0.6, 1.15],
    [280, 7.1, 2.2, 0.75], [345, 5.6, 0.9, 0.95], [420, 6.8, 3.1, 0.85],
    [495, 5.0, 1.7, 1.1], [560, 7.4, 0.3, 0.7], [635, 5.8, 2.6, 1.0],
    [710, 6.2, 1.1, 0.9], [785, 4.9, 2.9, 1.15], [850, 6.9, 0.5, 0.8],
    [920, 5.5, 1.9, 1.05], [985, 7.2, 2.4, 0.75], [1055, 5.3, 0.8, 1.1],
    [1125, 6.1, 1.6, 0.9], [95, 6.6, 3.4, 0.8], [380, 7.0, 2.8, 0.7],
    [670, 5.4, 3.7, 0.95], [890, 6.5, 3.2, 0.85], [1020, 5.9, 2.1, 1.0],
    [1160, 6.7, 1.0, 0.8],
  ];
  return specs
    .map(([x, dur, delay, scale], idx) => {
      const anim = season === "summer" ? "rise" : "fall";
      if (season === "winter") {
        const r = (3.0 * scale).toFixed(2);
        const opacity = idx % 2 === 0 ? "0.85" : "0.55";
        return `<g style="animation: ${anim} ${dur}s linear -${delay}s infinite;"><circle cx="${x}" cy="-12" r="${r}" fill="#ffffff" opacity="${opacity}"/></g>`;
      }
      if (season === "spring") {
        const rx = (5.5 * scale).toFixed(2);
        const ry = (3.2 * scale).toFixed(2);
        const color = idx % 2 === 0 ? "#f9a8d4" : "#fbcfe8";
        return `<g style="animation: ${anim} ${dur}s linear -${delay}s infinite;"><ellipse cx="${x}" cy="-14" rx="${rx}" ry="${ry}" fill="${color}" opacity="0.82" transform="rotate(${(idx * 37) % 180} ${x} -14)"/></g>`;
      }
      if (season === "summer") {
        const r = (2.8 * scale).toFixed(2);
        const color = idx % 2 === 0 ? "#fde047" : "#fef08a";
        return `<g style="animation: ${anim} ${dur}s ease-in-out -${delay}s infinite;"><circle cx="${x}" cy="330" r="${r}" fill="${color}" opacity="0.78"/></g>`;
      }
      const color = idx % 3 === 0 ? "#fb923c" : idx % 3 === 1 ? "#f59e0b" : "#ef4444";
      const s = scale;
      const d = `M ${x} -14 l ${4 * s} ${6 * s} l ${5 * s} -${2 * s} l -${3 * s} ${6 * s} l ${4 * s} ${4 * s} l -${6 * s} ${2 * s} l -${4 * s} ${5 * s} l -${4 * s} -${5 * s} l -${6 * s} -${2 * s} l ${4 * s} -${4 * s} l -${3 * s} -${6 * s} l ${5 * s} ${2 * s} z`;
      return `<g style="animation: ${anim} ${dur}s linear -${delay}s infinite;"><path d="${d}" fill="${color}" opacity="0.85"/></g>`;
    })
    .join("\n    ");
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeroSvg(season, theme) {
  const particles = buildParticles(season);
  const sunOrMoon =
    season === "winter"
      ? `<circle cx="1030" cy="84" r="34" fill="#e0f2fe" opacity="0.88"/><circle cx="1016" cy="76" r="32" fill="${theme.skyMid}"/>`
      : season === "summer"
        ? `<circle cx="1030" cy="86" r="42" fill="url(#orbGlow)" opacity="0.95"/>`
        : `<circle cx="1030" cy="86" r="36" fill="${theme.glow}" opacity="0.32"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 320" width="1200" height="320" role="img" aria-label="Uwuh (hey-its-D) ${theme.name} Profile Banner">
  <defs>
    <linearGradient id="sky" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.skyTop}"/>
      <stop offset="55%" stop-color="${theme.skyMid}"/>
      <stop offset="100%" stop-color="${theme.skyBot}"/>
    </linearGradient>
    <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${theme.glow}" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="${theme.accent}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${theme.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ambient" cx="82%" cy="24%" r="48%">
      <stop offset="0%" stop-color="${theme.glow}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${theme.skyTop}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="clip">
      <rect x="0" y="0" width="1200" height="320" rx="20" ry="20"/>
    </clipPath>
    <style>
      @keyframes fall {
        0% { transform: translate3d(0px, 0px, 0px); opacity: 0; }
        10% { opacity: 1; }
        85% { opacity: 0.9; }
        100% { transform: translate3d(28px, 350px, 0px); opacity: 0; }
      }
      @keyframes rise {
        0% { transform: translate3d(0px, 0px, 0px); opacity: 0; }
        20% { opacity: 0.85; }
        80% { opacity: 0.85; }
        100% { transform: translate3d(-18px, -345px, 0px); opacity: 0; }
      }
      .title {
        font: 800 44px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #ffffff;
        letter-spacing: -0.5px;
      }
      .subtitle {
        font: 500 18px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: ${theme.accentSoft};
      }
      .tagline {
        font: 400 14px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #cbd5e1;
      }
      .pill-text {
        font: 600 12.5px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #f8fafc;
      }
    </style>
  </defs>

  <g clip-path="url(#clip)">
    <rect width="1200" height="320" fill="url(#sky)"/>
    <rect width="1200" height="320" fill="url(#ambient)"/>
    ${sunOrMoon}

    <path d="M0,255 Q220,195 470,242 T940,226 T1200,245 L1200,320 L0,320 Z" fill="${theme.hillBack}" opacity="0.88"/>
    <path d="M0,278 Q300,238 620,272 T1200,258 L1200,320 L0,320 Z" fill="${theme.hillFront}"/>

    ${particles}

    <rect x="56" y="42" width="236" height="30" rx="15" fill="${theme.pillBg}" stroke="${theme.pillBorder}" stroke-width="1"/>
    <text x="72" y="61.5" class="pill-text">${theme.emoji}  ${escapeXml(theme.badgeLabel)}</text>

    <text x="56" y="132" class="title">Hi, I'm Uwuh 👋</text>
    <text x="56" y="168" class="subtitle">@hey-its-D  ·  AI Agent Tooling, Chromium Bridges &amp; Rust Systems</text>
    <text x="56" y="198" class="tagline">${escapeXml(theme.tagline)}</text>

    <rect x="56" y="228" width="138" height="32" rx="16" fill="${theme.pillBg}" stroke="${theme.pillBorder}" stroke-width="1"/>
    <text x="74" y="248.5" class="pill-text">🦀 Rust &amp; MCP</text>

    <rect x="206" y="228" width="168" height="32" rx="16" fill="${theme.pillBg}" stroke="${theme.pillBorder}" stroke-width="1"/>
    <text x="224" y="248.5" class="pill-text">🌐 Chromium CDP</text>

    <rect x="386" y="228" width="182" height="32" rx="16" fill="${theme.pillBg}" stroke="${theme.pillBorder}" stroke-width="1"/>
    <text x="404" y="248.5" class="pill-text">⚡ Open Source AGPL</text>
  </g>
</svg>
`;
}

function buildFooterSvg(theme) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 110" width="1200" height="110" role="img" aria-label="Seasonal Footer Wave">
  <defs>
    <clipPath id="fclip">
      <rect x="0" y="0" width="1200" height="110" rx="16" ry="16"/>
    </clipPath>
    <style>
      .ftext {
        font: 600 13px system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        fill: #f8fafc;
      }
    </style>
  </defs>
  <g clip-path="url(#fclip)">
    <rect width="1200" height="110" fill="${theme.skyTop}"/>
    <path d="M0,44 C260,92 520,10 820,56 C1000,82 1110,44 1200,32 L1200,110 L0,110 Z" fill="${theme.wave1}" opacity="0.9"/>
    <path d="M0,62 C310,22 610,98 920,48 C1050,28 1140,60 1200,52 L1200,110 L0,110 Z" fill="${theme.wave2}" opacity="0.85"/>
    <path d="M0,84 C340,60 720,104 1200,72 L1200,110 L0,110 Z" fill="${theme.wave3}" opacity="0.35"/>
    <text x="600" y="92" text-anchor="middle" class="ftext">${theme.emoji} Active Theme: ${escapeXml(theme.badgeLabel)}  ·  Auto-updates every season via GitHub Actions</text>
  </g>
</svg>
`;
}

function buildReadme(theme) {
  return `<div align="center">

<img src="assets/hero-banner.svg" alt="Uwuh (hey-its-D) Seasonal Banner" width="100%" />

<p>
  <img src="https://img.shields.io/badge/Season-${theme.name}%20${encodeURIComponent(theme.emoji)}-${theme.badgeHex}?style=for-the-badge" alt="Season"/>
  <a href="https://github.com/hey-its-D?tab=followers"><img src="https://img.shields.io/github/followers/hey-its-D?style=for-the-badge&color=${theme.badgeHex}&label=Followers" alt="Followers"/></a>
  <a href="https://github.com/hey-its-D/browser-bridge"><img src="https://img.shields.io/github/stars/hey-its-D/browser-bridge?style=for-the-badge&color=${theme.badgeHex}&label=Browser%20Bridge%20Stars" alt="Browser Bridge Stars"/></a>
</p>

</div>

---

### 🚀 Featured Project

<table>
  <tr>
    <td width="100%">
      <h3>🌐 <a href="https://github.com/hey-its-D/browser-bridge">Browser Bridge (<code>BrowserBridge</code>)</a></h3>
      <p>
        <strong>Universal Chromium MCP + CDP Bridge for AI Agents</strong> — connects Antigravity, Claude Desktop/Code, Cursor, Windsurf, and Gemini CLI to your <em>real</em> browser (Brave, Chrome, Edge, Vivaldi, Arc) with live logins, smooth human-like cursor overlay, interactive MCP App preview, and a <strong>~1.5 MB standalone Rust binary</strong> (zero Node.js dependency).
      </p>
      <p>
        <a href="https://github.com/hey-its-D/browser-bridge/releases/latest"><strong>⬇️ Latest Release</strong></a> &nbsp;·&nbsp;
        <a href="https://github.com/hey-its-D/browser-bridge/blob/main/AGENTS.md"><strong>🤖 AI Agent Auto-Install Guide</strong></a> &nbsp;·&nbsp;
        <a href="https://github.com/hey-its-D/browser-bridge/blob/main/LICENSE"><strong>⚖️ AGPL-3.0</strong></a>
      </p>
    </td>
  </tr>
</table>

---

### 🛠️ Tech Stack & Focus

<div align="center">
  <img src="https://img.shields.io/badge/Rust-Single%20Binary%20Systems-f97316?style=for-the-badge&logo=rust&logoColor=white" alt="Rust"/>
  <img src="https://img.shields.io/badge/JavaScript-ES2024%20%2F%20MV3-eab308?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Chromium-CDP%20%26%20Extensions-3b82f6?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chromium"/>
  <img src="https://img.shields.io/badge/MCP-Model%20Context%20Protocol-8b5cf6?style=for-the-badge" alt="MCP"/>
  <img src="https://img.shields.io/badge/Node.js-Tooling%20%26%20Bundlers-10b981?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Git-Open%20Source%20Workflows-f05032?style=for-the-badge&logo=git&logoColor=white" alt="Git"/>
</div>

---

### 📊 GitHub Analytics

<div align="center">
  <img height="175" src="https://github-readme-stats.vercel.app/api?username=hey-its-D&show_icons=true&hide_border=false&bg_color=${theme.cardBg}&title_color=${theme.cardTitle}&text_color=${theme.cardText}&icon_color=${theme.cardIcon}&border_color=${theme.cardBorder}&border_radius=12" alt="GitHub Stats"/>
  <img height="175" src="https://github-readme-stats.vercel.app/api/top-langs/?username=hey-its-D&layout=compact&hide_border=false&bg_color=${theme.cardBg}&title_color=${theme.cardTitle}&text_color=${theme.cardText}&border_color=${theme.cardBorder}&border_radius=12" alt="Top Languages"/>
</div>

---

<details>
<summary>🗓️ <strong>Auto-Seasonal Theme Schedule (How this profile changes automatically)</strong></summary>

This profile automatically regenerates its animated SVG banner, footer wave, and color palette on the 1st of every month via [\`.github/workflows/seasonal-theme.yml\`](.github/workflows/seasonal-theme.yml):

| Months | Season | Theme |
| :--- | :--- | :--- |
| **Dec – Feb** | ❄️ Winter | Deep Arctic Night + Falling Snowflakes |
| **Mar – May** | 🌸 Spring | Twilight Blossom + Drifting Sakura Petals |
| **Jun – Aug** | ☀️ Summer | Ocean Golden Hour + Rising Fireflies |
| **Sep – Nov** | 🍂 Autumn | Warm Amber Dusk + Falling Maple Leaves |

</details>

<div align="center">
  <img src="assets/footer-wave.svg" alt="Seasonal Footer Wave" width="100%" />
</div>
`;
}

const argIdx = process.argv.indexOf("--season");
const choice = argIdx !== -1 ? process.argv[argIdx + 1] : "auto";
const season = resolveSeason(choice);
const theme = THEMES[season];

fs.mkdirSync(ASSETS_DIR, { recursive: true });
fs.writeFileSync(path.join(ASSETS_DIR, "hero-banner.svg"), buildHeroSvg(season, theme), "utf8");
fs.writeFileSync(path.join(ASSETS_DIR, "footer-wave.svg"), buildFooterSvg(theme), "utf8");
fs.writeFileSync(path.join(ROOT, "README.md"), buildReadme(theme), "utf8");

console.log(`Generated seasonal profile for: ${season} (${theme.badgeLabel})`);
