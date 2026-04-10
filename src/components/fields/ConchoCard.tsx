import { useRef, useState, useEffect } from 'react';
import styles from './ConchoCard.module.css';

interface Props {
  number: string;
  image: string;
  selected: boolean;
  onSelect: () => void;
}

export function ConchoCard({ number, image, selected, onSelect }: Props) {
  const ref = useRef<HTMLLabelElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <label
      ref={ref}
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={onSelect}
    >
      <input
        type="radio"
        name="conchos"
        value={number}
        checked={selected}
        onChange={onSelect}
        style={{ display: 'none' }}
      />

      <div className={styles.imgWrap}>
        {(!visible || !loaded) && <div className={styles.skeleton} />}
        {visible && (
          <img
            src={image}
            alt={`Concho ${number}`}
            className={`${styles.img} ${loaded ? styles.imgLoaded : ''}`}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
          />
        )}
      </div>

      <span className={styles.label}>#{number}</span>
      {selected && <span className={styles.check}>✓</span>}
    </label>
  );
}
