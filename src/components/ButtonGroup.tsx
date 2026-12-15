import styles from "./ButtonGroup.module.css";
import windowStyles from "./Window.module.css";

// Labeled row of toggle buttons, e.g. "Ordenar por: [Aleatorio] [Título]";
// the chosen one stays pushed in
function ButtonGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [value: T, label: string][];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className={styles.group} role="group" aria-label={label}>
      <span>{label}</span>
      <div className={styles.buttons}>
        {options.map(([option, text]) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            aria-pressed={value === option}
            className={`${windowStyles.button} ${value === option ? windowStyles.pressed : ""}`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ButtonGroup;
