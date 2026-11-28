import { useState } from 'react';
import './FlexCarousel.css';

export default function FlexCarousel({ items = [], intro = 'rise', captions = true, focusOnClick = true, fit = 'natural' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [failedImages, setFailedImages] = useState({});
  const [dragStart, setDragStart] = useState(null);

  if (!items.length) return null;

  const move = (step) => {
    setActiveIndex((index) => (index + step + items.length) % items.length);
    setDetailsOpen(false);
  };
  const finishDrag = (event) => {
    if (dragStart === null) return;
    const distance = event.clientX - dragStart;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
    setDragStart(null);
  };

  return (
    <div
      className={`flex-carousel flex-carousel--${intro}`}
      data-fit={fit}
      role="region"
      aria-label="Featured project carousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
      }}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        setDragStart(event.clientX);
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={finishDrag}
      onPointerCancel={() => setDragStart(null)}
      onWheel={(event) => {
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 12) {
          move(event.deltaX > 0 ? 1 : -1);
        }
      }}
      data-dragging={dragStart !== null ? 'true' : undefined}
    >
      <div className="flex-carousel__track">
        {[-1, 0, 1].map((offset) => {
          const index = (activeIndex + offset + items.length) % items.length;
          const item = items[index];
          const active = offset === 0;
          return (
            <article
              className={`flex-carousel__item${active ? ' is-active' : ''}${offset < 0 ? ' is-prev' : ''}${offset > 0 ? ' is-next' : ''}`}
              key={offset}
              style={{ '--carousel-offset': offset }}
              aria-hidden={!active}
              onClick={() => {
                if (!active && focusOnClick) {
                  setActiveIndex(index);
                  setDetailsOpen(true);
                } else if (active) {
                  setDetailsOpen((open) => !open);
                }
              }}
            >
              <div className="flex-carousel__panel" key={item.title}>
              <div className="flex-carousel__media">
                <div className="flex-carousel__window-bar" aria-hidden="true">
                  <span className="flex-carousel__window-icon">✦</span>
                  <span className="flex-carousel__window-title">{item.title}</span>
                  <span className="flex-carousel__window-divider" />
                  <span className="flex-carousel__window-controls"><i>—</i><i>□</i><i>×</i></span>
                </div>
                <div className="flex-carousel__image-area">
                {item.src && !failedImages[index] ? (
                  <img
                    src={item.src}
                    alt={item.alt || item.title}
                    draggable="false"
                    onLoad={(event) => {
                      if (fit !== 'natural') return;
                      const image = event.currentTarget;
                      const imageArea = image.parentElement;
                      const media = imageArea?.parentElement;
                      const ratio = image.naturalWidth / image.naturalHeight;
                      if (!imageArea || !media || !Number.isFinite(ratio) || ratio <= 0) return;
                      const maxHeight = 360;
                      const availableWidth = media.parentElement?.clientWidth || 560;
                      const height = Math.min(maxHeight, availableWidth / ratio);
                      media.style.width = `${height * ratio}px`;
                      media.style.height = `${height + 36}px`;
                      imageArea.style.height = `${height}px`;
                    }}
                    onError={() => setFailedImages((failed) => ({ ...failed, [index]: true }))}
                  />
                ) : (
                  <div className="flex-carousel__placeholder" aria-label={`Tempat foto ${item.title}`}>
                    <span className="flex-carousel__placeholder-window"><i /><i /><i /></span>
                    <strong>{item.previewLabel || item.title}</strong>
                    <small>Foto proyek dapat ditambahkan di public/projects</small>
                  </div>
                )}
                </div>
              </div>
              {captions && (
                <div className="flex-carousel__caption">
                  <span className="flex-carousel__eyebrow">{item.category || 'PROJECT'} · {String(index + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <span className="flex-carousel__count">{String(index + 1).padStart(2, '0')} <i>/</i> {String(items.length).padStart(2, '0')}</span>
                  <button
                    className="flex-carousel__detail-toggle"
                    aria-expanded={active && detailsOpen}
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={(event) => { event.stopPropagation(); setDetailsOpen((open) => !open); }}
                  >
                    {detailsOpen ? 'Tutup Penjelasan' : 'Lihat Penjelasan'}
                  </button>
                  {detailsOpen && (
                    <div className="flex-carousel__details">
                      {item.subtitle && <p className="flex-carousel__subtitle">{item.subtitle}</p>}
                      {item.description && <p className="flex-carousel__description">{item.description}</p>}
                      {item.technologies?.length > 0 && (
                        <div className="flex-carousel__technologies">
                          {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
              </div>
            </article>
          );
        })}
      </div>
      <button className="flex-carousel__reset" aria-label="Kembali ke proyek pertama" title="Kembali ke awal" onPointerDown={(event) => event.stopPropagation()} onClick={() => setActiveIndex(0)}>⟳</button>
    </div>
  );
}
