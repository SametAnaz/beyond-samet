'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Corners, Dimension } from '@/components/Drafting';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import styles from '@/styles/pages/gallery.module.css';
import ui from '@/styles/components/ui.module.css';

function tileSizes(shape, index, count) {
  if (index === count - 1 && index % 2 === 0) {
    return '(max-width: 1200px) 100vw, 1120px';
  }

  const desktop = shape === 'landscape' ? '67vw, 747px' : '50vw, 560px';
  return `(max-width: 560px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) ${desktop}`;
}

function frameNumber(index) {
  return 'G-' + String(index + 1).padStart(2, '0');
}

function layout(image) {
  const ratio = (image.width || 600) / (image.height || 400);
  return ratio < 0.9 ? 'portrait' : ratio <= 1.15 ? 'square' : 'landscape';
}

export default function GalleryClient({ images }) {
  const [index, setIndex] = useState(null);
  const [direction, setDirection] = useState(0);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const touch = useRef(null);
  const selected = index === null ? null : images[index];
  const isOpen = Boolean(selected);

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      element.close();
      document.body.style.overflow = overflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function open(event, imageIndex) {
    trigger.current = event.currentTarget;
    touch.current = null;
    setDirection(0);
    setIndex(imageIndex);
  }

  function close() {
    setIndex(null);
  }

  function move(step) {
    if (images.length < 2) return;
    setDirection(step);
    setIndex((current) => (current + step + images.length) % images.length);
  }

  function handleKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function handleSwipe(event) {
    if (touch.current === null) return;
    const delta = touch.current - event.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) move(delta > 0 ? 1 : -1);
    touch.current = null;
  }

  const lightboxImage = selected && (
    <Image
      src={selected.url}
      alt={selected.title || 'Galeri görseli'}
      fill
      sizes="(max-width: 1200px) 92vw, 1120px"
      className={styles.lightboxImage}
      priority
    />
  );

  return (
    <>
      <Stagger className={styles.galleryGrid}>
        {images.map((image, imageIndex) => {
          const shape = layout(image);
          return (
            <StaggerItem
              key={image.id}
              className={`${styles.tile} ${shape === 'landscape' ? styles.landscape : ''}`}
            >
              <button
                type="button"
                className={styles.tileButton}
                onClick={(event) => open(event, imageIndex)}
                aria-label={`${image.title || 'Görsel'}: büyüt`}
              >
                <Image
                  src={image.url}
                  alt={image.title || 'Galeri görseli'}
                  width={image.width || 600}
                  height={image.height || 400}
                  sizes={tileSizes(shape, imageIndex, images.length)}
                  className={styles.image}
                />
                <Corners />
                <span className={`${styles.frameNumber} ${ui.mono}`}>
                  {frameNumber(imageIndex)}
                </span>
                <span className={`${styles.imageCaption} ${ui.label}`}>
                  {image.title || 'Görsel'}
                </span>
              </button>
            </StaggerItem>
          );
        })}
      </Stagger>

      {selected && (
        <dialog
          ref={dialog}
          className={styles.lightbox}
          aria-labelledby="gallery-image-title"
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          onKeyDown={handleKeys}
        >
          <div
            className={styles.lightboxContent}
            onTouchStart={(event) => {
              touch.current = event.touches[0].clientX;
            }}
            onTouchEnd={handleSwipe}
            onTouchCancel={() => {
              touch.current = null;
            }}
          >
            <div className={styles.lightboxBar}>
              <button
                type="button"
                className={styles.control}
                onClick={close}
                aria-label="Kapat"
                autoFocus
              >
                ×
              </button>
            </div>

            <div className={styles.lightboxMedia}>
              <div
                key={selected.id}
                className={styles.lightboxFrame}
                data-direction={direction < 0 ? 'previous' : 'next'}
              >
                {lightboxImage}
              </div>
              <Corners />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className={`${styles.control} ${styles.previous}`}
                    onClick={() => move(-1)}
                    aria-label="Önceki görsel"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className={`${styles.control} ${styles.next}`}
                    onClick={() => move(1)}
                    aria-label="Sonraki görsel"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            <div>
              {Number.isInteger(selected.width) && selected.width > 0 && (
                <Dimension label={`GENİŞLİK ${selected.width} px`} />
              )}
              <div className={styles.lightboxInfo}>
                <span className={ui.mono}>{frameNumber(index)}</span>
                <h2 id="gallery-image-title">{selected.title || 'Görsel'}</h2>
                <p>{selected.description}</p>
                <span className={ui.mono} aria-live="polite">
                  {index + 1} / {images.length}
                </span>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
