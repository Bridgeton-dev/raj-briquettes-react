import { Link } from 'react-router-dom';
import { Page, PageHero, Arrow } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <Page>
      <PageHero eyebrow="404" title={<>Page <em>not found.</em></>} lede="This page does not exist or has moved. Try our products, or ask us for a quote.">
        <div className="hero-act" data-fade><Link to="/" className="btn btn-amber">Back to home <Arrow /></Link><Link to="/products" className="btn btn-glass">View products</Link></div>
      </PageHero>
    </Page>
  );
}
