"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, Pause, Play } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/#products" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
];
export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const saved = localStorage.getItem("motion") === "reduced";
      const value = saved || preference.matches;
      setPaused(value);
      document.documentElement.dataset.motion = value ? "reduced" : "full";
    };
    apply();
    preference.addEventListener("change", apply);
    return () => preference.removeEventListener("change", apply);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  function toggleMotion() {
    const value = !paused;
    setPaused(value);
    localStorage.setItem("motion", value ? "reduced" : "full");
    document.documentElement.dataset.motion = value ? "reduced" : "full";
    window.dispatchEvent(new Event("motionchange"));
  }
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            t<span>3</span>
            <i />
          </span>
          <span className="brand-name">
            THISARA<span>RUPASINGHE</span>
          </span>
          <span className="sr-only">Home</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className={open ? "main-nav is-open" : "main-nav"}
          id="main-navigation"
        >
          {links.map((link) => {
            const selected = link.href.includes("#")
              ? pathname === "/" && active === link.href.split("#")[1]
              : pathname === link.href &&
                (!active || active === "home" || pathname !== "/");
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={selected ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mobile-contact"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button motion-button"
            onClick={toggleMotion}
            aria-label={paused ? "Enable animations" : "Reduce animations"}
            aria-pressed={paused}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <Link href="/contact" className="contact-nav">
            Let’s talk <ArrowUpRight size={15} />
          </Link>
          <button
            id="menu-toggle"
            className="icon-button menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
