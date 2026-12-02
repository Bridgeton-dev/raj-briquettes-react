import GalleryGrid from '../components/GalleryGrid.jsx';
import { Page, PageHero } from '../components/ui.jsx';
import { imageNote, facts, opt } from '../data.js';

export default function Gallery() {
  return (
    <Page>
      <PageHero img="pellets" alt="Close-up of dense cylindrical biomass fuel pellets" eyebrow="Gallery" title={<>Briquettes, machinery <em>&amp; raw materials.</em></>} lede={`Tap any photo to open it full screen. Illustrative images are clearly labelled; ${opt`photos of our own plant: ${facts.plantPhotos}.` || 'photos of our own plant will be added.'}`} />
      <section className="sec">
        <div className="wrap">
          <GalleryGrid />
          <p className="note">{imageNote} Credits for Wikimedia Commons photos are in the footer.</p>
        </div>
      </section>
    </Page>
  );
}
