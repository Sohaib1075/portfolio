"use client";

import { useState } from "react";

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Credentials", "#credentials"],
] as const;

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="topbar">
      <nav className="nav shell" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          aria-label="Muhammad Sohaib, home"
          onClick={() => setIsOpen(false)}
        >
          <span className="brand-mark">MS</span>
          <span>Muhammad Sohaib</span>
        </a>
        <button
          className={`menu-toggle${isOpen ? " is-open" : ""}`}
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-links"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <div
          className={`nav-links${isOpen ? " open" : ""}`}
          id="primary-links"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setIsOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-contact"
            href="#contact"
            onClick={() => setIsOpen(false)}
          >
            Let&apos;s connect <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
