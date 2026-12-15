import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
import { LanguageProvider } from "./context/LanguageContext";
import { DisplayModeProvider, useDisplayMode } from "./context/DisplayModeContext";
import { Layout } from "@/components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";

const WindowsDesktopShell = lazy(() => import("./components/windows/WindowsLayout"));

const About = lazy(() => import("./pages/About"));
const Miage = lazy(() => import("./pages/Miage"));
const Skills = lazy(() => import("./pages/Skills"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const CV = lazy(() => import("./pages/CV"));
const TerminalPage = lazy(() => import("./pages/Terminal"));
const Passions = lazy(() => import("./pages/Passions"));
const NotFound = lazy(() => import("./pages/NotFound"));

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center font-mono text-xs text-muted-foreground">
    Chargement...
  </div>
);

const DesktopFallback = () => (
  <div className="h-screen w-screen bg-background flex items-center justify-center font-mono text-xs text-muted-foreground">
    Initialisation du bureau...
  </div>
);

const AppContent = () => {
  const { mode } = useDisplayMode();

  if (mode === "windows") {
    return (
      <Suspense fallback={<DesktopFallback />}>
        <WindowsDesktopShell />
      </Suspense>
    );
  }

  return (
    <Layout>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/miage" element={<Miage />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/cv" element={<CV />} />
          <Route path="/terminal" element={<TerminalPage />} />
          <Route path="/passions" element={<Passions />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
};

const App = () => (
  <ThemeProvider defaultTheme="dark" attribute="class" enableSystem={false}>
    <LanguageProvider>
      <BrowserRouter>
        <DisplayModeProvider>
          <AppContent />
        </DisplayModeProvider>
      </BrowserRouter>
    </LanguageProvider>
  </ThemeProvider>
);

export default App;
