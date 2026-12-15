#!/usr/bin/env node
/**
 * Générateur de visuels de projets unifiés — Charte graphique Thomas Deloup
 * Palette : #09090B (bg), #1C1C22 (surface), #27272F (surface-2), #2E2E36 (line),
 *           #66CCFF (primary cyan), #4ADE80 (success), #F87171 (danger), #F8FAFC (ink)
 *
 * Exemple :
 *   npm run generate:cover -- --slug mon-projet --title "Mon Projet" --subtitle "M1 MIAGE · Java" --badge "JAVA 21 · DOCKER · REST" --tags "Spring Boot,Docker,PostgreSQL,CI/CD" --type dev
 *
 * Types disponibles : dev | cyber | network | cloud | veille
 */

import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const getArg = (name, fallback = "") => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const esc = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const slug = getArg("slug", "nouveau-projet")
  .toLowerCase()
  .replace(/[^a-z0-9-_]+/g, "-");
const title = getArg("title", "Nouveau Projet");
const subtitle = getArg("subtitle", "Thomas Deloup · Portfolio");
const badge = getArg("badge", "ARCHITECTURE · BLUEPRINT");
const type = getArg("type", "dev").toLowerCase();
const tagsRaw = getArg("tags", "TypeScript,Docker,Linux,Git");
const tags = tagsRaw
  .split(",")
  .map((t) => t.trim())
  .filter(Boolean)
  .slice(0, 5);

function buildDiagram(preset, chipList) {
  const safeChips = chipList.length ? chipList : ["CORE", "API", "DATA", "OPS"];

  if (preset === "veille") {
    return `
      <!-- Pipeline automatisé 08:07 -> NAS Nginx -->
      <rect x="96" y="106" width="1008" height="156" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
      <rect x="96" y="106" width="1008" height="36" rx="10" fill="#27272F" stroke="#2E2E36"/>
      <circle cx="122" cy="124" r="5" fill="#F87171"/><circle cx="140" cy="124" r="5" fill="#94A3B8"/><circle cx="158" cy="124" r="5" fill="#4ADE80"/>
      <text x="180" y="129" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="13" font-weight="bold">LA VEILLE · AUTOMATED DAILY TECH &amp; CYBER PIPELINE</text>
      ${[
        [124, "08:07 CRON", "Claude + Sources", "#66CCFF"],
        [374, "JSON + PYTHON", "build_index.py", "#66CCFF"],
        [624, "GITHUB PUSH", "xKayato/la-veille", "#66CCFF"],
        [874, "NAS · NGINX", "Dockhand 15 min", "#4ADE80"],
      ]
        .map(
          ([x, head, sub, col]) => `
        <rect x="${x}" y="162" width="202" height="78" rx="8" fill="#09090B" stroke="${col}" stroke-width="1.5"/>
        <text x="${x + 101}" y="194" text-anchor="middle" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="bold">${head}</text>
        <text x="${x + 101}" y="220" text-anchor="middle" fill="${col}" font-family="ui-monospace, Consolas, monospace" font-size="12">${sub}</text>
      `
        )
        .join("")}
      <g stroke="#66CCFF" stroke-width="2.5" filter="url(#glow)">
        <line x1="326" y1="201" x2="374" y2="201"/>
        <line x1="576" y1="201" x2="624" y2="201"/>
        <line x1="826" y1="201" x2="874" y2="201"/>
      </g>

      <!-- Carte gauche : Édition du matin & gravité -->
      <rect x="96" y="294" width="540" height="278" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
      <text x="126" y="330" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="bold">EDITION DU MATIN · RUBRIQUES &amp; TL;DR</text>
      ${[
        [354, "CRITIQUE", "Cybersécurité &amp; CVE (CVSS / SOC)", "#F87171"],
        [410, "IA &amp; DEV", "IA, GitHub Trending &amp; Outil du jour", "#66CCFF"],
        [466, "HOMELAB", "Self-hosted, Tech &amp; Hardware", "#66CCFF"],
        [522, "HEBDO", "Archives 366j &amp; Récap du dimanche", "#4ADE80"],
      ]
        .map(
          ([y, pill, desc, col]) => `
        <rect x="126" y="${y}" width="480" height="42" rx="6" fill="#09090B" stroke="#2E2E36"/>
        <rect x="138" y="${y + 10}" width="92" height="22" rx="4" fill="#1C1C22" stroke="${col}"/>
        <text x="184" y="${y + 25}" text-anchor="middle" fill="${col}" font-family="ui-monospace, Consolas, monospace" font-size="11" font-weight="bold">${pill}</text>
        <text x="246" y="${y + 26}" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="13">${desc}</text>
      `
        )
        .join("")}

      <!-- Carte droite : 6 Thèmes & Stack Statique -->
      <rect x="668" y="294" width="436" height="278" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
      <text x="698" y="330" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="bold">6 THEMES · 100% STATIQUE</text>
      ${[
        [698, 354, "01 Terminal"],
        [894, 354, "02 Quotidien"],
        [698, 412, "05 Console SOC"],
        [894, 412, "08 Néon Nuit"],
        [698, 470, "12 Zine Rétro"],
        [894, 470, "15 Magazine"],
      ]
        .map(
          ([x, y, lbl], i) => `
        <rect x="${x}" y="${y}" width="180" height="44" rx="6" fill="#09090B" stroke="${i === 2 ? "#66CCFF" : "#2E2E36"}" stroke-width="${i === 2 ? "1.5" : "1"}"/>
        <text x="${x + 90}" y="${y + 27}" text-anchor="middle" fill="${i === 2 ? "#66CCFF" : "#F8FAFC"}" font-family="ui-monospace, Consolas, monospace" font-size="13">${lbl}</text>
      `
        )
        .join("")}
      <text x="698" y="548" fill="#4ADE80" font-family="ui-monospace, Consolas, monospace" font-size="12">ZERO BUILD · HTML/CSS/JS + DOCKER COMPOSE</text>
    `;
  }

  if (preset === "cyber") {
    return `
      <rect x="96" y="106" width="510" height="464" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
      <rect x="96" y="106" width="510" height="36" rx="10" fill="#27272F" stroke="#2E2E36"/>
      <circle cx="122" cy="124" r="5" fill="#F87171"/><circle cx="140" cy="124" r="5" fill="#94A3B8"/><circle cx="158" cy="124" r="5" fill="#4ADE80"/>
      <text x="180" y="129" fill="#94A3B8" font-family="ui-monospace, Consolas, monospace" font-size="13">${esc(badge)}</text>
      <text x="126" y="198" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="24" font-weight="bold">${esc(title.slice(0, 30))}</text>
      <text x="126" y="232" fill="#94A3B8" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16">${esc(subtitle.slice(0, 48))}</text>
      ${safeChips
        .map(
          (chip, idx) => `
        <rect x="126" y="${272 + idx * 54}" width="450" height="42" rx="6" fill="#09090B" stroke="${idx === 0 ? "#66CCFF" : "#2E2E36"}"/>
        <circle cx="150" cy="${293 + idx * 54}" r="5" fill="${idx === safeChips.length - 1 ? "#4ADE80" : "#66CCFF"}"/>
        <text x="170" y="${298 + idx * 54}" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="14">${esc(chip)}</text>
      `
        )
        .join("")}
      <rect x="646" y="106" width="458" height="464" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
      <g transform="translate(875, 338)">
        <circle r="150" fill="none" stroke="#2E2E36" stroke-width="1.5"/>
        <circle r="102" fill="none" stroke="#66CCFF" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.65"/>
        <path d="M0 -84 L74 -54 V12 C74 64 42 100 0 118 C-42 100 -74 64 -74 12 V-54 Z" fill="#09090B" stroke="#66CCFF" stroke-width="3" filter="url(#glow)"/>
        <path d="M-24 12 L-6 30 L30 -14" fill="none" stroke="#4ADE80" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    `;
  }

  if (preset === "network" || preset === "cloud") {
    return `
      <rect x="96" y="106" width="1008" height="148" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
      <text x="130" y="152" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="bold">${esc(badge)}</text>
      <text x="130" y="196" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="28" font-weight="bold">${esc(title.slice(0, 44))}</text>
      <text x="130" y="228" fill="#94A3B8" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16">${esc(subtitle.slice(0, 68))}</text>

      <rect x="96" y="286" width="1008" height="284" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
      <g stroke="#66CCFF" stroke-width="2.5" filter="url(#glow)">
        <line x1="210" y1="428" x2="990" y2="428"/>
      </g>
      ${safeChips.slice(0, 4).map((chip, i, arr) => {
        const step = arr.length > 1 ? 760 / (arr.length - 1) : 0;
        const cx = Math.round(220 + i * step);
        const col = i === arr.length - 1 ? "#4ADE80" : "#66CCFF";
        return `
          <rect x="${cx - 92}" y="378" width="184" height="100" rx="10" fill="#09090B" stroke="${col}" stroke-width="2"/>
          <circle cx="${cx}" cy="410" r="10" fill="${col}"/>
          <text x="${cx}" y="452" text-anchor="middle" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="bold">${esc(chip.slice(0, 18))}</text>
        `;
      }).join("")}
    `;
  }

  // Preset par défaut : dev (Fenêtre code + modules architecture)
  return `
    <rect x="96" y="106" width="540" height="464" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
    <rect x="96" y="106" width="540" height="36" rx="10" fill="#27272F" stroke="#2E2E36"/>
    <circle cx="122" cy="124" r="5" fill="#F87171"/><circle cx="140" cy="124" r="5" fill="#94A3B8"/><circle cx="158" cy="124" r="5" fill="#4ADE80"/>
    <text x="180" y="129" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="13" font-weight="bold">${esc(badge)}</text>
    <text x="128" y="206" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="26" font-weight="bold">${esc(title.slice(0, 28))}</text>
    <text x="128" y="242" fill="#94A3B8" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16">${esc(subtitle.slice(0, 50))}</text>
    <rect x="128" y="282" width="476" height="252" rx="8" fill="#09090B" stroke="#2E2E36"/>
    <text x="152" y="320" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="14">const project = {</text>
    <text x="176" y="352" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="14">slug: <tspan fill="#4ADE80">"${esc(slug)}"</tspan>,</text>
    <text x="176" y="384" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="14">stack: [<tspan fill="#4ADE80">${esc(safeChips.slice(0, 3).map((c) => `"${c}"`).join(", "))}</tspan>],</text>
    <text x="176" y="416" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="14">status: <tspan fill="#4ADE80">"production"</tspan>,</text>
    <text x="152" y="448" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="14">};</text>
    <text x="152" y="502" fill="#94A3B8" font-family="ui-monospace, Consolas, monospace" font-size="13">// Thomas Deloup · Blueprint D-A</text>

    <rect x="676" y="106" width="428" height="464" rx="10" fill="#1C1C22" stroke="#2E2E36" stroke-width="1.5"/>
    <text x="706" y="150" fill="#66CCFF" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="bold">STACK &amp; MODULES</text>
    ${safeChips
      .map(
        (chip, idx) => `
      <rect x="706" y="${178 + idx * 72}" width="368" height="54" rx="8" fill="#09090B" stroke="${idx === 0 ? "#66CCFF" : "#2E2E36"}" stroke-width="1.5"/>
      <circle cx="734" cy="${205 + idx * 72}" r="6" fill="${idx === safeChips.length - 1 ? "#4ADE80" : "#66CCFF"}"/>
      <text x="756" y="${210 + idx * 72}" fill="#F8FAFC" font-family="ui-monospace, Consolas, monospace" font-size="15">${esc(chip)}</text>
    `
      )
      .join("")}
    <path d="M636,338 L676,338" stroke="#66CCFF" stroke-width="2.5" filter="url(#glow)"/>
  `;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="#2E2E36"/>
    </pattern>
    <filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width="1200" height="675">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="1200" height="675" fill="#09090B"/>
  <rect width="1200" height="675" fill="url(#dots)"/>
  <g stroke="#1C1C22" stroke-width="1" opacity="0.7">
    <line x1="60" y1="40" x2="1140" y2="40"/><line x1="60" y1="635" x2="1140" y2="635"/>
    <line x1="60" y1="40" x2="60" y2="635"/><line x1="1140" y1="40" x2="1140" y2="635"/>
  </g>
  ${buildDiagram(type, tags)}
</svg>
`;

const outPath = path.join(process.cwd(), "public", `proj-${slug}.svg`);
fs.writeFileSync(outPath, svg, "utf8");
console.log(`Generated ${path.relative(process.cwd(), outPath)} (${Math.round(svg.length / 1024 * 10) / 10} KB)`);
