import { useEffect, useRef, useState } from 'react';
import { IMG } from '../data.js';

const SLATS = 7;

/**
 * A plain, sharp <img> in a fixed-ratio frame (no layout shift, object-fit: cover).
 * On first view a few green slats sweep away to reveal the photo (CSS only, ~0.9 s), then nothing sits on top of it.
 * props: name (key in IMG), alt, ratio ('4/3' | 'auto' when the parent sizes it), pos (object-position),
 *        fill (absolute, fills parent), eager (above the fold), sizes, parallax, reveal, tag (false hides the label)
 */
export default function Photo({ name, alt, ratio, pos = '50% 50%', fill, eager, sizes = '(min-width: 1024px) 50vw, 100vw', parallax, reveal = true, tag, className = '' }) {
  const m = IMG[name];
  const ref = useRef(null);
  const [seen, setSeen] = useState(!reveal);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = ref.current && ref.current.querySelector('img');
    if (img && img.complete && img.naturalWidth) setLoaded(true);
    if (!reveal) return;
    const el = ref.current;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    io.observe(el);
    // never leave a photo covered: reveal anyway after the image has had time to load
    const t = setTimeout(() => setLoaded(true), 4000);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [reveal]);

  if (!m) return null;
  const src = `/img/${name}.webp`;
  const srcSet = m.sm < m.w ? `/img/${name}-sm.webp ${m.sm}w, ${src} ${m.w}w` : undefined;
  const label = tag === false ? null : tag || m.label;
  const cls = ['ph', fill && 'ph-fill', reveal && 'rv', seen && loaded && 'in', parallax && 'ph-px', className].filter(Boolean).join(' ');

  return (
    <figure ref={ref} className={cls} style={fill ? undefined : { aspectRatio: ratio || `${m.w} / ${m.h}` }} data-parallax={parallax ? '' : undefined}>
      <span className="ph-in">
        <img
          src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={alt || ''} width={m.w} height={m.h}
          loading={eager ? 'eager' : 'lazy'} decoding="async" fetchpriority={eager ? 'high' : undefined}
          style={{ objectPosition: pos }} onLoad={() => setLoaded(true)} onError={() => setLoaded(true)}
        />
      </span>
      {reveal && <span className="ph-sl" aria-hidden="true">{Array.from({ length: SLATS }, (_, i) => <b key={i} style={{ '--i': i }} />)}</span>}
      {label && <figcaption className="ph-tag">{label}</figcaption>}
    </figure>
  );
}
