import GlassButton from '../components/GlassButton';
import Footer from '../components/Footer';
import { PRICING_TIERS } from '../data/siteData';

export default function PricingPage() {
  return (
    <>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow">Pricing &amp; Models</span>
            <h1>Predictable investment. Zero surprises.</h1>
            <p>
              Choose a focused product sprint, an embedded engineering squad, or a custom enterprise
              partnership.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid-3">
              {PRICING_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className={`price-card ${tier.featured ? 'price-card--featured' : ''}`}
                >
                  <h3>{tier.name}</h3>
                  <p className="section-lead" style={{ marginBottom: '8px' }}>
                    {tier.subtitle}
                  </p>
                  <div className="price-val">
                    {tier.price} <span>{tier.period}</span>
                  </div>
                  <ul className="price-list">
                    {tier.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <GlassButton
                    className="price-glass-btn"
                    to="/contact"
                    variant={tier.featured ? 'primary' : 'ghost'}
                  >
                    {tier.cta}
                  </GlassButton>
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
