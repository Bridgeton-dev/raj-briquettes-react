import { Link } from 'react-router-dom';
import { Page, PageHero, Arrow } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <Page>
      <PageHero eyebrow="404" title={<>Page <em>not found.</em></>} lede="The page you were looking for has moved or never existed.">
        <div className="hero-act" data-fade><Link to="/" className="btn btn-amber">Back to home <Arrow /></Link><Link to="/products" className="btn btn-glass">View products</Link></div>
      </PageHero>
    </Page>
  );
}
