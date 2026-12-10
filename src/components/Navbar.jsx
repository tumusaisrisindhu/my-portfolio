import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const sections = [
  ["hero", "Home"], ["about", "About Me"], ["skills", "Skills"],
  ["projects", "Projects"], ["contact", "Contact"], ["resume", "Resume"],
];

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const menuButton = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => {
      const atBottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(hash === "#contact" ? "contact" : "resume");
        return;
      }
      const visible = sections.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= 145);
      setActive(visible.at(-1)?.[0] || "hero");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname, hash]);

  const current = pathname.startsWith("/projects") ? "projects" : pathname === "/" ? active : "";
  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="wrap nav-row">
        <Link to="/#hero" className="brand" onClick={() => setOpen(false)}><span>SS</span> Sindhu</Link>
        <nav id="site-navigation" className={open ? "site-nav open" : "site-nav"} aria-label="Main navigation">
          {sections.map(([id, label]) => (
            <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)} aria-current={current === id ? "location" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="nav-controls">
          <button type="button" className="social" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button ref={menuButton} type="button" className="social menu-toggle" aria-controls="site-navigation" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
