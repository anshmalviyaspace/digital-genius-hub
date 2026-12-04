import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoImg from "@/assets/logo.png";

const navItems = [
  { label: "Work", link: "#projects" },
  { label: "Approach", link: "#services" },
  { label: "My story", link: "#about" },
  { label: "Notes", link: "#newsletter" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="editorial-nav-shell">
      <nav ref={navRef} className={`editorial-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        <a className="editorial-brand" href="#hero" aria-label="Ansh Malviya home" onClick={closeMenu}>
          <img src={logoImg} alt="" />
          <span>ANSH MALVIYA</span>
        </a>

        <button
          className="editorial-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="editorial-nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div className="editorial-nav-links" id="editorial-nav-links">
          {navItems.map((item, index) => (
            <a key={item.label} href={item.link} onClick={closeMenu}>
              <small>0{index + 1}</small>{item.label}
            </a>
          ))}
        </div>

        <a className="editorial-nav-contact" href="#contact" onClick={closeMenu}>
          Let&apos;s talk <ArrowUpRight aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
