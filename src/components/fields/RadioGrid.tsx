import { ImageZoomModal } from './ImageZoomModal';
import styles from './RadioGrid.module.css';

export interface RadioOption<T extends string> {
  value: T;
  label: string;
  image?: string;
}

interface Props<T extends string> {
  name: string;
  value?: T;
  onChange: (value: T) => void;
  options: RadioOption<T>[];
  required?: boolean;
  columns?: number;
  textOnly?: boolean;
  disabledValues?: T[];
  zoomable?: boolean;
  keepMobileColumns?: boolean;
}

export function RadioGrid<T extends string>({
  name, value, onChange, options, required, columns, textOnly, disabledValues = [], zoomable, keepMobileColumns,
}: Props<T>) {
  const gridStyle = columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined;

  return (
    <div
      className={`${styles.grid} ${textOnly ? styles.textOnly : ''} ${keepMobileColumns ? styles.keepColumns : ''}`}
      style={gridStyle}
      role="radiogroup"
    >
      {options.map((opt) => {
        const disabled = disabledValues.includes(opt.value);
        const checked = value === opt.value;
        return (
          <label
            key={opt.value}
            className={`${styles.item} ${checked ? styles.checked : ''} ${disabled ? styles.disabled : ''} ${textOnly ? styles.textOnlyItem : ''}`}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={checked}
              required={required}
              disabled={disabled}
              onChange={() => onChange(opt.value)}
            />
            {opt.image && (
              zoomable
                ? <ImageZoomModal src={opt.image} alt={opt.label} />
                : <img src={opt.image} alt={opt.label} loading="lazy" />
            )}
            <span>{opt.label}</span>
            {checked && <span className={styles.checkBadge}>✓</span>}
          </label>
        );
      })}
    </div>
  );
}
