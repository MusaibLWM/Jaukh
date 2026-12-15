import { useRef } from "react";
import { ChevronDown, ChevronRight, CookingPot, Flame, List, Salad, Soup, Utensils, X } from "lucide-react";
import { categories, menuDishes, type MenuCategory, type MenuDish } from "../menu-data";
import styles from "../menu.module.css";

const categoryIcons = {
  all: List,
  "small-plates": Utensils,
  curries: Soup,
  rice: CookingPot,
  grills: Flame,
  salads: Salad,
};

const groups = categories
  .filter(({ id }) => id !== "all")
  .map((category) => ({
    ...category,
    dishes: menuDishes.filter((dish) => dish.category === category.id),
  }));

export function MenuJump({ onJump }: { onJump: (category: MenuCategory, dish?: MenuDish) => void }) {
  const popover = useRef<HTMLElement>(null);

  function prepareJump(category: MenuCategory, dish?: MenuDish) {
    onJump(category, dish);
    popover.current?.hidePopover?.();
  }

  return (
    <div className={styles.mobileMenuJump}>
      <button className={styles.jumpToggle} type="button" popoverTarget="menu-shortcuts">
        <List size={19} aria-hidden="true" />
        <span>Jump to a category</span>
        <ChevronDown size={17} aria-hidden="true" />
      </button>

      <nav ref={popover} id="menu-shortcuts" popover="auto" className={styles.jumpPopover} aria-label="Menu shortcuts">
        <div className={styles.jumpHeader}>
          <a className={styles.jumpCategory} href="#menu-dishes" onClick={() => prepareJump("all")}>
            <List size={17} aria-hidden="true" />
            All dishes
          </a>
          <button className={styles.jumpClose} type="button" popoverTarget="menu-shortcuts" popoverTargetAction="hide" aria-label="Close menu shortcuts">
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <div className={styles.jumpGroups}>
          {groups.map(({ id, label, dishes }) => {
            const Icon = categoryIcons[id];
            return (
              <div className={styles.jumpGroup} key={id}>
                <a className={styles.jumpCategory} href={`#section-${id}`} onClick={() => prepareJump(id)}>
                  <Icon size={18} aria-hidden="true" />
                  <span>{label}</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </a>
                <ul className={styles.jumpDishes}>
                  {dishes.map((dish) => (
                    <li key={dish.id}>
                      <a className={styles.jumpDish} href={`#dish-${dish.id}`} onClick={() => prepareJump(id, dish)}>
                        {dish.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
