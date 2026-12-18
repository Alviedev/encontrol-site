import type { IconType } from "react-icons";
import styles from "./ButtonGroup.module.css";
import windowStyles from "./Window.module.css";

// Labeled row of toggle buttons, e.g. "Ordenar por: [Aleatorio] [Título]";
// the chosen one stays pushed in. Given icons, it's drawn like the flat toolbars of
// Explorer in Windows 98: icon over a short label, raised only under the mouse.
function ButtonGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [value: T, label: string, icon?: IconType][];
  value: T;
  onChange: (value: T) => void;
}) {
  const toolbar = options.some(([, , icon]) => icon);
  return (
    <div className={styles.group} role="group" aria-label={label}>
      <span>{label}</span>
      <div className={toolbar ? styles.toolbar : styles.buttons}>
        {options.map(([option, text, Icon]) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            aria-pressed={value === option}
            className={
              toolbar
                ? styles.tool
                : `${windowStyles.button} ${value === option ? windowStyles.pressed : ""}`
            }
          >
            {Icon && <Icon className={styles.icon} aria-hidden="true" />}
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ButtonGroup;
