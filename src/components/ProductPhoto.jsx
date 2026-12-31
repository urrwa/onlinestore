import { useEffect, useRef, useState } from 'react';
import { secondPhotos } from '../data/secondPhotos';

// A product's photo. With a mouse anywhere on the card, it fades to the
// product's second photo, or zooms in if there is only one. Phones have no mouse,
// so there a tap on the photo does it, and two dots show that there are two.
// The second photo is only downloaded once it's asked for.
export default function ProductPhoto({ src, alt, className }) {
  const second = secondPhotos[src];
  const ref = useRef(null);
  const [asked, setAsked] = useState(false);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const card = ref.current?.closest('.pcard, .store-product-card');
    if (!card) return undefined;
    const enter = (e) => {
      if (e.pointerType === 'touch') return;
      setAsked(true);
      setActive(true);
    };
    const leave = (e) => {
      if (e.pointerType !== 'touch') setActive(false);
    };
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);
    return () => {
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
    };
  }, []);

  const tap = () => {
    if (!window.matchMedia('(hover: none)').matches) return;
    setAsked(true);
    setActive((on) => !on);
  };

  if (!second) {
    return (
      <span ref={ref} className={`photo-pair photo-pair--single${active ? ' photo-pair--zoom' : ''}`} onClick={tap}>
        <img src={src} alt={alt} className={className} loading="lazy" />
      </span>
    );
  }

  return (
    <span ref={ref} className={`photo-pair${active && loaded ? ' photo-pair--second' : ''}`} onClick={tap}>
      <img src={src} alt={alt} className={className} loading="lazy" />
      {asked && <img src={second} alt="" className={className} onLoad={() => setLoaded(true)} />}
      <span className="photo-pair-dots" aria-hidden="true"><i /><i /></span>
    </span>
  );
}
