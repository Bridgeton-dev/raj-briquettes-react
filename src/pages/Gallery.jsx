import GalleryGrid from '../components/GalleryGrid.jsx';
import { Page, PageHero } from '../components/ui.jsx';
import { imageNote } from '../data.js';

export default function Gallery() {
  return (
    <Page>
      <PageHero img="pellets" alt="" eyebrow="Gallery" title={<>Briquettes, machinery <em>&amp; feedstocks.</em></>} lede="Tap any photo to open the full-screen viewer. Illustrative visuals are clearly labelled and are not presented as plant photography." />
      <section className="sec">
        <div className="wrap">
          <GalleryGrid />
          <p className="note">{imageNote} Credits for Wikimedia Commons photos are in the footer.</p>
        </div>
      </section>
    </Page>
  );
}
