import { useEffect } from "react";
import { useLocation } from "react-router";
import { navLinks } from "../constants/navLinks";

const getNavbarOffset = () => {
  const navbar = document.querySelector("header.sticky");
  return navbar ? navbar.offsetHeight + 20 : 96;
};

const scrollToSection = (sectionId) => {
  if (sectionId === "Hero") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }

  const element = document.getElementById(sectionId);
  if (!element) return false;

  const top = element.getBoundingClientRect().top + window.scrollY - getNavbarOffset();
  window.scrollTo({ top, behavior: "smooth" });
  return true;
};

const ScrollToSection = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const link = navLinks.find((item) => item.to === pathname);
    const sectionId = link?.sectionId;

    if (sectionId) {
      const tryScroll = () => scrollToSection(sectionId);

      if (!tryScroll()) {
        const timer = setTimeout(tryScroll, 100);
        return () => clearTimeout(timer);
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
};

export default ScrollToSection;
