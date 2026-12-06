import Footer from '../components/Footer';
import { CASE_STUDIES, SERVICES } from '../data/siteData';

export default function ServicesPage() {
  return (
    <>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow">Services</span>
            <h1>Full-lifecycle software engineering.</h1>
            <p>
              Whether you are validating an MVP or scaling an enterprise platform to millions of
              users, Spacestack brings the architecture, code, and delivery discipline to get it
              shipped.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid-2">
              {SERVICES.map((s) => (
                <article className="card" id={s.id} key={s.id}>
                  <div className="card-icon">{s.num}</div>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--alt" id="work">
          <div className="container">
            <span className="section-eyebrow">Case Studies</span>
            <h2 className="section-title">Proven results in production</h2>
            <div className="grid-3">
              {CASE_STUDIES.map((cs) => (
                <article className="card" key={cs.title}>
                  <h3>{cs.title}</h3>
                  <p>{cs.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
