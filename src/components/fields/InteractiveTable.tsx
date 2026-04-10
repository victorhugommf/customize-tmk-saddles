
import styles from './InteractiveTable.module.css';

export interface TableRow {
  value: string;
  label: string;
  subLabel?: string;
  disabled?: boolean;
}

interface Props {
  rows: TableRow[];
  value?: string;
  onChange: (value: string) => void;
  headers: [string, string];
}

export function InteractiveTable({ rows, value, onChange, headers }: Props) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>{headers[0]}</th>
          <th>{headers[1]}</th>
          <th className={styles.checkHeader}></th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.value}
            className={`${styles.row} ${value === row.value ? styles.selected : ''} ${row.disabled ? styles.disabled : ''}`}
            onClick={() => !row.disabled && onChange(row.value)}
          >
            <td><strong>{row.label}</strong></td>
            <td><strong>{row.subLabel ?? row.value}</strong></td>
            <td className={styles.checkCell}>
              {value === row.value && <span className={styles.check}>✓</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
