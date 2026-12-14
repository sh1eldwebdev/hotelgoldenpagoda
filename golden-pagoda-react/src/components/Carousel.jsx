import { useRef, useState } from "react";
import Icon from "./Icon";

/* Image carousel. Uncontrolled by default; pass index/onChange to drive it from outside (thumbnails). */
export default function Carousel({ images, className = "", index, onChange }) {
  const n = images.length;
  const [inner, setInner] = useState(0);
  const i = index ?? inner;
  const x0 = useRef(null);
  const go = k => { const v = (k + n) % n; setInner(v); onChange?.(v); };

  return (
    <div
      className={`carousel ${className}`}
      onTouchStart={e => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (x0.current === null) return;
        const dx = e.changedTouches[0].clientX - x0.current;
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
        x0.current = null;
      }}
    >
      <div className="track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {images.map((im, k) => <img key={k} loading={k ? "lazy" : undefined} src={im.src} alt={im.alt} />)}
      </div>
      <button className="c-btn c-prev" aria-label="Previous photo" onClick={() => go(i - 1)}><Icon name="left" /></button>
      <button className="c-btn c-next" aria-label="Next photo" onClick={() => go(i + 1)}><Icon name="right" /></button>
      <div className="c-dots">
        {images.map((_, k) => <button key={k} aria-label={`Photo ${k + 1}`} className={k === i ? "active" : ""} onClick={() => go(k)} />)}
      </div>
      <span className="c-count">{i + 1} / {n}</span>
    </div>
  );
}
