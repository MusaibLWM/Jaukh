import { ChevronDown } from "lucide-react";
import {
  categories,
  preferences,
  type MenuCategory,
  type MenuPreference,
} from "../menu-data";
import styles from "../menu.module.css";

interface MenuFiltersProps {
  category: MenuCategory;
  preference: MenuPreference;
  onCategory: (value: MenuCategory) => void;
  onPreference: (value: MenuPreference) => void;
}

export function MenuFilters({
  category,
  preference,
  onCategory,
  onPreference,
}: MenuFiltersProps) {
  return (
    <div className={styles.filterDock} aria-label="Filter the menu">
      <div className={styles.mobileFilters}>
        <label>
          Category
          <span className={styles.selectControl}>
            <select
              value={category}
              onChange={(event) => onCategory(event.currentTarget.value as MenuCategory)}
            >
              {categories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </span>
        </label>
        <label>
          Preference
          <span className={styles.selectControl}>
            <select
              value={preference}
              onChange={(event) => onPreference(event.currentTarget.value as MenuPreference)}
            >
              {preferences.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </span>
        </label>
      </div>
      <div
        className={styles.categoryFilters}
        role="group"
        aria-label="Dish category"
      >
        {categories.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={category === item.id}
            className={category === item.id ? styles.categoryActive : ""}
            onClick={() => onCategory(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        className={styles.preferenceFilters}
        role="group"
        aria-label="Dish preference"
      >
        {preferences.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={preference === item.id}
            className={preference === item.id ? styles.preferenceActive : ""}
            onClick={() => onPreference(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
