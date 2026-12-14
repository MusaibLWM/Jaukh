"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { categories, formatPrice, type MenuDish } from "../menu-data";
import { SpiceIndicator } from "./spice-indicator";
import styles from "../menu.module.css";

export function DishDetails({ dish, onClose }: { dish: MenuDish | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const panel = dialog.current;
    if (dish && panel && !panel.open) panel.showModal();
  }, [dish]);

  return (
    <dialog
      ref={dialog}
      className={styles.detailDialog}
      aria-labelledby="dish-detail-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {dish && (
        <div className={styles.detailContent}>
          <button type="button" className={styles.detailClose} onClick={() => dialog.current?.close()} aria-label="Close dish details">
            <X size={22} />
          </button>
          <div className={styles.detailArt}>
            <Image src={dish.image} alt={dish.name} fill sizes="(max-width: 600px) 75vw, 360px" />
          </div>
          <div className={styles.detailText}>
            <p className={styles.eyebrow}>{categories.find((category) => category.id === dish.category)?.label}</p>
            <h2 id="dish-detail-title">{dish.name}</h2>
            <p className={styles.detailIngredients}>{dish.note}</p>
            <p className={styles.description}>{dish.description}</p>
            <div className={styles.dishMeta}>
              <span className={styles.price}>{formatPrice.format(dish.price)}</span>
              <span>{dish.calories} kcal</span>
              {dish.preference === "vegetarian" && <span className={styles.vegetarian}>Vegetarian</span>}
              <SpiceIndicator level={dish.spiceLevel} />
            </div>
            <p className={styles.detailNote}>Sample menu information. Ask our team about ingredients, allergens and availability.</p>
          </div>
        </div>
      )}
    </dialog>
  );
}
