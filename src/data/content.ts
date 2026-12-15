import {
  Github,
  Linkedin,
  Mail,
  Code,
  Network,
  Shield,
  Server,
  Gamepad2,
  GraduationCap,
  Cpu,
  Database,
  Cloud,
  Briefcase,
  Radio,
  Award,
  BookOpen,
  Layers,
  Terminal,
  BarChart3,
  FileCheck2,
} from "lucide-react";

export const personalInfo = {
  name: "Thomas Deloup",
  cvDisplayName: "DELOUP THOMAS",
  age: "21 ans",
  phone: "06 95 56 59 74",
  title: "Étudiant M1 MIAGE · Alternant Régie Eau d'Azur",
  subtitle: "Diplômé BUT Réseaux & Télécommunications (Cybersécurité) · Sophia Antipolis",
  location: "Cagnes-sur-Mer / Sophia Antipolis (06)",
  portfolioUrl: "https://deloup.vercel.app",
  universityEmail: "thomas.deloup@etu.univ-cotedazur.fr",
  socials: [
    { name: "GitHub", url: "https://github.com/xKayato/", icon: Github },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/thomasdeloup/", icon: Linkedin },
    { name: "Email", url: "mailto:thomas.deloup@etu.univ-cotedazur.fr", icon: Mail },
  ],
  cvUrl: "/CV_DELOUP.pdf",
  cvUrlEn: "/CV_DELOUP_EN.pdf",
  keyStats: [
    { value: "M1", label: "MIAGE · Sophia Antipolis" },
    { value: "BUT R&T", label: "Diplômé · Cybersécurité" },
    { value: "6", label: "Certifications · TOEIC 830" },
    { value: "2025→", label: "Alternance Eau d'Azur" },
  ],
};

export const languagesList = [
  { name: "Français", level: "Langue maternelle" },
  { name: "Anglais", level: "B2+ · TOEIC 830 (L 445 / R 385)" },
  { name: "Italien", level: "Niveau A1+" },
];

export const softSkills = [
  "Curiosité",
  "Travail en équipe",
  "Apprentissage continu et autonome",
  "Esprit d'analyse",
];

export const about = {
  introduction: `Diplômé d'un BUT Réseaux et Télécommunications (parcours Cybersécurité) à l'IUT Nice Côte d'Azur, je poursuis actuellement en Master 1 MIAGE sur le campus de Sophia Antipolis tout en continuant mon alternance chez Régie Eau d'Azur en tant que développeur informatique industriel. Mon profil associe la maîtrise des infrastructures réseaux et de la cybersécurité à l'ingénierie logicielle, aux bases de données et au management des systèmes d'information.`,
  imageUrl: "/CV_photo.jpg",
};

export interface Certification {
  name: string;
  shortName: string;
  issuer: string;
  category: "Réseaux" | "Cybersécurité" | "Langues" | "Communication";
  detail: string;
  badgeText: string;
  cvLine: string;
  imageUrl?: string;
}

export const certifications: Certification[] = [
  {
    name: "TOEIC — 830 / 990",
    shortName: "TOEIC 830",
    issuer: "ETS Global",
    category: "Langues",
    detail: "Score global 830/990 — Listening : 445 · Reading : 385. Atteste d'un niveau B2+ opérationnel en anglais professionnel et technique.",
    badgeText: "L: 445 · R: 385",
    cvLine: "TOEIC : 830/990 (L 445 · R 385)",
    imageUrl: "/cert-toeic.webp",
  },
  {
    name: "Stormshield CSNA",
    shortName: "Stormshield CSNA",
    issuer: "Stormshield Institute",
    category: "Cybersécurité",
    detail: "Certified Stormshield Network Administrator — administration pare-feu SNS, filtrage applicatif, VPN IPSec et haute disponibilité.",
    badgeText: "Pare-feu · SNS",
    cvLine: "Stormshield CSNA (Pare-feu SNS)",
    imageUrl: "/cert-stormshield.webp",
  },
  {
    name: "CCNA 3 — Enterprise Networking, Security & Automation",
    shortName: "CCNA 3",
    issuer: "Cisco Networking Academy",
    category: "Réseaux",
    detail: "OSPF multi-aire, sécurité des réseaux d'entreprise, NAT, VPN, QoS, architecture WAN et automatisation réseau.",
    badgeText: "Cisco · Enterprise",
    cvLine: "CCNA 3 — Enterprise & Security",
    imageUrl: "/cert-ccna3.webp",
  },
  {
    name: "CCNA 2 — Switching, Routing & Wireless",
    shortName: "CCNA 2",
    issuer: "Cisco Networking Academy",
    category: "Réseaux",
    detail: "VLANs, trunks, Spanning Tree (STP), routage statique & dynamique, Port Security, ACLs et réseaux WLAN.",
    badgeText: "Cisco · Switching",
    cvLine: "CCNA 2 — Switching & Routing",
    imageUrl: "/ccna2.webp",
  },
  {
    name: "CCNA 1 — Introduction aux réseaux",
    shortName: "CCNA 1",
    issuer: "Cisco Networking Academy",
    category: "Réseaux",
    detail: "Modèles OSI & TCP/IP, adressage IPv4/IPv6, sous-réseaux, Cisco IOS, DHCP, DNS et sécurisation initiale.",
    badgeText: "Cisco · Réseaux",
    cvLine: "CCNA 1 — Introduction réseaux",
    imageUrl: "/ccna1.webp",
  },
  {
    name: "Projet Voltaire — 741 pts",
    shortName: "Voltaire 741",
    issuer: "Certificat Voltaire (E7GRARR)",
    category: "Communication",
    detail: "Niveau « Orthographe Affaires » (code E7GRARR) : rédaction professionnelle, comptes rendus techniques et documentation stratégique.",
    badgeText: "741 pts · Affaires",
    cvLine: "Voltaire : 741 pts (E7GRARR)",
    imageUrl: "/voltaire.webp",
  },
];

export interface MiageCourse {
  title: string;
  pole: "Développement & Architecture" | "Systèmes d'Information & Projet" | "Data, Finance & Communication";
  summary: string;
  topics: string[];
  icon: typeof Code;
}

export const miageInfo = {
  degree: "Master 1 MIAGE",
  fullName: "Méthodes Informatiques Appliquées à la Gestion des Entreprises",
  campus: "Université Côte d'Azur — Campus Sophia Antipolis",
  period: "2026 – 2028 (en cours)",
  rhythm: "En alternance chez Régie Eau d'Azur (Développeur Informatique Industriel)",
  overview:
    "La MIAGE de Sophia Antipolis combine ingénierie logicielle avancée, architecture des systèmes d'information, analyse de données et culture d'entreprise. Elle prolonge naturellement mon socle Réseaux & Cybersécurité vers le développement applicatif et le pilotage de projets SI.",
};

export const miageCourses: MiageCourse[] = [
  {
    title: "Programmation Web",
    pole: "Développement & Architecture",
    summary: "Développement d'applications web complètes full-stack, sécurisées et testées.",
    topics: ["Angular 22", "TypeScript", "Node.js / Express", "MongoDB", "Docker", "Tests auto"],
    icon: Code,
  },
  {
    title: "SGBD",
    pole: "Développement & Architecture",
    summary: "Fonctionnement interne d'un moteur de base de données relationnel codé de zéro en Java.",
    topics: ["Pages 4 Ko", "Buffer Manager", "ACID & Verrous", "TIA / TIV", "Journal WAL", "Index B-Arbre"],
    icon: Database,
  },
  {
    title: "OIL — Outils d'Ingénierie Logicielle",
    pole: "Développement & Architecture",
    summary: "Conception de microservices REST modernes sur la JVM et outillage de build.",
    topics: ["Java 25", "Spring Boot 4", "Gradle", "Spring Data JPA", "API REST", "H2"],
    icon: Layers,
  },
  {
    title: "Programmation Avancée",
    pole: "Développement & Architecture",
    summary: "Mécanismes avancés du langage Java pour concevoir des frameworks et outils génériques.",
    topics: ["Introspection", "Réflexion Java", "Annotations Runtime", "Sérialisation", "Persistance"],
    icon: Terminal,
  },
  {
    title: "Ingénierie des exigences",
    pole: "Systèmes d'Information & Projet",
    summary: "Méthodologie IREB CPRE pour recueillir, formaliser et valider les besoins métier.",
    topics: ["IREB CPRE", "Élicitation", "Spécification", "Validation", "Traçabilité"],
    icon: FileCheck2,
  },
  {
    title: "Management des SI",
    pole: "Systèmes d'Information & Projet",
    summary: "Gouvernance informatique, sécurité des SI et intégration stratégique de l'IA en entreprise.",
    topics: ["Gouvernance SI", "Sécurité SI", "Stratégie IT", "Enjeux IA"],
    icon: Shield,
  },
  {
    title: "Planification de projet",
    pole: "Systèmes d'Information & Projet",
    summary: "Organisation, chiffrage, ordonnancement et pilotage des risques d'un projet SI.",
    topics: ["WBS & Gantt", "Chemin critique", "Gestion des risques", "Livrables"],
    icon: Briefcase,
  },
  {
    title: "Outils Mathématiques (Big Data & ML)",
    pole: "Data, Finance & Communication",
    summary: "Bases mathématiques pour l'analyse de données et le machine learning sous Quarto.",
    topics: ["Probabilités", "Statistiques multivariées", "Régression", "Quarto"],
    icon: BarChart3,
  },
  {
    title: "Analyse Financière",
    pole: "Data, Finance & Communication",
    summary: "Compréhension économique de l'entreprise : bilan, compte de résultat et indicateurs clés.",
    topics: ["Bilan comptable", "Compte de résultat", "SIG & Ratios", "Rentabilité"],
    icon: BookOpen,
  },
  {
    title: "Communication for Business",
    pole: "Data, Finance & Communication",
    summary: "Communication professionnelle, prise de parole et supports business en contexte international.",
    topics: ["Business English", "Présentation orale", "Communication écrite", "Synthèse"],
    icon: GraduationCap,
  },
];

export const skills = [
  {
    category: "Langages & Programmation",
    mainCategory: "Développement",
    icon: Code,
    description: "Développement applicatif, scripting système et programmation orientée objet avancée.",
    items: ["Java (21 / 25)", "C# (.NET)", "TypeScript", "JavaScript", "Python", "PHP", "C", "SQL", "Bash"],
  },
  {
    category: "Frameworks Web, Mobile & API",
    mainCategory: "Développement",
    icon: Layers,
    description: "Conception d'applications web modernes, microservices REST et applications Android.",
    items: ["Angular 22", "React", "Spring Boot 4", "Node.js / Express", "Android (Java/XML)", "REST / WebSocket", "Tailwind CSS"],
  },
  {
    category: "Bases de Données & Ingénierie",
    mainCategory: "Développement",
    icon: Database,
    description: "Modélisation, requêtage, moteurs transactionnels et outils de build/tests.",
    items: ["PostgreSQL / MySQL", "MongoDB Atlas", "SQLite / H2", "Moteur SGBD (WAL, B-Arbre)", "Git", "Maven / Gradle"],
  },
  {
    category: "Architecture & Routage Réseau",
    mainCategory: "Réseaux",
    icon: Network,
    description: "Conception, administration et optimisation d'infrastructures LAN, campus et opérateur.",
    items: ["Cisco IOS (CCNA 1-2-3)", "VLAN / STP", "OSPF / RIP", "BGP", "MPLS", "HSRP", "IPv4 / IPv6", "Wi-Fi / WLAN"],
  },
  {
    category: "Services & Simulation Réseau",
    mainCategory: "Réseaux",
    icon: Radio,
    description: "Déploiement de services réseau d'entreprise, IoT bas débit et diagnostic de flux.",
    items: ["DNS / DHCP / LDAP", "VPN IPSec", "LoRaWAN / IoT", "GNS3", "Cisco Packet Tracer", "Wireshark"],
  },
  {
    category: "Pentest & Audit de Sécurité",
    mainCategory: "Cybersécurité",
    icon: Shield,
    description: "Tests d'intrusion en boîte grise, recherche de vulnérabilités et rédaction de rapports d'audit.",
    items: ["Nmap", "Burp Suite", "Metasploit", "SQLMap", "Nessus", "Pivot SSH", "Analyse de malware"],
  },
  {
    category: "Défense, Forensic & Gouvernance",
    mainCategory: "Cybersécurité",
    icon: Award,
    description: "Sécurisation périmétrique, investigation post-incident et gestion de crise cyber.",
    items: ["Stormshield CSNA", "Forensic & Logs", "MITRE ATT&CK / IoC", "EBIOS RM", "PCA / PRA", "ISO 22301 / RGPD", "Supervision Sécu"],
  },
  {
    category: "Cloud, IaC & DevOps",
    mainCategory: "Cloud & Systèmes",
    icon: Cloud,
    description: "Automatisation d'infrastructures haute disponibilité et déploiement continu GitOps.",
    items: ["Docker", "Terraform", "Ansible", "Packer", "ArgoCD (GitOps)", "Proxmox / VMware", "Nginx & Keepalived"],
  },
  {
    category: "Administration Système",
    mainCategory: "Cloud & Systèmes",
    icon: Server,
    description: "Administration avancée d'environnements Linux et Windows Server en entreprise.",
    items: ["Linux (Debian / Ubuntu)", "Windows Server & AD", "Samba / NFS", "Automatisation Bash", "Gestion de parc"],
  },
  {
    category: "Gestion de Projet & SI (MIAGE)",
    mainCategory: "Gestion & SI",
    icon: Briefcase,
    description: "Cadrage des besoins, pilotage de projet, analyse financière et communication professionnelle.",
    items: ["Ingénierie des exigences (IREB)", "Management des SI", "Gantt / RACI", "Analyse financière", "Statistiques / Quarto", "Rédaction pro (Voltaire 741)"],
  },
];

export interface Project {
  title: string;
  cvTitle?: string;
  year: string;
  context: string;
  description: string;
  /** Note d'importance (1-100) : seuls les projets les mieux notés apparaissent automatiquement sur le CV dynamique */
  cvScore: number;
  /** Permet d'exclure explicitement un projet du CV même si sa note est élevée */
  includeInCv?: boolean;
  /** Résumé court en points pour le CV dynamique */
  cvBullets?: string[];
  tags: {
    categories: string[];
    notions: string[];
    logiciels: string[];
  };
  images: string[];
  visualBadge?: string;
  link?: string;
  demoVideoUrl?: string;
  detailedDescription: string;
  highlights?: string[];
  deliverables?: {
    label: string;
    url: string;
  };
}

export const projects: Project[] = [
  {
    title: "MakerShare — Plateforme DIY Full-Stack",
    cvTitle: "Plateforme web Full-Stack (MakerShare)",
    year: "2026",
    context: "M1 MIAGE · Programmation Web",
    cvScore: 98,
    includeInCv: true,
    cvBullets: [
      "Développement **Angular 22**, **Node.js / Express** et **MongoDB**.",
      "**790 tests** automatisés, **Docker** et liens sécurisés (**SHA-256**).",
    ],
    description:
      "Plateforme complète de partage de tutoriels DIY (Angular 22, Node.js/Express 5, MongoDB) avec 4 niveaux de visibilité, recherche tolérante aux fautes et 790 tests automatisés.",
    tags: {
      categories: ["Développement", "MIAGE M1"],
      notions: ["Angular 22", "Node.js", "Express 5", "MongoDB", "JWT", "SHA-256", "Tests auto"],
      logiciels: ["Docker", "MongoDB Atlas"],
    },
    images: ["/proj-makershare.webp", "/makershare.webp"],
    link: "https://github.com/xKayato/AngularM1_Miage_2026_2027_TP123",
    demoVideoUrl: "https://youtu.be/F-uO6JGuhsg",
    highlights: [
      "790 tests passants (366 tests API + 424 tests Angular)",
      "Liens secrets hashés en SHA-256 transmis par en-tête (zéro fuite dans les URLs)",
      "Upload vérifié octet par octet (magic bytes) et médias servis uniquement après contrôle des droits",
      "Déploiement clé en main avec Docker Compose (100 projets de démo)",
    ],
    detailedDescription:
      "Développée en Master 1 MIAGE à Sophia Antipolis, MakerShare permet à des créateurs de publier des tutoriels en Markdown enrichis d'images, de plans PDF et d'extraits audio, tout en contrôlant finement la visibilité (public, followers, abonnés ou lien secret temporaire).\n\nL'architecture repose sur Angular 22 (composants standalone, Signals, TypeScript strict) côté client et Node.js 24 / Express 5 / MongoDB Atlas côté serveur. Un soin particulier a été porté à la sécurité (aucun fichier privé exposé en statique, contrôle d'accès par Blob, quotas atomiques, révocation de sessions) ainsi qu'aux performances (lazy loading, bundle initial de 124 Ko, API 20–50 ms).",
  },
  {
    title: "PulseDeck — Monitoring PC & Stream Deck Web",
    year: "2026",
    context: "Projet Personnel · Open Source (MIT)",
    cvScore: 95,
    includeInCv: false,
    cvBullets: [
      "Application Windows **C# / .NET** (**HTTP/WebSocket**) transformant un téléphone en dashboard PC & Stream Deck.",
      "100 % user-mode compatible anti-cheat (~6 Mo RAM), appairage QR/token **256 bits**.",
    ],
    description:
      "Logiciel Windows open-source (C# / .NET + WebSocket) transformant n'importe quel smartphone ou tablette en dashboard de télémétrie PC temps réel et Stream Deck via navigateur, sans pilote ni injection.",
    tags: {
      categories: ["Développement", "Cloud & Systèmes", "Cybersécurité"],
      notions: ["C# / .NET", "WebSocket", "Monitoring HW", "Sécurité locale", "Tests xUnit"],
      logiciels: ["Windows", "OBS", "Discord"],
    },
    images: ["/proj-pulsedeck-cover.webp", "/proj-pulsedeck.webp", "/proj-pulsedeck-editor.webp"],
    link: "https://github.com/xKayato/PulseDeck",
    highlights: [
      "100 % user-mode sans pilote ni injection (compatible Vanguard, EAC, BattlEye)",
      "Ultra-léger : ~6 Mo de RAM et 0 % CPU quand aucun écran n'est connecté",
      "Éditeur HUD glisser-déposer avec 14 profils prêts à l'emploi, OBS & Discord",
      "Sécurisé par design : LAN uniquement, token 256 bits / PIN, audit 0 faille critique",
    ],
    detailedDescription:
      "PulseDeck est un projet personnel open-source sous licence MIT développé en C# (.NET) et Vanilla HTML/CSS/JS. Il transforme n'importe quel téléphone ou tablette en tableau de bord temps réel (températures CPU/GPU, FPS, courbes, mélangeur audio, contrôles OBS/Discord, boutons Stream Deck) sans aucune application mobile à installer.\n\nConçu avec une approche stricte de performance et de sécurité : zéro télémétrie, serveur local HTTP/WebSocket, appairage par QR Code (token 256 bits) ou PIN, éditeur réservé au PC et suite de tests unitaires xUnit.",
  },
  {
    title: "La Veille — Journal Tech & Cyber Automatisé (Self-Hosted)",
    cvTitle: "Journal tech automatisé & self-hosted (La Veille)",
    year: "2026",
    context: "Projet Personnel · Self-Hosted & IA",
    cvScore: 86,
    includeInCv: false,
    description:
      "Journal tech quotidien 100 % statique (HTML/CSS/JS sans build, 6 thèmes dont Console SOC & Terminal) alimenté chaque matin par une tâche IA planifiée, indexé en Python et synchronisé sur NAS via Docker Compose / Nginx.",
    tags: {
      categories: ["Développement", "Cloud & Systèmes", "Cybersécurité"],
      notions: ["Automatisation IA", "Veille Cyber", "Self-Hosted", "Site Statique", "JSON / Python"],
      logiciels: ["Docker", "Nginx", "Git", "Traefik"],
    },
    images: ["/proj-laveille.svg"],
    visualBadge: "CRON IA · PYTHON · DOCKER NGINX",
    link: "https://github.com/xKayato/la-veille",
    highlights: [
      "Pipeline quotidien 100 % automatisé (08:07) : collecte, rédaction JSON structurée, indexation Python (`build_index.py`) et push GitHub",
      "Déploiement self-hosted sur NAS via Docker Compose / Dockhand (`alpine/git` sync 15 min + `nginx:alpine` + Traefik)",
      "6 thèmes complets (Terminal, Quotidien, Console SOC, Néon nuit, Zine rétro, Magazine tech) + clair/sombre & mode lecture",
      "TL;DR, niveaux de gravité cyber (critique / élevée / à surveiller), archives filtrables sur 366 jours et récap hebdomadaire",
    ],
    detailedDescription:
      "« La Veille » est mon journal tech & cybersécurité personnel auto-hébergé. Chaque matin à 08:07, une tâche planifiée Claude analyse l'actualité des dernières 24h (Cybersécurité, IA, GitHub Trending, Self-hosted & homelab, Hardware, Réglementation), génère une édition JSON structurée, exécute un script Python d'indexation et de rétention (366 jours / 53 semaines), puis pousse le résultat sur GitHub.\n\nCôté infrastructure, un stack Docker Compose (Dockhand) sur mon NAS synchronise automatiquement le dépôt toutes les 15 minutes et sert le site 100 % statique via Nginx (compatible Traefik) avec zéro dépendance front-end ni étape de build.",
  },
  {
    title: "SAE 601 — Réponse à incident & Forensic LockBit 3.0",
    cvTitle: "Investigation forensique & réponse à incident",
    year: "2026",
    context: "BUT3 R&T · Cybersécurité",
    cvScore: 96,
    includeInCv: true,
    cvBullets: [
      "Analyse **forensique** de logs (**VPN**, **Active Directory**, **ESXi**, Firewall).",
      "Cartographie **MITRE ATT&CK**, **ANSSI**, **PCA/PRA** et **EBIOS RM**.",
    ],
    description:
      "Investigation forensique complète sur une cyberattaque ransomware (cas hospitalier LockBit 3.0) : analyse de logs bruts, Cyber Kill Chain ANSSI, IoC MITRE ATT&CK, arbre des causes et PCA/PRA.",
    tags: {
      categories: ["Cybersécurité", "BUT3"],
      notions: ["Forensic", "Analyse de logs", "MITRE ATT&CK", "ANSSI / ISO 27035", "PCA / PRA", "EBIOS RM", "RGPD"],
      logiciels: ["Active Directory", "VMware ESXi", "Veeam"],
    },
    images: ["/proj-sae601.webp"],
    visualBadge: "FORENSIC · ANSSI · LOCKBIT 3.0",
    deliverables: {
      label: "Rapport technique & Forensic (PDF · 47 p.)",
      url: "/reports/SAE601_Rapport_Forensic_LockBit.pdf",
    },
    highlights: [
      "Rôle dédié : Analyse d'attaque & Investigation forensique des journaux bruts",
      "Corrélation multi-sources (VPN Pulse Secure, AD, ESXi, Firewall, Proxy, Veeam) et resynchronisation UTC/local",
      "Cartographie complète des IoC (IPs, domaines, hashes, comptes compromis) alignés MITRE ATT&CK",
      "Modélisation de l'arbre des causes et livrables de gouvernance (EBIOS RM, RGPD, ISO 22301, PCA/PRA)",
    ],
    detailedDescription:
      "Projet majeur de fin de BUT3 Cybersécurité inspiré de la cyberattaque LockBit 3.0 contre un centre hospitalier (90 % du SI virtuel chiffré, 148 VMs impactées).\n\nJ'ai pris en charge le volet Analyse d'Attaque et Investigation Forensique : exploitation des journaux bruts (VPN, contrôleurs de domaine Windows, hyperviseurs VMware ESXi, pare-feu FortiGate, proxy Squid et serveur Veeam), résolution des décalages horaires UTC/heure locale, reconstitution chronologique selon les 5 phases de l'ANSSI, identification des signaux faibles manqués et construction de l'arbre des causes jusqu'aux recommandations de durcissement (MFA, Tiering AD, LAPS, dépôts immuables).",
  },
  {
    title: "Mini-SGBD — Moteur transactionnel Java 21",
    year: "2026",
    context: "M1 MIAGE · SGBD",
    cvScore: 92,
    includeInCv: true,
    cvBullets: [
      "Moteur **SGBD** codé en **Java 21** : stockage par **pages 4 Ko**, Buffer Manager, transactions **ACID** & verrous.",
      "Lecture cohérente **TIA/TIV**, journal **WAL** avec reprise sur panne **REDO/UNDO** et index **B-Arbre**.",
    ],
    description:
      "Implémentation complète d'un cœur de SGBD inspiré d'Oracle en Java 21 : stockage par pages, Buffer Manager, transactions ACID, verrous, journal WAL, reprise sur panne et index B-Arbre.",
    tags: {
      categories: ["Développement", "MIAGE M1"],
      notions: ["Java 21", "ACID", "Buffer Manager", "WAL", "REDO / UNDO", "B-Arbre"],
      logiciels: ["Maven", "Git"],
    },
    images: ["/proj-minisgbd.webp"],
    visualBadge: "JAVA 21 · MOTEUR SGBD · B-TREE",
    highlights: [
      "Stockage physique paginé (pages de 4096 octets, 40 enregistrements par page)",
      "Contrôle de concurrence par verrous exclusifs et cohérence de lecture TIA/TIV",
      "Journalisation Write-Ahead Logging (WAL) et reprise automatique après crash (REDO/UNDO)",
      "Index B-Arbre d'ordre M réduisant la recherche à O(log N) avec benchmark intégré",
    ],
    detailedDescription:
      "Construit étape par étape (8 incréments tagués sous Git) dans le cours de Systèmes de Gestion de Bases de Données en M1 MIAGE, ce Mini-SGBD reproduit les mécanismes fondamentaux d'un moteur industriel comme Oracle.\n\nIl couvre toute la chaîne : découpage binaire en pages de 4 Ko, cache mémoire (FIX, UNFIX, USE, FORCE), transactions BEGIN/COMMIT/ROLLBACK, verrouillage exclusif sans interblocage, lecture cohérente sans blocage des lecteurs (images avant TIV / images après TIA), journalisation WAL avec checkpoints, reprise sur panne (Analyse, REDO, UNDO) et indexation par B-Arbre, le tout accompagné d'une CLI et d'une interface graphique.",
  },
  {
    title: "SAE 501 — Infrastructure Cloud Haute Disponibilité (IaC)",
    year: "2025 – 2026",
    context: "BUT3 R&T · Cloud & DevOps",
    cvScore: 90,
    includeInCv: true,
    cvBullets: [
      "Déploiement automatisé sur Proxmox avec Packer (Preseed Debian), Terraform et Ansible.",
      "Architecture HA : 2× Nginx/Keepalived (VIP), 2× Jellyfin Docker, 2× LDAP et stockage Samba.",
    ],
    description:
      "Déploiement entièrement automatisé en Infrastructure as Code (Packer, Terraform, Ansible) d'une plateforme de streaming redondée sous Proxmox avec Load Balancing Nginx/Keepalived et LDAP.",
    tags: {
      categories: ["Cloud & Systèmes", "Réseaux", "BUT3"],
      notions: ["Infrastructure as Code", "Haute disponibilité", "Load Balancing", "VIP Keepalived", "LDAP", "Samba"],
      logiciels: ["Packer", "Terraform", "Ansible", "Proxmox", "Docker", "Nginx"],
    },
    images: ["/proj-sae501.webp"],
    visualBadge: "PACKER · TERRAFORM · ANSIBLE",
    link: "https://github.com/xKayato/SAE501_starberrinum",
    highlights: [
      "Création automatisée de 4 templates Debian sans intervention via Packer & Preseed",
      "Provisionnement déclaratif de 7 VMs sur Proxmox via Terraform",
      "Configuration automatisée par Ansible : 2× Nginx/Keepalived (VIP), 2× Jellyfin Docker, 2× LDAP, 1× Samba 500 Go",
      "Basculement automatique (failover) et persistance de session (ip_hash)",
    ],
    detailedDescription:
      "Dans le cadre de la SAE 501 en 3ème année de BUT R&T, nous avons conçu et automatisé de bout en bout une infrastructure cloud redondante et hautement disponible hébergeant un service de streaming multimédia (Jellyfin).\n\nLa chaîne d'automatisation combine Packer (génération d'images Debian pré-configurées via preseed), Terraform (instanciation des 7 machines virtuelles sur Proxmox) et Ansible (déploiement des stacks Docker, montage CIFS du stockage centralisé Samba, annuaire LDAP redondé et haute disponibilité frontale assurée par deux reverse-proxies Nginx derrière une adresse IP virtuelle Keepalived).",
  },
  {
    title: "Microservice REST `team-service` — Spring Boot 4",
    year: "2026",
    context: "M1 MIAGE · OIL",
    cvScore: 82,
    includeInCv: true,
    description:
      "Conception d'un microservice REST de gestion d'équipes e-sport en Java 25 et Spring Boot 4 avec Gradle, Spring Data JPA et base H2.",
    tags: {
      categories: ["Développement", "MIAGE M1"],
      notions: ["Java 25", "Spring Boot 4", "API REST", "JPA", "Microservices"],
      logiciels: ["Gradle", "H2 Database", "IntelliJ IDEA"],
    },
    images: ["/proj-microservice.webp"],
    visualBadge: "JAVA 25 · SPRING BOOT 4 · REST",
    highlights: [
      "Architecture en couches propre : Entity, Repository, Service, RestController",
      "Endpoints CRUD REST (/api/teams) avec gestion des codes HTTP (200, 201, 404)",
      "Initialisation automatique des données via CommandLineRunner et console H2",
    ],
    detailedDescription:
      "Premier microservice d'une plateforme de tournoi e-sport développé en cours d'Outils d'Ingénierie Logicielle (OIL) en M1 MIAGE. Développé sous Java 25, Spring Boot 4.2 et Gradle, il expose une API REST complète pour gérer les équipes et leurs scores Elo, avec persistance Spring Data JPA / H2 et versioning par tags Git à chaque jalon.",
  },
  {
    title: "SAE 502 — Solution de sauvegarde centralisée & Dashboard",
    year: "2025",
    context: "BUT3 R&T · Gestion de projet & Dev",
    cvScore: 84,
    includeInCv: true,
    description:
      "Conception et réalisation d'un outil de sauvegarde automatisée multi-serveurs (PHP/Laravel, SQLite3, Bash, SSH/Rsync) piloté par un tableau de bord web avec gestion des logs.",
    tags: {
      categories: ["Développement", "Cloud & Systèmes", "BUT3"],
      notions: ["PHP / Laravel", "SQLite3", "Bash", "SSH / Rsync", "UML", "Tests PHPUnit"],
      logiciels: ["Docker", "Git", "VS Code"],
    },
    images: ["/proj-sae502.webp"],
    visualBadge: "PHP · SQLITE3 · BASH / RSYNC",
    link: "https://github.com/xKayato/SAE502_GuibertCorp_SaveManager",
    deliverables: {
      label: "Rapport d'élaboration (PDF · 15 p.)",
      url: "/reports/SAE502_Rapport_SaveManager.pdf",
    },
    highlights: [
      "Cycle complet en V : spécifications, UML, maquettes, Gantt, tests unitaires PHPUnit",
      "Déclenchement de sauvegardes à distance par scripts Bash / SSH / Rsync",
      "Interface web Laravel/SQLite de supervision (dashboard, ajout de serveurs, logs)",
    ],
    detailedDescription:
      "Projet mené en équipe en BUT3 visant à concevoir une solution complète de sauvegarde de parcs Linux (Debian/Ubuntu). Le projet couvre toute l'ingénierie logicielle et réseau : cahier des charges, diagrammes de cas d'usage et de séquence, planning Gantt, POC Docker inter-distributions, scripts Bash/Rsync via SSH et interface web d'administration MVC (Laravel / SQLite3).",
  },
  {
    title: "Déploiement GitOps avec ArgoCD",
    year: "2026",
    context: "BUT3 R&T · R6.05 Gestion de parc",
    cvScore: 78,
    includeInCv: true,
    description:
      "Mise en œuvre d'une chaîne de déploiement continu déclaratif (GitOps) avec ArgoCD pour synchroniser et superviser des applications conteneurisées.",
    tags: {
      categories: ["Cloud & Systèmes", "BUT3"],
      notions: ["GitOps", "Déploiement continu", "Conteneurisation", "Gestion de parc"],
      logiciels: ["ArgoCD", "Git", "Kubernetes"],
    },
    images: ["/proj-argocd.webp"],
    visualBadge: "GITOPS · ARGOCD · K8S",
    detailedDescription:
      "Dans le cadre du module R6.05 (Gestion de parc) en 3ème année de BUT R&T, j'ai déployé et configuré ArgoCD afin d'appliquer les principes GitOps : déclaration de l'état cible dans un dépôt Git, détection automatique des dérives de configuration, synchronisation et rollback reproductibles.",
  },
  {
    title: "Réalisation d'un pentest en autonomie (boîte grise)",
    year: "2025",
    context: "BUT2 R&T · SAÉ Cybersécurité",
    cvScore: 80,
    includeInCv: true,
    description:
      "Audit d'intrusion complet en boîte grise : identification et exploitation de failles (CVE Samba, DVWA), pivot réseau et rédaction de l'ensemble des livrables professionnels.",
    tags: {
      categories: ["Cybersécurité"],
      notions: ["Pentest boîte grise", "Analyse de vulnérabilités", "Pivot", "Rapport d'audit"],
      logiciels: ["Nmap", "Metasploit", "Burp Suite"],
    },
    images: ["/proj-pentest-sae.webp", "/pentestSAE.webp"],
    deliverables: {
      label: "Rapport de pentest boîte grise (PDF)",
      url: "/reports/SAE34_Rapport_Pentest.pdf",
    },
    detailedDescription:
      "Dans le cadre de ma deuxième année de BUT Réseaux et Télécommunications, j'ai réalisé un projet complet de pentest en boîte grise : cartographie, recherche et exploitation de vulnérabilités, élévation de privilèges et pivot réseau pour atteindre les machines cibles.\n\nJ'ai également rédigé l'ensemble des livrables attendus dans une prestation réelle : rapport de pentest exécutif et technique, annexe de reproductibilité, Conditions Générales de Service (CGS), devis et lettre d'engagement.",
  },
  {
    title: "Réseau d'entreprise sécurisé",
    year: "2025",
    context: "BUT2 R&T · SAÉ Réseaux",
    cvScore: 76,
    includeInCv: true,
    description:
      "Architecture et configuration d'un réseau d'entreprise complet à partir d'une topologie vierge : VLANs, pare-feu, OSPF, HSRP et interconnexion VPN IPSec.",
    tags: {
      categories: ["Réseaux", "Cybersécurité"],
      notions: ["VLAN", "Firewall", "VPN IPSec", "OSPF", "HSRP", "Haute disponibilité"],
      logiciels: ["Cisco IOS"],
    },
    images: ["/proj-reseausecu.webp", "/reseausecu_projet.jpg"],
    detailedDescription:
      "En groupe de 4, nous avons conçu et configuré un réseau d'entreprise complet interconnecté à d'autres départements via un tunnel VPN IPSec sécurisé : segmentation en VLANs, filtrage avancé par pare-feu, couche distribution/cœur redondante, routage dynamique OSPF et haute disponibilité de passerelle via HSRP.",
  },
  {
    title: "Application Android « JugementDay »",
    cvTitle: "Développement d'une application Android communicante",
    year: "2024 – 2025",
    context: "BUT2 R&T · Développement Mobile",
    cvScore: 93,
    includeInCv: true,
    cvBullets: [
      "Développement **Java** de A à Z (**Android Studio**).",
      "Création d'une **API Web (PHP)** et base de données (**SQLite**).",
    ],
    description:
      "Application Android native (Java/XML) connectée à une API Web PHP et une base SQLite pour évaluer des œuvres, gérer des comptes et effectuer des recherches.",
    tags: {
      categories: ["Développement"],
      notions: ["Java", "XML", "API REST", "Base de données", "Multithreading"],
      logiciels: ["Android Studio", "SQLite"],
    },
    images: ["/proj-android.webp", "/developpement-applications-Android.webp"],
    link: "https://github.com/xKayato/SAE32_Android",
    deliverables: {
      label: "Documentation fonctionnelle (PDF)",
      url: "/reports/SAE32_JugementDay_Fonctionnement.pdf",
    },
    detailedDescription:
      "Conception et développement d'une application Android communicante en Java/XML (> 2 000 lignes de code) reliée à notre propre API Web et base de données. L'application gère la création de comptes, la notation d'œuvres sur 5, le calcul de moyennes, la consultation des avis et la recherche d'utilisateurs ou d'œuvres, avec gestion asynchrone des appels réseau par threads.",
  },
  {
    title: "Travaux pratiques de Pentest",
    year: "2024 – 2025",
    context: "BUT2 R&T · Cybersécurité",
    cvScore: 68,
    includeInCv: false,
    description:
      "Série de TP offensifs : reconnaissance, injections SQL, exploitation d'applications web, pivot SSH et analyse comportementale de malware.",
    tags: {
      categories: ["Cybersécurité"],
      notions: ["Injection SQL", "Pivot SSH", "Analyse de malware", "Audit web"],
      logiciels: ["Nmap", "SQLMap", "Burp Suite", "Metasploit", "Nessus"],
    },
    images: ["/proj-pentest-tp.webp", "/pentestTP.webp"],
    detailedDescription:
      "Mise en pratique régulière des méthodologies de test d'intrusion sur infrastructures dédiées : énumération Nmap/Nessus, exploitation web (Burp Suite, SQLMap, injections), post-exploitation et pivot SSH vers des sous-réseaux internes, ainsi que l'analyse statique et comportementale de logiciels malveillants.",
  },
  {
    title: "Routage Opérateur : BGP, MPLS & OSPF/HSRP",
    year: "2024 – 2025",
    context: "BUT2 R&T · Réseaux Avancés",
    cvScore: 72,
    includeInCv: true,
    description:
      "Configuration d'infrastructures opérateurs et campus : peering inter-AS BGP, VPN MPLS avec QoS et routage dynamique haute disponibilité (OSPF, RIP, HSRP).",
    tags: {
      categories: ["Réseaux"],
      notions: ["BGP", "MPLS", "VPN", "QoS", "OSPF", "HSRP", "Routage inter-domaine"],
      logiciels: ["Cisco IOS", "GNS3"],
    },
    images: ["/proj-routing.webp", "/bgp.webp", "/MPLS.webp", "/routagedynamique.webp"],
    detailedDescription:
      "Travaux pratiques avancés en ingénierie réseau : mise en place de peerings BGP entre systèmes autonomes avec politiques de routage, déploiement de cœurs MPLS / VPN pour isoler et prioriser les flux clients (QoS), et convergence dynamique résiliente avec OSPF et HSRP.",
  },
  {
    title: "Projet CheckList — En collaboration avec Thales",
    year: "2024",
    context: "BUT1 R&T · Projet Partenaire",
    cvScore: 75,
    includeInCv: true,
    description:
      "Application web dynamique PHP/SQL de gestion des bonnes pratiques de validation avionique, hébergée et administrée sur Raspberry Pi.",
    tags: {
      categories: ["Développement", "Cloud & Systèmes"],
      notions: ["PHP", "SQL", "Gestion de projet", "RACI / Gantt", "Hébergement Linux"],
      logiciels: ["Raspberry Pi"],
    },
    images: ["/proj-checklist.webp", "/checklist.webp"],
    detailedDescription:
      "Réalisé en équipe de 4 en collaboration avec Thales, ce projet consistait à concevoir de A à Z un site web dynamique en PHP/SQL dédié aux bonnes pratiques de validation avionique. Outre le développement et la gestion de projet (cahier des charges, matrice RACI, Gantt, analyse des risques), nous avons configuré et administré nous-mêmes le serveur d'hébergement sur Raspberry Pi.",
  },
  {
    title: "Projet FluxMedia — Lecteur audio GStreamer",
    year: "2024",
    context: "BUT2 R&T · Télécoms & Multimédia",
    cvScore: 60,
    includeInCv: false,
    description:
      "Interface graphique en Python pilotant GStreamer sous Linux pour la lecture audio multi-formats (FLAC, MPEG) et l'extraction de métadonnées.",
    tags: {
      categories: ["Développement"],
      notions: ["Python", "Traitement audio", "Métadonnées", "GUI Linux"],
      logiciels: ["GStreamer"],
    },
    images: ["/proj-fluxmedia.webp", "/gstreamer.webp"],
    detailedDescription:
      "Développement en autonomie d'une application graphique en Python exploitant les pipelines GStreamer sous Linux : lecture de flux audio FLAC/MPEG, extraction et affichage des métadonnées et pochettes d'albums, gestion optimisée de la lecture.",
  },
  {
    title: "Interview d'un Pentester chez Amadeus",
    year: "2024",
    context: "BUT1 R&T · PPP & Cybersécurité",
    cvScore: 45,
    includeInCv: false,
    description:
      "Échange approfondi avec un pentester d'Amadeus Sophia Antipolis sur ses méthodologies, ses outils et les réalités du métier.",
    tags: {
      categories: ["Cybersécurité"],
      notions: ["Métier Pentester", "Méthodologie d'audit", "Synthèse & Oral"],
      logiciels: [],
    },
    images: ["/proj-interview.webp", "/interviewamadeus.webp"],
    detailedDescription:
      "Entretien professionnel mené avec un pentester d'Amadeus Sophia Antipolis afin de confronter la théorie aux exigences opérationnelles de la sécurité applicative et infrastructure en grand groupe, suivi d'une restitution structurée devant la promotion.",
  },
  {
    title: "Site web e-sport responsive",
    year: "2023",
    context: "BUT1 R&T · Web",
    cvScore: 50,
    includeInCv: false,
    description:
      "Premier projet web en HTML et CSS responsive dédié à la scène e-sport, aux jeux compétitifs et aux équipes suivies.",
    tags: {
      categories: ["Développement"],
      notions: ["HTML", "CSS", "Responsive Design"],
      logiciels: [],
    },
    images: ["/proj-esport.webp", "/esport.webp"],
    link: "https://github.com/xKayato/Site-Esport",
    detailedDescription:
      "Conception en binôme d'un site web responsive en HTML et CSS présentant la scène e-sport, nos jeux et nos équipes favorites. Premier projet de développement front-end réalisé en début de BUT1.",
  },
];

/**
 * Retourne automatiquement les N projets les mieux notés (cvScore décroissant)
 * pour alimenter dynamiquement le CV sans intervention manuelle.
 */
export function getTopCvProjects(limit = 3, source: Project[] = projects): Project[] {
  return [...source]
    .filter((p) => p.includeInCv !== false)
    .sort((a, b) => b.cvScore - a.cvScore)
    .slice(0, limit);
}

export const experience = [
  {
    date: "2025 – Aujourd'hui",
    title: "Stage & Alternance — Développeur Informatique Industriel",
    cvTitle: "Stage & Alternance chez Régie Eau d'Azur",
    company: "Régie Eau d'Azur (Métropole Nice Côte d'Azur)",
    badge: "En cours · BUT3 → M1 MIAGE",
    cvBullets: [
      "Développement informatique industriel & réseau **LoRaWAN**.",
      "Administration système (**Linux**) et scripts **Bash**.",
      "Travail en équipe (poursuivi en **BUT3** puis **Master 1 MIAGE**).",
    ],
    description:
      "Débutée en 3ème année de BUT R&T (à la suite de mon stage de 2ème année) et poursuivie aujourd'hui dans le cadre de mon Master 1 MIAGE. Je conçois et maintiens des outils de développement informatique industriel, administre des environnements Linux, développe des scripts Bash et participe à l'exploitation d'infrastructures connectées (LoRaWAN) au service de la gestion de l'eau sur la métropole niçoise.",
    imageUrl: "/alternance-eau-dazur.webp",
  },
  {
    date: "Avril – Juin 2025",
    title: "Stagiaire Réseaux & IoT (LoRaWAN)",
    company: "Régie Eau d'Azur",
    badge: "Stage BUT2",
    cvBullets: [
      "Étude et déploiement d'équipements **LoRaWAN** pour la remontée de données capteurs.",
    ],
    description:
      "Stage de deuxième année de BUT R&T centré sur l'étude et le déploiement d'équipements LoRaWAN permettant la remontée de données issues de capteurs terrain. Cette mission réussie a directement débouché sur mon contrat d'alternance.",
    imageUrl: "/regieeaudazur.webp",
  },
];

export const education = [
  {
    date: "2026 – 2028",
    title: "Master 1 MIAGE (en alternance)",
    cvTitle: "Master 1 MIAGE — Sophia Antipolis",
    institution: "Université Côte d'Azur — Campus Sophia Antipolis",
    badge: "En cours",
    cvBullets: [
      "Développement (**Angular**, **Java**, **Spring Boot**, **SGBD**) & **Management SI**.",
      "En **alternance** chez **Régie Eau d'Azur**.",
    ],
    description:
      "Actuellement en Master 1 Méthodes Informatiques Appliquées à la Gestion des Entreprises à Sophia Antipolis, tout en poursuivant mon alternance chez Régie Eau d'Azur.\n\nMatières suivies en M1 : Programmation Web (Angular / Node.js / MongoDB), SGBD (conception d'un moteur transactionnel Java), OIL (microservices Spring Boot), Programmation Avancée (Java : réflexion, annotations, persistance), Ingénierie des exigences (IREB), Management des SI & IA, Planification de projet, Outils Mathématiques (Big Data / ML), Analyse Financière et Communication for Business.",
    imageUrl: "/miage-sophia.webp",
  },
  {
    date: "2023 – 2026",
    title: "BUT Réseaux & Télécommunications — Cybersécurité",
    cvTitle: "IUT Nice Sophia (06560)",
    institution: "IUT Nice Sophia (06560)",
    badge: "Diplômé · Major BUT2 S3/S4",
    cvBullets: [
      "**BUT Réseaux & Télécommunications** (parcours **Cybersécurité**).",
      "**Major de Promo** BUT2 S3 & S4 · Obtention **DUT** (2025) et **BUT3** (2026).",
    ],
    description:
      "Formation complète en 3 ans sanctionnée par le DUT (2025, Major de promotion BUT2 TRAD semestres 3 & 4) puis le diplôme du BUT3 spécialisation Cybersécurité (2026).\n\n• BUT 1 : Fondamentaux réseaux (routeurs, switches, VLANs), Linux, virtualisation, Python/PHP/SQL, projet partenaire avec Thales.\n• BUT 2 : Sécurité réseau, pare-feu, routage opérateur (BGP, MPLS, OSPF, HSRP), développement Android Java, pentest en boîte grise, obtention des CCNA 1 & 2.\n• BUT 3 : Spécialisation Cybersécurité (audit, supervision, réponse à incident forensique LockBit 3.0, EBIOS RM, PCA/PRA), Cloud & IaC (Packer, Terraform, Ansible, ArgoCD), obtention du CCNA 3, Stormshield CSNA et TOEIC 830, en alternance chez Régie Eau d'Azur.",
    imageUrl: "/iut.webp",
  },
  {
    date: "2020 – 2023",
    title: "Baccalauréat Général",
    cvTitle: "Lycée Auguste Renoir (06800)",
    institution: "Lycée Auguste Renoir (06800)",
    badge: "Mention AB · 20/20 NSI",
    cvBullets: [
      "**Baccalauréat général** — spécialités **NSI (20/20)** et **Mathématiques**.",
    ],
    description:
      "Filière générale avec les spécialités Mathématiques, Numérique et Sciences Informatiques (NSI — 20/20 au baccalauréat) et Anglais Monde Contemporain. Mention Assez Bien.",
    imageUrl: "/renoir.webp",
  },
];

export const passions = [
  {
    title: "Matériel Informatique Gaming",
    shortCv: "Montage de PC de toutes pièces, veille architectures matérielles (Intel, AMD, NVIDIA).",
    description:
      "Passionné par le matériel informatique depuis plusieurs années, j'ai monté mes propres PC de toutes pièces et je suis de près l'actualité et les sorties des grandes marques hardware (Intel, AMD, NVIDIA) ainsi que l'optimisation système — ce qui m'a conduit à créer PulseDeck.",
    icon: Cpu,
    imageUrl: "/unsplash_FO7JIlwjOtU_informatique.webp",
  },
  {
    title: "Jeux Vidéo & E-Sport",
    shortCv: "Suivi quotidien de la scène e-sport et des compétitions sur plusieurs jeux compétitifs.",
    description:
      "Passionné de jeux vidéo et de sport électronique depuis toujours, je suis quotidiennement les compétitions et mes équipes favorites sur plusieurs scènes compétitives. C'est d'ailleurs ce sujet qui m'a inspiré mon premier site web en BUT1 et mon microservice e-sport en M1 MIAGE.",
    icon: Gamepad2,
    imageUrl: "/videogames.webp",
  },
];
