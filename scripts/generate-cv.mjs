import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { pathToFileURL } from "url";
import { build } from "esbuild";

const rootDir = process.cwd();
const publicDir = path.join(rootDir, "public");
const tmpBundle = path.join(rootDir, "node_modules", ".cv-gen-bundle.mjs");

await build({
  entryPoints: [path.join(rootDir, "src", "utils", "cvGenerator.ts")],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: tmpBundle,
  alias: {
    "@": path.join(rootDir, "src"),
  },
  plugins: [
    {
      name: "stub-lucide",
      setup(b) {
        b.onResolve({ filter: /^lucide-react$/ }, () => ({
          path: "lucide-react",
          namespace: "lucide-stub",
        }));
        b.onLoad({ filter: /.*/, namespace: "lucide-stub" }, () => ({
          contents:
            "const noop = () => null;" +
            "export { noop as Github, noop as Linkedin, noop as Mail, noop as Code, noop as Network, noop as Shield, noop as Server, noop as Gamepad2, noop as GraduationCap, noop as Cpu, noop as Database, noop as Cloud, noop as Briefcase, noop as Radio, noop as Award, noop as BookOpen, noop as Layers, noop as Terminal, noop as BarChart3, noop as FileCheck2 };",
          loader: "js",
        }));
      },
    },
  ],
});

const mod = await import(pathToFileURL(tmpBundle).href + `?t=${Date.now()}`);
fs.unlinkSync(tmpBundle);

const browserCandidates = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
];
const browserBin = browserCandidates.find((p) => fs.existsSync(p));

const variants = [
  { lang: "fr", base: "CV_DELOUP" },
  { lang: "en", base: "CV_DELOUP_EN" },
];

for (const { lang, base } of variants) {
  const md = mod.generateCvMarkdown(lang);
  fs.writeFileSync(path.join(publicDir, `${base}.md`), md, "utf8");

  const html = mod.generateCvStandaloneHtml("", lang);
  const htmlPath = path.join(publicDir, `${base}.html`);
  fs.writeFileSync(htmlPath, html, "utf8");
  console.log(`Generated public/${base}.md & public/${base}.html`);

  if (browserBin) {
    const pdfPath = path.join(publicDir, `${base}.pdf`);
    execFileSync(
      browserBin,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        `--print-to-pdf=${pdfPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: "ignore" }
    );
    const sizeKb = Math.round(fs.statSync(pdfPath).size / 1024);
    console.log(`Generated public/${base}.pdf (${sizeKb} KB)`);
  }
}

if (!browserBin) {
  console.log("Headless browser not available in this environment — kept existing committed PDFs while updating HTML/MD.");
}
