import { Link } from 'react-router-dom';
import { Page, PageHero } from '../components/ui.jsx';
import { privacy, terms, site, ph, has } from '../data.js';
import { scrollToTarget } from '../lib/motion.js';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

function LegalPage({ title, items }) {
  return (
    <Page>
      <PageHero short eyebrow="Legal" title={title} lede={`Last updated: ${site.year}`} />
      <section className="sec">
        <div className="wrap legal">
          <details className="toc" open>
            <summary>On this page</summary>
            <ol>{items.map(([h]) => <li key={h}><a href={`#${slug(h)}`}>{h}</a></li>)}</ol>
          </details>
          <article className="legal-body">
            {items.map(([h, ps, li]) => (
              <section key={h} id={slug(h)}>
                <h2 className="h4">{h}</h2>
                {ps.map((p) => <p key={p}>{p}</p>)}
                {li && <ul>{li.map((x) => <li key={x}>{x}</li>)}</ul>}
              </section>
            ))}
            <div className="card">
              <p className="eyebrow">Contact details</p>
              <h3 className="h4">Questions or requests</h3>
              <ul className="kv-list">{[['Business', site.legal], ['Email', ph.email], ['Phone', ph.phone], ['Address', ph.address]].filter(([, v]) => has(v)).map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}</ul>
              <Link to="/contact" className="link">Go to Contact page →</Link>
            </div>
            <button type="button" className="btn btn-line btn-sm" onClick={() => scrollToTarget(0)}>Back to top ↑</button>
          </article>
        </div>
      </section>
    </Page>
  );
}

export const Privacy = () => <LegalPage title="Privacy Policy" items={privacy} />;
export const Terms = () => <LegalPage title="Terms of Service" items={terms} />;
