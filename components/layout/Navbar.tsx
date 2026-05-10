"use client";

import { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About",      href: "#about"      },
  { label: "Skills",     href: "#skills"     },
  { label: "Projects",   href: "#projects"   },
  { label: "Experience", href: "#experience" },
  { label: "Blog",       href: "#blog"       },
  { label: "Contact",    href: "#contact"    },
];

export function Navbar() {
  const [isScrolled,    setIsScrolled]    = useState(false);
  const [isMobileOpen,  setIsMobileOpen]  = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.5 }
    );
    navLinks.forEach(({ href }) => {
      const el = document.getElementById(href.replace("#", ""));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const target = document.getElementById(href.replace("#", ""));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <nav
        style={{
          position:       "fixed",
          top:            0,
          left:           0,
          right:          0,
          zIndex:         100,
          padding:        "0 2rem",
          height:         "64px",
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          transition:     "all 0.3s ease",
          background:     isScrolled ? "rgba(10,10,10,0.85)" : "transparent",
          backdropFilter: isScrolled ? "blur(12px)" : "none",
          borderBottom:   isScrolled
            ? "1px solid var(--border)"
            : "1px solid transparent",
        }}
      >
        {/* Logo */}
        <a
          href="/"
          style={{
            fontSize:             "1.2rem",
            fontWeight:           700,
            textDecoration:       "none",
            background:           "linear-gradient(135deg, #6366f1, #a855f7, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor:  "transparent",
            backgroundClip:       "text",
            letterSpacing:        "-0.02em",
          }}
        >
          Samiul Sakib
        </a>

        {/* Desktop links */}
        <ul
          className="desktop-nav"
          style={{
            display:   "flex",
            gap:       "2rem",
            listStyle: "none",
            margin:    0,
            padding:   0,
          }}
        >
          {navLinks.map(({ label, href }) => {
            const isActive = activeSection === href.replace("#", "");
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  style={{
                    textDecoration: "none",
                    fontSize:       "0.9rem",
                    fontWeight:     isActive ? 600 : 400,
                    color:          isActive
                      ? "var(--primary)"
                      : "var(--muted-foreground)",
                    transition:    "color 0.2s ease",
                    paddingBottom: "4px",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--foreground)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = isActive
                      ? "var(--primary)"
                      : "var(--muted-foreground)")
                  }
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <ThemeToggle />
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
            className="mobile-menu-btn"
            style={{
              background: "none",
              border:     "none",
              cursor:     "pointer",
              color:      "var(--foreground)",
              display:    "none",
              padding:    "4px",
            }}
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <div
          style={{
            position:      "fixed",
            top:           "64px",
            left:          0,
            right:         0,
            zIndex:        99,
            background:    "var(--card)",
            borderBottom:  "1px solid var(--border)",
            padding:       "1.5rem 2rem",
            display:       "flex",
            flexDirection: "column",
            gap:           "1.25rem",
          }}
        >
          {navLinks.map(({ label, href }) => {
            const isActive = activeSection === href.replace("#", "");
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                style={{
                  textDecoration: "none",
                  fontSize:       "1rem",
                  fontWeight:     isActive ? 600 : 400,
                  color:          isActive
                    ? "var(--primary)"
                    : "var(--foreground)",
                }}
              >
                {label}
              </a>
            );
          })}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav     { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}