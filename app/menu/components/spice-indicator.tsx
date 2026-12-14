import { spiceLabels, type SpiceLevel } from "../menu-data";
import styles from "../menu.module.css";

export function ChilliIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M14.9 6.9a5.1 5.1 0 0 0-4.2 3.7c-1.3 4.2-4.5 6.9-8 8-.5.2-.5.9 0 1.1 6.2 2 13-.5 16-5.5 1.8-2.9.7-5.8-1.9-6.9.1-1.4.9-2.5 2.3-3 .5-.2.8-.7.6-1.2-.2-.5-.7-.8-1.2-.6-2.1.7-3.4 2.3-3.6 4.4Z" />
    </svg>
  );
}

export function SpiceIndicator({ level, animate = false }: { level: SpiceLevel; animate?: boolean }) {
  return (
    <span className={styles.spice}>
      {level > 0 && (
        <span className={styles.chilliIcons} aria-hidden="true">
          {Array.from({ length: level }, (_, index) => <ChilliIcon key={index} />)}
        </span>
      )}
      {spiceLabels[level]}
      {animate && level === 3 && (
        <span className={styles.chilliBurst} aria-hidden="true">
          <ChilliIcon />
          <ChilliIcon />
          <ChilliIcon />
        </span>
      )}
    </span>
  );
}
