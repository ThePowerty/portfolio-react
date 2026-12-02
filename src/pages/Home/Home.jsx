import React, { useEffect, useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { getPageLanguage } from "../../i18n";
import { enableSectionMotion } from "./sectionMotion";
import {
  About,
  Hero,
  Projects,
  Skills,
  NavBar,
  Contact,
  Footer,
} from "../../Components";

export const Home = () => {
  const { t, i18n } = useTranslation();
  const mainRef = useRef(null);
  const transitionRef = useRef(null);

  useLayoutEffect(() => {
    const targetId = window.location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      if (targetId && !targetId.startsWith("/")) {
        document.getElementById(targetId)?.scrollIntoView({ block: "start" });
      }
    });
    const disableMotion = enableSectionMotion(mainRef.current, transitionRef.current);
    return () => {
      cancelAnimationFrame(frame);
      disableMotion();
    };
  }, []);

  useEffect(() => {
    const syncLanguage = () => {
      const language = getPageLanguage();
      if (language !== i18n.resolvedLanguage) void i18n.changeLanguage(language);
    };

    syncLanguage();
    window.addEventListener("popstate", syncLanguage);
    return () => window.removeEventListener("popstate", syncLanguage);
  }, [i18n]);

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage;
    document.title = t("page.title");
    document.querySelector('meta[name="description"]').content = t("page.description");
  }, [i18n.resolvedLanguage, t]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t("nav.skip")}
      </a>
      <NavBar />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
        <div className="section-transition" ref={transitionRef} aria-hidden="true" />
      </main>
      <Footer />
    </>
  );
};
