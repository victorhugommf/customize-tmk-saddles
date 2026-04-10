import { useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import styles from './ImageZoomModal.module.css';

interface Props {
  src: string;
  alt: string;
}

export function ImageZoomModal({ src, alt }: Props) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const posStart = useRef({ x: 0, y: 0 });

  const handleOpen = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPos({ x: 0, y: 0 });
    setOpen(true);
  };

  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!dragging) setOpen(false);
  };

  // Mouse drag
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    posStart.current = { ...pos };
  }, [pos]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging) return;
    setPos({
      x: posStart.current.x + (e.clientX - dragStart.current.x),
      y: posStart.current.y + (e.clientY - dragStart.current.y),
    });
  }, [dragging]);

  const onMouseUp = useCallback(() => {
    setTimeout(() => setDragging(false), 50);
  }, []);

  // Touch drag
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    setDragging(true);
    dragStart.current = { x: t.clientX, y: t.clientY };
    posStart.current = { ...pos };
  }, [pos]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!dragging) return;
    const t = e.touches[0];
    setPos({
      x: posStart.current.x + (t.clientX - dragStart.current.x),
      y: posStart.current.y + (t.clientY - dragStart.current.y),
    });
  }, [dragging]);

  const onTouchEnd = useCallback(() => {
    setTimeout(() => setDragging(false), 50);
  }, []);

  return (
    <>
      <div className={styles.container}>
        <img src={src} alt={alt} loading="lazy" className={styles.img} />
        <button
          type="button"
          className={styles.zoomBtn}
          onClick={handleOpen}
          aria-label="Zoom"
        >
          🔍
        </button>
      </div>

      {open && createPortal(
        <div className={styles.modal} onClick={handleClose}>
          <button type="button" className={styles.modalClose} onClick={(e) => { e.stopPropagation(); setOpen(false); }}>✕</button>
          <p className={styles.modalHint}>
            {document.documentElement.lang === 'pt' ? 'Arraste para mover' : 'Drag to move'}
          </p>
          <div
            className={styles.modalImgWrap}
            onClick={(e) => e.stopPropagation()}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <img
              src={src}
              alt={alt}
              className={styles.modalImg}
              style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
              draggable={false}
            />
          </div>
          <p className={styles.modalCaption}>{alt}</p>
        </div>,
        document.body
      )}
    </>
  );
}
