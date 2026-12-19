import { Outlet, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE_NAME } from "../constants";

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    const heading = document.querySelector("main h1")?.textContent?.trim();
    document.title =
      pathname === "/"
        ? SITE_NAME + " | الدروس والعلوم الشرعية"
        : [heading, SITE_NAME].filter(Boolean).join(" | ");
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-[#FAF8F3]" dir="rtl">
      <Header key={pathname} />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
