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

  function jump(category: MenuCategory, dish?: MenuDish) {
    popover.current?.hidePopover();
    onJump(category, dish);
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
          <button className={styles.jumpCategory} type="button" onClick={() => jump("all")}>
            <List size={17} aria-hidden="true" />
            All dishes
          </button>
          <button className={styles.jumpClose} type="button" popoverTarget="menu-shortcuts" popoverTargetAction="hide" aria-label="Close menu shortcuts">
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <div className={styles.jumpGroups}>
          {groups.map(({ id, label, dishes }) => {
            const Icon = categoryIcons[id];
            return (
              <div className={styles.jumpGroup} key={id}>
                <button className={styles.jumpCategory} type="button" onClick={() => jump(id)}>
                  <Icon size={18} aria-hidden="true" />
                  <span>{label}</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
                <ul className={styles.jumpDishes}>
                  {dishes.map((dish) => (
                    <li key={dish.id}>
                      <button className={styles.jumpDish} type="button" onClick={() => jump(id, dish)}>
                        {dish.name}
                      </button>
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
