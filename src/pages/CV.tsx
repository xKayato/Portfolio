import { useEffect, useMemo, useRef, useState } from "react";
import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { useLanguage } from "@/context/LanguageContext";
import {
  generateCvMarkdown,
  generateCvStandaloneHtml,
  getCvPdfUrl,
  downloadTextFile,
} from "@/utils/cvGenerator";
import { TechButton } from "@/components/TechButton";
import { useIsWindowsMode } from "@/hooks/use-windows-mode";
import { cn } from "@/lib/utils";
import {
  Download,
  FileCode2,
  FileText,
  Printer,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";

// Dimensions exactes d'une feuille A4 à 96 DPI (210mm × 297mm)
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

const CV = () => {
  const isWindowsMode = useIsWindowsMode();
  const { lang } = useLanguage();
  const [copiedMd, setCopiedMd] = useState(false);
  const frameWrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const data = getLocalizedContent(lang);
  const t = uiStrings[lang].cv;
  const staticPdfUrl = getCvPdfUrl(lang);

  // Source HTML 100 % identique à celle utilisée pour générer CV_DELOUP.pdf & CV_DELOUP_EN.pdf
  const previewHtml = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return generateCvStandaloneHtml(origin, lang, true);
  }, [lang]);

  useEffect(() => {
    const el = frameWrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const available = el.clientWidth;
      if (available > 0) {
        setScale(Math.min(1, available / A4_WIDTH_PX));
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handlePrintPdf = () => {
    const html = generateCvStandaloneHtml(window.location.origin, lang, false);
    const printWindow = window.open("", "_blank", "width=960,height=1100");
    if (!printWindow) {
      window.open(staticPdfUrl, "_blank", "noreferrer");
      return;
    }
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 350);
  };

  const handleDownloadMarkdown = () => {
    downloadTextFile(
      generateCvMarkdown(lang),
      lang === "en" ? "CV_Thomas_Deloup_EN.md" : "CV_Thomas_Deloup.md",
      "text/markdown;charset=utf-8"
    );
  };

  const handleDownloadHtml = () => {
    downloadTextFile(
      generateCvStandaloneHtml(window.location.origin, lang, false),
      lang === "en" ? "CV_Thomas_Deloup_EN.html" : "CV_Thomas_Deloup.html",
      "text/html;charset=utf-8"
    );
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(generateCvMarkdown(lang));
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 2000);
    } catch {
      handleDownloadMarkdown();
    }
  };

  const scaledWidth = Math.round(A4_WIDTH_PX * scale);
  const scaledHeight = Math.round(A4_HEIGHT_PX * scale);

  return (
    <div className={cn(isWindowsMode ? "p-5 md:p-6" : "container py-10 md:py-14")}>
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Barre d'actions */}
        <div className="rounded-md border border-border bg-surface p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:hidden">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
              {t.eyebrow}
            </p>
            <h1 className="font-mono text-xl md:text-2xl font-bold text-foreground">
              {t.title} — {data.personalInfo.name} ({lang.toUpperCase()})
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={staticPdfUrl}
              download={lang === "en" ? "CV_Thomas_Deloup_EN.pdf" : "CV_Thomas_Deloup.pdf"}
            >
              <TechButton size="sm">
                <Download className="mr-1.5 h-3.5 w-3.5" strokeWidth={2} />
                {t.btnPdf}
              </TechButton>
            </a>

            <a href={staticPdfUrl} target="_blank" rel="noreferrer">
              <TechButton variant="outline" size="sm">
                <ExternalLink className="mr-1.5 h-3.5 w-3.5 text-primary" strokeWidth={2} />
                PDF
              </TechButton>
            </a>

            <TechButton variant="outline" size="sm" onClick={handlePrintPdf}>
              <Printer className="mr-1.5 h-3.5 w-3.5 text-primary" strokeWidth={2} />
              {t.btnPrint}
            </TechButton>

            <TechButton variant="outline" size="sm" onClick={handleDownloadHtml}>
              <FileCode2 className="mr-1.5 h-3.5 w-3.5 text-primary" strokeWidth={2} />
              {t.btnHtml}
            </TechButton>

            <TechButton variant="outline" size="sm" onClick={handleDownloadMarkdown}>
              <FileText className="mr-1.5 h-3.5 w-3.5 text-primary" strokeWidth={2} />
              {t.btnMd}
            </TechButton>

            <TechButton variant="ghost" size="sm" onClick={handleCopyMarkdown}>
              {copiedMd ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5 text-success" strokeWidth={2} />
                  {t.copied}
                </>
              ) : (
                <>
                  <Copy className="mr-1.5 h-3.5 w-3.5" strokeWidth={2} />
                  {t.btnCopy}
                </>
              )}
            </TechButton>
          </div>
        </div>

        {/* Aperçu A4 strictement identique au PDF généré (source unique) */}
        <div ref={frameWrapperRef} className="w-full flex justify-center">
          <div
            className="rounded-md border border-border bg-white overflow-hidden"
            style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}
          >
            <iframe
              title={`CV ${data.personalInfo.name} (${lang.toUpperCase()})`}
              srcDoc={previewHtml}
              className="border-0 block bg-white"
              style={{
                width: `${A4_WIDTH_PX}px`,
                height: `${A4_HEIGHT_PX}px`,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CV;
