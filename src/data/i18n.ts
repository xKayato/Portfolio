import type { Lang } from "@/context/LanguageContext";
import {
  personalInfo,
  about,
  certifications,
  miageInfo,
  miageCourses,
  skills,
  projects,
  experience,
  education,
  passions,
  languagesList,
  softSkills,
} from "./content";

export const uiStrings = {
  fr: {
    nav: {
      home: "Accueil",
      about: "Parcours",
      miage: "MIAGE M1",
      skills: "Compétences & Certifs",
      portfolio: "Projets",
      cv: "CV",
      terminal: "Terminal",
      passions: "Passions",
    },
    desktop: {
      start: "Démarrer",
      apps: "Applications",
      downloadCv: "Télécharger mon CV (PDF)",
      switchClassic: "Basculer en mode classique",
      classicMode: "Mode Classique",
      desktopMode: "Mode Bureau",
      showDesktop: "Afficher le bureau",
      quickProjects: "Voir mes projets",
      quickMiage: "Parcours M1 MIAGE",
      quickAbout: "À propos & CV",
      quickTerminal: "Terminal",
    },
    index: {
      eyebrow: (isWin: boolean) =>
        `PORTFOLIO · 21 ANS · SOPHIA ANTIPOLIS · MODE ${isWin ? "BUREAU" : "CLASSIQUE"}`,
      pitchAge: (age: string) => `J'ai ${age}. `,
      pitchPrefix: "Diplômé d'un ",
      pitchBut: "BUT Réseaux & Télécommunications (Cybersécurité)",
      pitchMid: " à l'IUT Nice Côte d'Azur, je poursuis aujourd'hui en ",
      pitchMiage: "Master 1 MIAGE à Sophia Antipolis",
      pitchMid2: " tout en continuant mon alternance de développeur informatique industriel chez ",
      pitchCompany: "Régie Eau d'Azur",
      ctaProjects: "Voir mes projets",
      ctaMiage: "M1 MIAGE Sophia",
      ctaSkills: "Compétences & Certifs",
      ctaCv: "CV dynamique",
      ctaTerminal: "Terminal",
    },
    about: {
      eyebrow: "01 · PROFIL & PARCOURS",
      title: "À propos de moi",
      btnCv: "CV dynamique (PDF / HTML / MD)",
      btnPdf: "Télécharger PDF",
      btnMiage: "Matières M1 MIAGE",
      expTitle: "Expérience professionnelle",
      eduTitle: "Formation académique",
    },
    miage: {
      eyebrow: "FORMATION ACTUELLE",
      campusLabel: "Campus & Diplôme",
      altLabel: "Alternance poursuivie",
      altRole: "Développeur Informatique Industriel",
      altDesc:
        "Continuité directe de mon alternance entamée en BUT3 : informatique industrielle, Linux, Bash et infrastructures connectées (LoRaWAN).",
      campusDesc:
        "Poursuite d'études après mon BUT Réseaux & Télécommunications (parcours Cybersécurité).",
      coursesTitle: "Matières suivies actuellement",
      btnProjects: "Voir les projets MIAGE",
      all: "Tous",
    },
    skills: {
      certEyebrow: "01 · CERTIFICATIONS VALIDÉES",
      title: "Compétences & Certifications",
      subtitle:
        "Socle technique acquis au fil du BUT Réseaux & Télécommunications (Cybersécurité), consolidé en Master 1 MIAGE et en alternance chez Régie Eau d'Azur.",
      matrixEyebrow: "02 · MATRICE TECHNIQUE",
      matrixTitle: "Domaines de compétences",
      searchPlaceholder: "Filtrer (Java, Cisco, Docker...)",
      all: "Tous",
      empty: (q: string) => `Aucune compétence ne correspond à « ${q} ».`,
    },
    portfolio: {
      title: "Mes Projets",
      subtitle:
        "Projets réalisés en Master 1 MIAGE, en BUT Réseaux & Télécommunications (Cybersécurité) et en open-source.",
      searchPlaceholder: "Angular, C#, Forensic, IaC...",
      details: "Détails",
      report: "Rapport",
      demo: "Démo",
      github: "GitHub",
      all: "Tous",
      empty: "Aucun projet ne correspond à votre filtre.",
    },
    cv: {
      eyebrow: "SYNCHRONISÉ AUTOMATIQUEMENT AVEC LE PORTFOLIO · PDF / HTML / MARKDOWN",
      title: "Curriculum Vitae",
      btnPdf: "Télécharger PDF",
      btnPrint: "Imprimer / PDF",
      btnHtml: "HTML",
      btnMd: "Markdown",
      btnCopy: "Copier .md",
      copied: "Copié",
      contact: "CONTACT",
      languages: "LANGUES",
      certifications: "CERTIFICATIONS",
      interests: "CENTRES D'INTÉRÊT",
      education: "FORMATIONS",
      experience: "EXPÉRIENCES",
      skills: "COMPÉTENCES",
      softSkills: "SOFT-SKILLS",
      miageCourses: "MATIÈRES M1 MIAGE",
    },
    passions: {
      eyebrow: "CENTRES D'INTÉRÊT",
      title: "Mes Passions",
      subtitle:
        "Les domaines qui nourrissent ma curiosité technique et mon quotidien en dehors des cours et de l'alternance.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "Background",
      miage: "M1 MIAGE",
      skills: "Skills & Certs",
      portfolio: "Projects",
      cv: "Resume",
      terminal: "Terminal",
      passions: "Interests",
    },
    desktop: {
      start: "Start",
      apps: "Applications",
      downloadCv: "Download Resume (PDF)",
      switchClassic: "Switch to Classic Mode",
      classicMode: "Classic Mode",
      desktopMode: "Desktop Mode",
      showDesktop: "Show Desktop",
      quickProjects: "View Projects",
      quickMiage: "M1 MIAGE Track",
      quickAbout: "About & Resume",
      quickTerminal: "Terminal",
    },
    index: {
      eyebrow: (isWin: boolean) =>
        `PORTFOLIO · 21 YEARS OLD · SOPHIA ANTIPOLIS · ${isWin ? "DESKTOP" : "CLASSIC"} MODE`,
      pitchAge: (age: string) => `I am ${age}. `,
      pitchPrefix: "Holder of a ",
      pitchBut: "B.U.T. in Networks & Telecommunications (Cybersecurity)",
      pitchMid: " from IUT Nice Côte d'Azur, I am currently pursuing a ",
      pitchMiage: "Master 1 MIAGE in Sophia Antipolis",
      pitchMid2: " while continuing my work-study apprenticeship as an Industrial IT Developer at ",
      pitchCompany: "Régie Eau d'Azur",
      ctaProjects: "View Projects",
      ctaMiage: "M1 MIAGE Sophia",
      ctaSkills: "Skills & Certs",
      ctaCv: "Dynamic Resume",
      ctaTerminal: "Terminal",
    },
    about: {
      eyebrow: "01 · PROFILE & BACKGROUND",
      title: "About Me",
      btnCv: "Dynamic Resume (PDF / HTML / MD)",
      btnPdf: "Download PDF",
      btnMiage: "M1 MIAGE Courses",
      expTitle: "Work Experience",
      eduTitle: "Education",
    },
    miage: {
      eyebrow: "CURRENT DEGREE",
      campusLabel: "Campus & Program",
      altLabel: "Ongoing Apprenticeship",
      altRole: "Industrial IT Developer (Apprentice)",
      altDesc:
        "Direct continuation of my 3rd-year B.U.T. apprenticeship: industrial software development, Linux administration, Bash scripting, and connected IoT infrastructure (LoRaWAN).",
      campusDesc:
        "Graduate studies following my B.U.T. in Networks & Telecommunications (Cybersecurity track).",
      coursesTitle: "Current M1 Courses",
      btnProjects: "View MIAGE Projects",
      all: "All",
    },
    skills: {
      certEyebrow: "01 · VERIFIED CERTIFICATIONS",
      title: "Skills & Certifications",
      subtitle:
        "Technical foundation built through my B.U.T. in Networks & Telecommunications (Cybersecurity), expanded in Master 1 MIAGE and my apprenticeship at Régie Eau d'Azur.",
      matrixEyebrow: "02 · TECHNICAL MATRIX",
      matrixTitle: "Skill Domains",
      searchPlaceholder: "Filter (Java, Cisco, Docker...)",
      all: "All",
      empty: (q: string) => `No skill matches "${q}".`,
    },
    portfolio: {
      title: "My Projects",
      subtitle:
        "Selected engineering projects from Master 1 MIAGE, B.U.T. Networks & Cybersecurity, and open-source software.",
      searchPlaceholder: "Angular, C#, Forensic, IaC...",
      details: "Details",
      report: "Report",
      demo: "Video",
      github: "GitHub",
      all: "All",
      empty: "No project matches your current filter.",
    },
    cv: {
      eyebrow: "AUTOMATICALLY SYNCED WITH PORTFOLIO · PDF / HTML / MARKDOWN",
      title: "Resume / CV",
      btnPdf: "Download PDF",
      btnPrint: "Print / PDF",
      btnHtml: "HTML",
      btnMd: "Markdown",
      btnCopy: "Copy .md",
      copied: "Copied",
      contact: "CONTACT",
      languages: "LANGUAGES",
      certifications: "CERTIFICATIONS",
      interests: "INTERESTS",
      education: "EDUCATION",
      experience: "EXPERIENCE",
      skills: "SKILLS",
      softSkills: "SOFT SKILLS",
      miageCourses: "M1 MIAGE COURSES",
    },
    passions: {
      eyebrow: "INTERESTS",
      title: "My Interests",
      subtitle:
        "Topics that fuel my technical curiosity and daily life beyond university and work.",
    },
  },
};

export function getLocalizedContent(lang: Lang) {
  if (lang === "fr") {
    return {
      personalInfo,
      about,
      certifications,
      miageInfo,
      miageCourses,
      skills,
      projects,
      experience,
      education,
      passions,
      languagesList,
      softSkills,
    };
  }

  return {
    personalInfo: {
      ...personalInfo,
      age: "21 years old",
      phone: "+33 6 95 56 59 74",
      title: "M1 MIAGE Student · Apprentice at Régie Eau d'Azur",
      subtitle: "B.U.T. Networks & Telecommunications (Cybersecurity) Graduate · Sophia Antipolis",
      location: "Cagnes-sur-Mer / Sophia Antipolis, France",
      keyStats: [
        { value: "M1", label: "MIAGE · Sophia Antipolis" },
        { value: "B.U.T.", label: "Networks & Cybersecurity" },
        { value: "6", label: "Certifications · TOEIC 830" },
        { value: "2025→", label: "Régie Eau d'Azur" },
      ],
    },
    about: {
      ...about,
      introduction:
        "Graduate of a B.U.T. in Networks and Telecommunications (Cybersecurity track) from IUT Nice Côte d'Azur, I am currently pursuing a Master 1 MIAGE at Sophia Antipolis while continuing my apprenticeship at Régie Eau d'Azur as an Industrial IT Developer. My profile combines networking and cybersecurity expertise with software engineering, databases, and information systems management.",
    },
    certifications: certifications.map((c) => {
      if (c.shortName === "TOEIC 830") {
        return {
          ...c,
          detail:
            "Overall score 830/990 — Listening: 445 · Reading: 385. Certifies B2+ operational proficiency in professional and technical English.",
          cvLine: "TOEIC: 830/990 (L 445 · R 385)",
        };
      }
      if (c.shortName === "Stormshield CSNA") {
        return {
          ...c,
          detail:
            "Certified Stormshield Network Administrator — SNS firewall administration, application filtering, IPSec VPN, and high availability.",
          badgeText: "Firewall · SNS",
          cvLine: "Stormshield CSNA (SNS Firewall)",
        };
      }
      if (c.shortName === "CCNA 1") {
        return {
          ...c,
          name: "CCNA 1 — Introduction to Networks",
          cvLine: "CCNA 1 — Intro to Networks",
        };
      }
      if (c.shortName === "Voltaire 741") {
        return {
          ...c,
          detail:
            "Business French proficiency level (741 pts, code E7GRARR): professional writing, technical reports, and strategic documentation.",
          badgeText: "741 pts · Business",
          cvLine: "Projet Voltaire: 741 pts (E7GRARR)",
        };
      }
      return c;
    }),
    miageInfo: {
      ...miageInfo,
      fullName: "Computer Science Methods Applied to Business Management (MIAGE)",
      campus: "Université Côte d'Azur — Sophia Antipolis Campus",
      period: "2026 – 2028 (Ongoing)",
      rhythm: "Work-study apprenticeship at Régie Eau d'Azur (Industrial IT Developer)",
      overview:
        "The Sophia Antipolis MIAGE Master's blends advanced software engineering, information systems architecture, data analytics, and business management — extending my Networking & Cybersecurity background into full-stack development and IT governance.",
    },
    miageCourses: miageCourses.map((course) => {
      const enMap: Record<string, { title: string; summary: string }> = {
        "Programmation Web": {
          title: "Web Programming",
          summary: "Full-stack web application engineering with security and automated testing.",
        },
        SGBD: {
          title: "DBMS Internals",
          summary: "Building a relational database engine from scratch in Java 21 (pages, WAL, B-Tree).",
        },
        "OIL — Outils d'Ingénierie Logicielle": {
          title: "Software Engineering Tools (OIL)",
          summary: "Modern REST microservices architecture on the JVM with Spring Boot & Gradle.",
        },
        "Programmation Avancée": {
          title: "Advanced Java Programming",
          summary: "Java reflection, custom runtime annotations, and object persistence.",
        },
        "Ingénierie des exigences": {
          title: "Requirements Engineering",
          summary: "IREB CPRE methodology for eliciting, specifying, validating, and tracing requirements.",
        },
        "Management des SI": {
          title: "Information Systems Management",
          summary: "IT governance, IS security strategy, and enterprise AI adoption.",
        },
        "Planification de projet": {
          title: "Project Planning",
          summary: "WBS decomposition, Gantt scheduling, critical path, and risk management.",
        },
        "Outils Mathématiques (Big Data & ML)": {
          title: "Math Tools for Big Data & ML",
          summary: "Probability, multivariate statistics, regression modeling, and Quarto notebooks.",
        },
        "Analyse Financière": {
          title: "Financial Analysis",
          summary: "Reading balance sheets, income statements, and corporate financial ratios.",
        },
        "Communication for Business": {
          title: "Communication for Business",
          summary: "Professional communication, presentations, and international business English.",
        },
      };
      const tr = enMap[course.title];
      return tr ? { ...course, ...tr } : course;
    }),
    skills,
    projects: projects.map((p) => {
      const enSummary: Record<string, { title?: string; cvTitle?: string; context?: string; description: string; cvBullets?: string[] }> = {
        "MakerShare — Plateforme DIY Full-Stack": {
          title: "MakerShare — Full-Stack DIY Platform",
          cvTitle: "Full-Stack Web Platform (MakerShare)",
          context: "M1 MIAGE · Web Engineering",
          description:
            "Full-stack DIY tutorial sharing platform (Angular 22, Node.js/Express 5, MongoDB) with 4 visibility tiers, typo-tolerant search, and 790 automated tests.",
          cvBullets: [
            "Built with **Angular 22**, **Node.js / Express** and **MongoDB**.",
            "**790 automated tests**, **Docker** and **SHA-256** secret links.",
          ],
        },
        "La Veille — Journal Tech & Cyber Automatisé (Self-Hosted)": {
          title: "La Veille — Automated Self-Hosted Tech & Cyber Newspaper",
          cvTitle: "Automated Self-Hosted Tech Newspaper (La Veille)",
          context: "Personal Project · Self-Hosted & AI",
          description:
            "Zero-build static daily tech & cybersecurity newspaper (6 themes including SOC Console & Terminal) fed every morning by an AI pipeline, indexed in Python, and synced to a NAS via Docker / Nginx.",
        },
        "SAE 601 — Réponse à incident & Forensic LockBit 3.0": {
          title: "SAE 601 — Incident Response & LockBit 3.0 Forensics",
          cvTitle: "Forensic Investigation & Incident Response",
          context: "B.U.T. 3 · Cybersecurity",
          description:
            "End-to-end forensic incident response on a LockBit 3.0 hospital ransomware case: raw log correlation, ANSSI Cyber Kill Chain, MITRE ATT&CK IoCs, root-cause tree & BCP/DRP.",
          cvBullets: [
            "**Forensic** log analysis (**VPN**, **Active Directory**, **ESXi**, Firewall).",
            "**MITRE ATT&CK** mapping, **ANSSI**, **BCP/DRP** & **EBIOS RM**.",
          ],
        },
        "Application Android « JugementDay »": {
          title: "Android App « JugementDay »",
          cvTitle: "Connected Android Application Development",
          context: "B.U.T. 2 · Mobile Development",
          description:
            "Native Android app (Java/XML) connected to a PHP REST API and SQLite database for rating media, accounts, and multithreaded queries.",
          cvBullets: [
            "End-to-end **Java** development (**Android Studio**).",
            "Custom **Web API (PHP)** and **SQLite** database.",
          ],
        },
        "Mini-SGBD — Moteur transactionnel Java 21": {
          title: "Mini-DBMS — Transactional Storage Engine (Java 21)",
          context: "M1 MIAGE · DBMS Internals",
          description:
            "Oracle-inspired DBMS engine written in Java 21: 4KB paged storage, Buffer Manager, ACID transactions, locks, WAL logging, crash recovery (REDO/UNDO) & B-Tree index.",
          cvBullets: [
            "**Java 21** database engine: **4KB paged storage**, Buffer Manager, **ACID** transactions & locking.",
            "Consistent reads (**TIA/TIV**), **WAL** crash recovery (**REDO/UNDO**), and **B-Tree** index.",
          ],
        },
        "SAE 501 — Infrastructure Cloud Haute Disponibilité (IaC)": {
          title: "SAE 501 — High-Availability Cloud Infrastructure (IaC)",
          context: "B.U.T. 3 · Cloud & DevOps",
          description:
            "Fully automated Infrastructure-as-Code (Packer, Terraform, Ansible) deploying a redundant HA media streaming cluster on Proxmox with Nginx/Keepalived VIP & LDAP.",
          cvBullets: [
            "Automated Proxmox IaC deployment with Packer (Debian Preseed), Terraform, and Ansible.",
            "HA stack: 2× Nginx/Keepalived VIP, 2× Jellyfin Docker, 2× LDAP & centralized Samba.",
          ],
        },
      };
      const tr = enSummary[p.title];
      return tr ? { ...p, ...tr } : p;
    }),
    experience: [
      {
        ...experience[0],
        date: "2025 – Present",
        title: "Internship & Apprenticeship — Industrial IT Developer",
        cvTitle: "Internship & Apprenticeship at Régie Eau d'Azur",
        company: "Régie Eau d'Azur (Nice Côte d'Azur Metropolis)",
        badge: "Ongoing · B.U.T.3 → M1 MIAGE",
        cvBullets: [
          "Industrial IT development & **LoRaWAN** IoT network.",
          "**Linux** system administration & **Bash** scripting.",
          "Teamwork (continued from **B.U.T.3** into **M1 MIAGE**).",
        ],
        description:
          "Started in my 3rd year of B.U.T. R&T and continued into Master 1 MIAGE. I develop and maintain industrial IT tools, administer Linux environments, write Bash automation scripts, and work on connected sensor infrastructures (LoRaWAN) for water utility operations across the Nice metropolis.",
      },
      {
        ...experience[1],
        date: "April – June 2025",
        title: "Networks & IoT Intern (LoRaWAN)",
        company: "Régie Eau d'Azur",
        badge: "B.U.T.2 Internship",
        cvBullets: [
          "Studied and deployed LoRaWAN field devices for telemetry sensor data collection.",
          "Directly converted into my ongoing work-study apprenticeship.",
        ],
        description:
          "Second-year internship focused on deploying and analyzing LoRaWAN field gateways and sensors for metropolitan water telemetry. Directly led to my ongoing apprenticeship.",
      },
    ],
    education: [
      {
        ...education[0],
        date: "2026 – 2028",
        title: "Master 1 MIAGE (Apprenticeship)",
        cvTitle: "Master 1 MIAGE — Sophia Antipolis",
        institution: "Université Côte d'Azur — Sophia Antipolis Campus",
        badge: "In Progress",
        cvBullets: [
          "Software engineering (**Angular**, **Java**, **Spring Boot**, **DBMS**) & **IS Mgmt**.",
          "Work-study **apprenticeship** at **Régie Eau d'Azur**.",
        ],
        description:
          "Currently enrolled in Master 1 MIAGE at Sophia Antipolis while continuing my apprenticeship at Régie Eau d'Azur. Core modules include Web Programming (Angular/Node/MongoDB), DBMS Internals (Java), Spring Boot Microservices, Advanced Java, IREB Requirements Engineering, IS Management, Project Planning, Math for Big Data/ML, Financial Analysis, and Business Communication.",
      },
      {
        ...education[1],
        date: "2023 – 2026",
        title: "B.U.T. Networks & Telecommunications — Cybersecurity Track",
        cvTitle: "IUT Nice Sophia (06560)",
        institution: "IUT Nice Côte d'Azur — Sophia Antipolis",
        badge: "Graduated · Valedictorian Yr 2",
        cvBullets: [
          "**B.U.T. Networks & Telecommunications** (**Cybersecurity** track).",
          "**Valedictorian** Yr 2 (S3 & S4) · **DUT** (2025) & **B.U.T.3** (2026).",
        ],
        description:
          "Three-year technological Bachelor's degree in Networking and Cybersecurity. Ranked 1st in class in Year 2 (S3 & S4), covering Cisco enterprise routing/switching, pentesting, digital forensics, Stormshield firewalls, and Cloud Infrastructure-as-Code (Packer, Terraform, Ansible, ArgoCD).",
      },
      {
        ...education[2],
        date: "2020 – 2023",
        title: "French General Baccalaureate (Honors)",
        cvTitle: "Lycée Auguste Renoir (06800)",
        institution: "Lycée Auguste Renoir — Cagnes-sur-Mer",
        badge: "20/20 Computer Science",
        cvBullets: [
          "**General Baccalaureate** — **Computer Science (20/20)** & **Mathematics**.",
        ],
        description:
          "General Baccalaureate with honors, majoring in Computer Science (20/20), Mathematics, and Contemporary English.",
      },
    ],
    passions: [
      {
        ...passions[0],
        title: "PC Hardware & Gaming Tech",
        shortCv: "Custom PC building, hardware architecture & performance tuning (Intel, AMD, NVIDIA).",
        description:
          "Passionate about PC hardware for years, I build custom rigs from scratch and closely follow hardware architectures (Intel, AMD, NVIDIA) and system optimization — which directly inspired PulseDeck.",
      },
      {
        ...passions[1],
        title: "Video Games & E-Sports",
        shortCv: "Competitive gaming & daily follow-up of international e-sports tournaments.",
        description:
          "Lifelong gaming and e-sports enthusiast following competitive scenes daily — a passion that also inspired my very first responsive website and my M1 MIAGE e-sports microservice.",
      },
    ],
    languagesList: [
      { name: "French", level: "Native" },
      { name: "English", level: "B2+ · TOEIC 830 (L 445 / R 385)" },
      { name: "Italian", level: "A1+ Beginner" },
    ],
    softSkills: [
      "Curiosity",
      "Teamwork",
      "Continuous & autonomous learning",
      "Analytical mindset",
    ],
  };
}
