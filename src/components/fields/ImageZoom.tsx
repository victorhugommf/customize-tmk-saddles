import { useState, useCallback } from 'react';
import styles from './ImageZoom.module.css';

interface Props {
  src: string;
  alt: string;
}

export function ImageZoom({ src, alt }: Props) {
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [modalOpen, setModalOpen] = useState(false);

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  return (
    <>
      <div
        className={styles.container}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onMouseMove={handleMove}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={styles.img}
          style={hover ? { transformOrigin: `${pos.x}% ${pos.y}%`, transform: 'scale(4.5)' } : undefined}
        />
        {/* Mobile zoom button */}
        <button
          type="button"
          className={styles.zoomBtn}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setModalOpen(true); }}
          aria-label="Zoom"
        >
          🔍
        </button>
      </div>

      {/* Mobile fullscreen modal */}
      {modalOpen && (
        <div className={styles.modal} onClick={() => setModalOpen(false)}>
          <button className={styles.modalClose} onClick={() => setModalOpen(false)}>✕</button>
          <img src={src} alt={alt} className={styles.modalImg} />
          <p className={styles.modalCaption}>{alt}</p>
        </div>
      )}
    </>
  );
}
