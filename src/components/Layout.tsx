import React from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import StarField from "./windows/StarField";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col relative bg-background text-foreground">
      <StarField />
      <Header />
      <main className="flex-grow relative z-10">{children}</main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};
