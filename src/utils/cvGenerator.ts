import type { Lang } from "@/context/LanguageContext";
import { getTopCvProjects } from "@/data/content";
import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { PORTFOLIO_QR_SVG } from "./portfolioQrSvg";

export function generateCvMarkdown(lang: Lang = "fr"): string {
  const data = getLocalizedContent(lang);
  const topProjects = getTopCvProjects(3, data.projects);
  const isEn = lang === "en";
  const lines: string[] = [];

  lines.push(`# ${data.personalInfo.name} (${data.personalInfo.age})`);
  lines.push(`**${data.personalInfo.title}**`);
  lines.push(`${data.personalInfo.subtitle}`);
  lines.push("");
  lines.push(`- Portfolio : ${data.personalInfo.portfolioUrl}`);
  lines.push(`- ${isEn ? "Location" : "Localisation"} : ${data.personalInfo.location}`);
  lines.push(`- Email : ${data.personalInfo.universityEmail}`);
  lines.push(`- ${isEn ? "Phone" : "Téléphone"} : ${data.personalInfo.phone}`);
  lines.push(`- GitHub : https://github.com/xKayato/`);
  lines.push(`- LinkedIn : https://www.linkedin.com/in/thomasdeloup/`);
  lines.push("");

  lines.push(`## ${isEn ? "Education" : "Formations"}`);
  for (const edu of data.education) {
    lines.push(`### ${edu.date} | ${edu.cvTitle ?? edu.title}`);
    for (const b of edu.cvBullets ?? [edu.description.split("\n")[0]]) {
      lines.push(`- ${b}`);
    }
    lines.push("");
  }

  lines.push(`## ${isEn ? "Experience" : "Expériences"}`);
  const mainExp = data.experience[0];
  lines.push(`### ${mainExp.date} | ${mainExp.cvTitle ?? mainExp.title}`);
  for (const b of mainExp.cvBullets ?? [mainExp.description]) {
    lines.push(`- ${b}`);
  }
  lines.push("");

  for (const p of topProjects) {
    const repo = p.link && p.link !== "#" ? ` — ${p.link}` : "";
    lines.push(`### ${p.year} | ${p.cvTitle ?? p.title}${repo}`);
    for (const b of p.cvBullets ?? [p.description]) {
      lines.push(`- ${b}`);
    }
    lines.push("");
  }

  lines.push(`## ${isEn ? "Certifications" : "Certifications"}`);
  for (const cert of data.certifications) {
    lines.push(`- **${cert.cvLine}** (${cert.issuer})`);
  }
  lines.push("");

  lines.push(`## ${isEn ? "Skills" : "Compétences"}`);
  for (const group of data.skills) {
    lines.push(`- **${group.category}** : ${group.items.join(", ")}`);
  }
  lines.push("");

  lines.push(`## ${isEn ? "Languages" : "Langues"}`);
  for (const l of data.languagesList) {
    lines.push(`- **${l.name}** : ${l.level}`);
  }
  lines.push("");

  lines.push(`## Soft-Skills`);
  for (const s of data.softSkills) {
    lines.push(`- ${s}`);
  }
  lines.push("");

  return lines.join("\n");
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Convertit les marqueurs **mot-clé** en <strong>mot-clé</strong> de façon sûre */
const formatKeywordsHtml = (value: string) =>
  escapeHtml(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

export function getCvSkillBullets(lang: Lang): string[] {
  if (lang === "en") {
    return [
      "Languages: **Java**, **TypeScript**, **Python**, **PHP**, **SQL**, **C** & **Bash**.",
      "Web & Mobile: **Angular**, **React**, **Spring Boot**, **Node.js**, **Android Studio**.",
      "Networking: **Cisco (CCNA 1-3)**, **VLAN**, **OSPF / BGP / MPLS**, **VPN IPSec**, **LoRaWAN**.",
      "Cybersecurity: **Stormshield CSNA**, **Pentest**, **Forensics**, **MITRE ATT&CK**.",
      "Systems & Cloud: **Linux**, **Windows AD**, **Docker**, **Terraform**, **Ansible**.",
    ];
  }
  return [
    "Langages : **Java**, **TypeScript**, **Python**, **PHP**, **SQL**, **C** et **Bash**.",
    "Web & Mobile : **Angular**, **React**, **Spring Boot**, **Node.js**, **Android Studio**.",
    "Réseaux : **Cisco (CCNA 1-3)**, **VLAN**, **OSPF / BGP / MPLS**, **VPN IPSec**, **LoRaWAN**.",
    "Cybersécurité : **Stormshield CSNA**, **Pentest**, **Forensic**, **MITRE ATT&CK**.",
    "Systèmes & Cloud : **Linux**, **Windows AD**, **Docker**, **Terraform**, **Ansible**.",
  ];
}

export function getCvPdfUrl(lang: Lang): string {
  const base = lang === "en" ? "/CV_DELOUP_EN.pdf" : "/CV_DELOUP.pdf";
  const version = typeof __CV_BUILD_ID__ !== "undefined" ? __CV_BUILD_ID__ : "";
  return version ? `${base}?v=${version}` : base;
}

export function generateCvStandaloneHtml(origin = "", lang: Lang = "fr", embedded = false): string {
  const data = getLocalizedContent(lang);
  const t = uiStrings[lang].cv;
  // Top 3 projets scorés (excluant PulseDeck qui a includeInCv: false) : MakerShare (98), SAE 601 (96), JugementDay Android (93)
  const topProjects = getTopCvProjects(3, data.projects);
  const mainExperience = data.experience[0];
  const skillBullets = getCvSkillBullets(lang);

  const resolveAsset = (assetPath: string) =>
    origin ? `${origin}${assetPath}` : assetPath.replace(/^\//, "");

  const logoSrc = resolveAsset("/deloup-logo.png");
  const photoSrc = resolveAsset("/CV_photo.jpg");

  const roleLine1 = lang === "en" ? "Master 1 MIAGE Student" : "Étudiant en Master 1 MIAGE";
  const roleLine2 =
    lang === "en"
      ? "Apprentice at Régie Eau d'Azur"
      : "Alternant chez Régie Eau d'Azur";
  const roleItalic =
    lang === "en"
      ? "Industrial IT Developer · B.U.T. Networks & Cybersecurity Graduate"
      : "Développeur Informatique Industriel · Diplômé BUT R&T Cybersécurité";

  const sidebarLocation = lang === "en" ? "Cagnes-sur-Mer, 06800 (FR)" : "Cagnes-sur-Mer, 06800";

  const icons = {
    globe: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    pin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    link: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    cpu: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`,
    gamepad: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="17.99" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>`,
    grad: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    briefcase: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    bulb: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
    brain: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>`,
    award: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  };

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CV — ${escapeHtml(data.personalInfo.name)}</title>
  <style>
    :root {
      --sidebar: #355075;
      --sidebar-deep: #243B5C;
      --sidebar-ink: #FFFFFF;
      --sidebar-muted: #DCE6F2;
      --sidebar-accent: #66CCFF;
      --navy: #0B2963;
      --primary: #1449B8;
      --ink: #0F172A;
      --ink-muted: #334155;
      --surface: #FFFFFF;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    @page { size: A4; margin: 0; }
    html, body {
      width: 210mm;
      height: 297mm;
      font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: #CBD5E1;
      color: var(--ink);
      font-size: 12px;
      line-height: 1.44;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet {
      width: 210mm;
      height: 297mm;
      margin: 0 auto;
      background: var(--surface);
      display: grid;
      grid-template-columns: 74mm 1fr;
      overflow: hidden;
    }
    @media screen {
      html, body { width: ${embedded ? "210mm" : "auto"}; height: ${embedded ? "297mm" : "auto"}; padding: ${embedded ? "0" : "14px 0"}; background: ${embedded ? "#FFFFFF" : "#CBD5E1"}; overflow: ${embedded ? "hidden" : "auto"}; }
      .sheet { box-shadow: ${embedded ? "none" : "0 4px 20px rgba(0,0,0,0.12)"}; }
    }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .sheet { box-shadow: none; }
    }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }

    /* Colonne gauche — flux continu sans trous, fidèle à l'ancien CV */
    .sidebar {
      background: var(--sidebar);
      color: var(--sidebar-ink);
      padding: 18px 16px 14px 16px;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }
    .photo-wrap {
      display: flex;
      justify-content: center;
      margin-bottom: 14px;
    }
    .photo {
      width: 174px;
      height: 174px;
      border-radius: 9999px;
      object-fit: cover;
      border: 9px solid #FFFFFF;
      background: #1C1C22;
    }
    .side-block {
      padding: 11px 0 11px 0;
      border-top: 2.5px dashed rgba(255, 255, 255, 0.42);
    }
    .side-block.first { border-top: none; padding-top: 0; }
    .side-block:last-child { padding-bottom: 0; }
    .side-title {
      font-size: 19.5px;
      font-weight: 900;
      letter-spacing: 0.04em;
      color: #FFFFFF;
      margin-bottom: 8px;
      text-transform: uppercase;
    }
    .contact-ul { list-style: none; display: flex; flex-direction: column; gap: 6.5px; font-size: 12.4px; }
    .contact-ul li { display: flex; align-items: center; gap: 8px; color: var(--sidebar-muted); word-break: break-word; }
    .contact-ul svg { color: var(--sidebar-accent); flex-shrink: 0; }
    .contact-ul a { color: #FFFFFF; text-decoration: none; }

    .lang-ul { list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 13px; }
    .lang-ul strong { color: #FFFFFF; }
    .lang-ul span { color: var(--sidebar-muted); }

    .interest-item { margin-bottom: 10px; }
    .interest-item:last-child { margin-bottom: 0; }
    .interest-head {
      display: flex;
      align-items: center;
      gap: 7px;
      font-weight: 800;
      font-size: 14.5px;
      color: #FFFFFF;
      margin-bottom: 3px;
    }
    .interest-head svg { color: var(--sidebar-accent); flex-shrink: 0; }
    .interest-desc { font-size: 12.4px; color: var(--sidebar-muted); line-height: 1.38; }
    .interest-desc strong { color: #FFFFFF; font-weight: 700; }

    .cert-ul { list-style: none; display: flex; flex-direction: column; gap: 7px; }
    .cert-item {
      display: flex;
      align-items: center;
      gap: 9px;
    }
    .cert-thumb {
      width: 30px;
      height: 30px;
      border-radius: 4px;
      object-fit: contain;
      background: #FFFFFF;
      padding: 1.5px;
      flex-shrink: 0;
    }
    .cert-name { font-weight: 700; font-size: 12.2px; color: #FFFFFF; line-height: 1.24; }

    /* Colonne droite principale — échelle typographique identique à l'ancien CV */
    .main {
      padding: 16px 22px 14px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .header-area {
      position: relative;
      padding-right: 54px;
    }
    .logo-corner {
      position: absolute;
      top: 0;
      right: 0;
      height: 34px;
      width: auto;
    }
    .fullname {
      font-size: 44px;
      font-weight: 900;
      letter-spacing: 0.01em;
      color: var(--navy);
      line-height: 0.98;
    }
    .age-line {
      font-size: 21px;
      font-weight: 800;
      color: #6B7B8F;
      margin-top: 5px;
      line-height: 1.15;
    }
    .role-big {
      font-size: 20px;
      font-weight: 800;
      color: #546982;
      margin-top: 2px;
      line-height: 1.18;
    }
    .role-italic {
      font-size: 14.5px;
      font-style: italic;
      color: #6B7B8F;
      margin-top: 3px;
    }

    /* Pastille-onglet connectée à la barre gauche (signature de l'ancien CV) */
    .sec-head {
      display: flex;
      align-items: center;
      gap: 11px;
      margin: 0 0 8px 0;
    }
    .sec-pill {
      margin-left: -22px;
      padding-left: 22px;
      padding-right: 13px;
      height: 36px;
      background: var(--sidebar);
      color: #FFFFFF;
      border-radius: 0 9999px 9999px 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .sec-bar {
      height: 7px;
      background: var(--sidebar);
      border-radius: 9999px;
      flex: 1;
    }
    .sec-title {
      font-size: 20px;
      font-weight: 900;
      letter-spacing: 0.04em;
      color: var(--sidebar-deep);
      text-transform: uppercase;
      white-space: nowrap;
    }

    .entry { margin-bottom: 8px; }
    .entry:last-child { margin-bottom: 0; }
    .entry-head {
      font-size: 14px;
      line-height: 1.25;
      margin-bottom: 2.5px;
      color: var(--sidebar-deep);
    }
    .entry-date { font-weight: 800; color: var(--sidebar-deep); }
    .entry-sep { color: var(--sidebar); margin: 0 5px; font-weight: 700; }
    .entry-title { font-weight: 500; color: #334155; }

    .bullets {
      margin-left: 18px;
      color: var(--ink-muted);
      font-size: 11.7px;
      line-height: 1.38;
    }
    .bullets li { margin-bottom: 2px; }
    .bullets strong { color: var(--ink); font-weight: 700; }

    .skills-ul {
      margin-left: 18px;
      color: var(--ink-muted);
      font-size: 12px;
      line-height: 1.44;
    }
    .skills-ul li { margin-bottom: 2.5px; }
    .skills-ul strong { color: var(--ink); font-weight: 700; }

    .soft-row {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 14px;
    }
    .qr-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-shrink: 0;
    }
    .qr-label {
      font-size: 10.5px;
      font-weight: 800;
      color: var(--navy);
      margin-bottom: 3px;
    }
    .qr-frame {
      width: 96px;
      height: 96px;
      border: 1.5px solid #CBD5E1;
      border-radius: 4px;
      padding: 2px;
      background: #FFFFFF;
    }
    .qr-frame svg { width: 100%; height: 100%; display: block; }
  </style>
</head>
<body>
  <div class="sheet">
    <!-- COLONNE GAUCHE (blocs répartis uniformément de haut en bas, zéro trou) -->
    <aside class="sidebar">
      <div class="photo-wrap">
        <img src="${photoSrc}" alt="${escapeHtml(data.personalInfo.name)}" class="photo" />
      </div>

      <div class="side-block first">
        <div class="side-title">${escapeHtml(t.contact)}</div>
        <ul class="contact-ul">
          <li>${icons.globe}<a href="${escapeHtml(data.personalInfo.portfolioUrl)}">deloup.vercel.app</a></li>
          <li>${icons.pin}<span>${escapeHtml(sidebarLocation)}</span></li>
          <li>${icons.mail}<a href="mailto:${escapeHtml(data.personalInfo.universityEmail)}">${escapeHtml(data.personalInfo.universityEmail)}</a></li>
          <li>${icons.phone}<a href="tel:${escapeHtml(data.personalInfo.phone.replace(/\s+/g, ""))}">${escapeHtml(data.personalInfo.phone)}</a></li>
          <li>${icons.link}<a href="https://github.com/xKayato/">github.com/xKayato</a></li>
        </ul>
      </div>

      <div class="side-block">
        <div class="side-title">${escapeHtml(t.languages)}</div>
        <ul class="lang-ul">
          ${data.languagesList
            .map(
              (l) =>
                `<li><strong>${escapeHtml(l.name)}</strong> <span class="mono">|</span> <span>${escapeHtml(
                  l.level.replace(" · TOEIC 830 (L 445 / R 385)", " (TOEIC 830)")
                )}</span></li>`
            )
            .join("")}
        </ul>
      </div>

      <div class="side-block">
        <div class="side-title">${escapeHtml(t.interests)}</div>
        ${data.passions
          .map(
            (p, idx) => `<div class="interest-item">
              <div class="interest-head">${idx === 0 ? icons.cpu : icons.gamepad}<span>${escapeHtml(p.title)}</span></div>
              <div class="interest-desc">${formatKeywordsHtml(
                idx === 0
                  ? lang === "en"
                    ? "Passionate about custom PC hardware & architectures (**NVIDIA**, **INTEL**, **AMD**)."
                    : "Passionné de matériel informatique gaming depuis plusieurs années (**NVIDIA**, **INTEL**, **AMD**)."
                  : lang === "en"
                    ? "Competitive gaming & e-sports enthusiast following major tournaments."
                    : "Fan de sport électronique, j'encourage mes équipes favorites sur plusieurs jeux compétitifs."
              )}</div>
            </div>`
          )
          .join("")}
      </div>

      <div class="side-block">
        <div class="side-title">${escapeHtml(t.certifications)}</div>
        <ul class="cert-ul">
          ${data.certifications
            .map(
              (c) => `<li class="cert-item">
                ${
                  c.imageUrl
                    ? `<img src="${resolveAsset(c.imageUrl)}" alt="${escapeHtml(c.shortName)}" class="cert-thumb" />`
                    : icons.award
                }
                <div class="cert-name">${escapeHtml(c.cvLine)}</div>
              </li>`
            )
            .join("")}
        </ul>
      </div>
    </aside>

    <!-- COLONNE DROITE -->
    <main class="main">
      <div class="header-area">
        <img src="${logoSrc}" alt="Logo TD" class="logo-corner" />
        <div class="fullname">${escapeHtml(data.personalInfo.cvDisplayName)}</div>
        <div class="age-line">${escapeHtml(data.personalInfo.age)}</div>
        <div class="role-big">${escapeHtml(roleLine1)}<br/>${escapeHtml(roleLine2)}</div>
        <div class="role-italic">${escapeHtml(roleItalic)}</div>
      </div>

      <!-- FORMATIONS -->
      <section>
        <div class="sec-head">
          <span class="sec-pill">${icons.grad}</span>
          <span class="sec-bar"></span>
          <span class="sec-title">${escapeHtml(t.education)}</span>
        </div>
        ${data.education
          .map(
            (edu) => `<div class="entry">
              <div class="entry-head">
                <span class="entry-date">${escapeHtml(edu.date)}</span>
                <span class="entry-sep">|</span>
                <span class="entry-title">${escapeHtml(edu.cvTitle ?? edu.title)}</span>
              </div>
              <ul class="bullets">
                ${(edu.cvBullets ?? [edu.description.split("\n")[0]])
                  .map((b) => `<li>${formatKeywordsHtml(b)}</li>`)
                  .join("")}
              </ul>
            </div>`
          )
          .join("")}
      </section>

      <!-- EXPÉRIENCES -->
      <section>
        <div class="sec-head">
          <span class="sec-pill">${icons.briefcase}</span>
          <span class="sec-bar"></span>
          <span class="sec-title">${escapeHtml(t.experience)}</span>
        </div>

        <div class="entry">
          <div class="entry-head">
            <span class="entry-date">${escapeHtml(mainExperience.date)}</span>
            <span class="entry-sep">|</span>
            <span class="entry-title">${escapeHtml(mainExperience.cvTitle ?? mainExperience.title)}</span>
          </div>
          <ul class="bullets">
            ${(mainExperience.cvBullets ?? [mainExperience.description])
              .map((b) => `<li>${formatKeywordsHtml(b)}</li>`)
              .join("")}
          </ul>
        </div>

        ${topProjects
          .map(
            (p) => `<div class="entry">
              <div class="entry-head">
                <span class="entry-date">${escapeHtml(p.year)}</span>
                <span class="entry-sep">|</span>
                <span class="entry-title">${escapeHtml(p.cvTitle ?? p.title)}</span>
              </div>
              <ul class="bullets">
                ${(p.cvBullets ?? [p.description])
                  .map((b) => `<li>${formatKeywordsHtml(b)}</li>`)
                  .join("")}
              </ul>
            </div>`
          )
          .join("")}
      </section>

      <!-- COMPÉTENCES -->
      <section>
        <div class="sec-head">
          <span class="sec-pill">${icons.bulb}</span>
          <span class="sec-bar"></span>
          <span class="sec-title">${escapeHtml(t.skills)}</span>
        </div>
        <ul class="skills-ul">
          ${skillBullets.map((line) => `<li>${formatKeywordsHtml(line)}</li>`).join("")}
        </ul>
      </section>

      <!-- SOFT-SKILLS + QR CODE -->
      <section>
        <div class="sec-head">
          <span class="sec-pill">${icons.brain}</span>
          <span class="sec-bar"></span>
          <span class="sec-title">${escapeHtml(t.softSkills)}</span>
        </div>
        <div class="soft-row">
          <ul class="bullets" style="font-size: 12.2px; line-height: 1.5; margin-bottom: 4px;">
            ${data.softSkills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>
          <div class="qr-wrap">
            <span class="qr-label mono">deloup.vercel.app</span>
            <div class="qr-frame">${PORTFOLIO_QR_SVG}</div>
          </div>
        </div>
      </section>
    </main>
  </div>
</body>
</html>`;
}

export function downloadTextFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
