"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp, ChevronRight, Menu, X } from "lucide-react";
import { categories, formatPrice, menuDishes, type MenuCategory, type MenuDish, type MenuPreference } from "../menu-data";
import { MenuFilters } from "./menu-filters";
import { DishDetails } from "./dish-details";
import { ChilliIcon, SpiceIndicator } from "./spice-indicator";
import styles from "../menu.module.css";

const navigation = [
  { href: "/", label: "Our story" },
  { href: "/menu", label: "The menu" },
  { href: "/contact", label: "Contact" },
];

export function MenuExplorer() {
  const menuRoot = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<MenuCategory>("all");
  const [preference, setPreference] = useState<MenuPreference>("all");
  const [selectedDish, setSelectedDish] = useState<MenuDish | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const root = menuRoot.current;
    if (!root) return;

    const orbitStyle = root.style;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateOrbit() {
      if (reducedMotion.matches) return;

      // One revolution per 500 pixels of scrolling, with no idle motion.
      const angle = (window.scrollY / 500) * 2 * Math.PI;
      orbitStyle.setProperty("--orbit-x", String(Math.sin(angle)));
      orbitStyle.setProperty("--orbit-y", String(-Math.cos(angle)));
    }

    updateOrbit();
    window.addEventListener("scroll", updateOrbit, { passive: true });
    reducedMotion.addEventListener("change", updateOrbit);

    return () => {
      window.removeEventListener("scroll", updateOrbit);
      reducedMotion.removeEventListener("change", updateOrbit);
    };
  }, []);

  const dishes = menuDishes.filter(
    (dish) =>
      (category === "all" || dish.category === category) &&
      (preference === "all" || dish.preference === preference),
  );
  const sections = categories
    .map((item) => ({ ...item, dishes: dishes.filter((dish) => dish.category === item.id) }))
    .filter((item) => item.dishes.length > 0);

  function resetFilters() {
    setCategory("all");
    setPreference("all");
  }

  return (
    <div ref={menuRoot} className={styles.menuPage} id="menu-top">
      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.headerInner}`}>
          <Link className={styles.brand} href="/" aria-label="Joukh home">
            <Image src="/assests/joukh%20white%20logo.png" alt="" width={38} height={38} />
            <span>JOUKH<small>INDIAN RESTAURANT</small></span>
          </Link>
          <nav
            id="menu-navigation"
            className={mobileNavOpen ? `${styles.navigation} ${styles.navigationOpen}` : styles.navigation}
            aria-label="Main navigation"
          >
            {navigation.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={href === "/menu" ? "page" : undefined}
                onClick={() => setMobileNavOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
          <button
            className={styles.mobileToggle}
            type="button"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            aria-controls="menu-navigation"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
          >
            {mobileNavOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="menu-title">
          <div className={`${styles.shell} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>INDIAN RESTAURANT · RIYADH</p>
              <h1 id="menu-title">A taste of <span>Joukh</span></h1>
              <p>From the first small plate to the last spoonful of biryani.</p>
              <a className={styles.browseLink} href="#menu-dishes">
                Browse dishes <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <div className={styles.heroArt}>
              <Image
                src="/assests/Glazed%20Shrimp%20Biryani%20Bowl.png"
                alt="Glazed shrimp biryani with fragrant rice"
                fill
                sizes="(max-width: 600px) 65vw, (max-width: 850px) 36vw, 400px"
                preload
              />
            </div>
          </div>
        </section>

        <div className={`${styles.shell} ${styles.menuContent}`} id="menu-dishes">
          <MenuFilters
            category={category}
            preference={preference}
            onCategory={setCategory}
            onPreference={setPreference}
          />
          <div className={styles.menuNote}>
            <p>Prices, calories per dish and spice ratings are sample values.</p>
            <p><ChilliIcon /> More chillies, more heat</p>
          </div>
          <p className={styles.visuallyHidden} role="status">
            {dishes.length} {dishes.length === 1 ? "dish" : "dishes"} shown
          </p>

          {sections.map((section) => (
            <section key={section.id} className={styles.menuSection} aria-labelledby={`section-${section.id}`}>
              <h2 id={`section-${section.id}`}>{section.label}</h2>
              <ul className={styles.dishList}>
                {section.dishes.map((dish) => (
                  <li
                    key={dish.id}
                    className={styles.dishCard}
                    data-dish-id={dish.id}
                    data-spice-level={dish.spiceLevel}
                  >
                    <div className={styles.dishPhoto}>
                      <Image src={dish.image} alt="" fill sizes="(max-width: 600px) 90px, 132px" />
                    </div>
                    <div className={styles.dishCopy}>
                      <div className={styles.dishTitleLine}>
                        <h3>
                          <button type="button" aria-haspopup="dialog" onClick={() => setSelectedDish(dish)}>
                            {dish.name}
                          </button>
                        </h3>
                        <span className={styles.leader} aria-hidden="true" />
                        <span className={styles.price}>{formatPrice.format(dish.price)}</span>
                      </div>
                      <p className={styles.description}>{dish.description}</p>
                      <div className={styles.dishMeta}>
                        <span>{dish.calories} kcal</span>
                        {dish.preference === "vegetarian" && <span className={styles.vegetarian}>Vegetarian</span>}
                        <SpiceIndicator level={dish.spiceLevel} animate />
                      </div>
                    </div>
                    <ChevronRight className={styles.dishArrow} size={16} aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {dishes.length === 0 && (
            <div className={styles.emptyState}>
              <h2>No dishes match these filters.</h2>
              <button type="button" onClick={resetFilters}>Show all dishes</button>
            </div>
          )}
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.shell} ${styles.footerInner}`}>
          <p>Joukh Indian Restaurant · Riyadh</p>
          <div>
            <Link href="/contact">Contact us</Link>
            <a href="#menu-top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
      <DishDetails dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
}
