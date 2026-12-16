"use client";

import { useState } from "react";
import { Menu, X, UtensilsCrossed } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

function Brand() {
  return (
    <a href="/newsite/" className="brand" aria-label="Joukh home">
      <img
        className="brand-emblem"
        src="/newsite/assests/joukh%20white%20logo.webp"
        alt=""
        width={48}
        height={48}
      />
      <span className="brand-wordmark">
        JOUKH<small>INDIAN RESTAURANT</small>
      </span>
    </a>
  );
}

export function SiteHeader() {
  const [mobile, setMobile] = useState(false);
  return (
      <header className="header">
        <Brand />
        <nav
          aria-label="Main navigation"
          id="site-navigation"
          className={mobile ? "nav nav-open" : "nav"}
        >
          {[
            // ["Home", "home"],
            ["Our story", "story"],
            ["The menu", "menu"],
            // ["The experience", "experience"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
            <a
              key={id}
              href={
                id === "menu"
                  ? "/newsite/menu/"
                  : id === "contact"
                    ? "/newsite/contact/"
                    : `/newsite/#${id}`
              }
              onClick={() => setMobile(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="mobile-header-actions">
          <ThemeToggle />
          <button
            className="mobile-toggle"
            type="button"
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            aria-controls="site-navigation"
            onClick={() => setMobile((open) => !open)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </header>
  );
}

export function SiteFooter() {
  return (
      <footer className="footer section-wrap">
        <div className="footer-top">
          <div>
            <Brand />
            <p>Indian roots. Open hearts.</p>
          </div>
          <div className="footer-links">
            <span>COME ON IN</span>
            {/* <a href="#home">Home</a> */}
            <a href="/newsite/#story">Our story</a>
            <a href="/newsite/menu/">Our menu</a>
            <a href="/newsite/contact/">Contact</a>
          </div>
          <div className="footer-links">
            <span>STAY A LITTLE</span>
            <a href="/newsite/#experience">The experience</a>
            <a href="/newsite/#objectives">Our objectives</a>
          </div>
          <div className="footer-note">
            <UtensilsCrossed size={25} />
            <p>
              A taste beyond
              <br />
              the ordinary.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 JOUKH. ALL RIGHTS RESERVED.</span>
          <span>MADE WITH WARMTH & A LITTLE SPICE.</span>
          <a href="#site-top">BACK TO TOP ↗</a>
        </div>
      </footer>
  );
}
