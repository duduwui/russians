import GlassButton from '../components/GlassButton';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow">About Spacestack</span>
            <h1>Engineering partners built for velocity and craft.</h1>
            <p>
              Spacestack was founded by staff engineers and product designers who wanted software
              consulting to feel like working with your best internal team—zero layers, high
              ownership, and measurable outcomes.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="section-eyebrow">Our Principles</span>
            <h2 className="section-title">How we think about software</h2>
            <div className="grid-3">
              <div className="card">
                <div className="card-icon">01</div>
                <h3>Small, senior teams</h3>
                <p>
                  Every engagement is staffed by principal and senior engineers who write production
                  code daily—never handed off to junior tiers.
                </p>
              </div>
              <div className="card">
                <div className="card-icon">02</div>
                <h3>Boring, proven foundations</h3>
                <p>
                  We choose battle-tested databases, typed APIs, and observable infrastructure so
                  your team can scale without operational surprises.
                </p>
              </div>
              <div className="card">
                <div className="card-icon">03</div>
                <h3>Built to hand over</h3>
                <p>
                  Clean documentation, automated tests, and zero vendor lock-in mean your internal
                  engineers can own the codebase from day one.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <span className="section-eyebrow">Technology Stack</span>
            <h2 className="section-title">Tools we ship in production</h2>
            <p className="section-lead">
              We adapt to your ecosystem, with deep expertise across modern web, distributed
              backends, cloud infrastructure, and AI.
            </p>
            <div className="grid-4">
              <div className="card">
                <h3>Frontend</h3>
                <p>TypeScript, React, Vite, Next.js, Tailwind, WebGL, React Native</p>
              </div>
              <div className="card">
                <h3>Backend</h3>
                <p>PHP / Laravel, Node.js, Python, Go, PostgreSQL, Redis, GraphQL</p>
              </div>
              <div className="card">
                <h3>Cloud &amp; Infra</h3>
                <p>AWS, GCP, Kubernetes, Terraform, Docker, GitHub Actions</p>
              </div>
              <div className="card">
                <h3>AI &amp; Data</h3>
                <p>OpenAI, Gemini, Anthropic, pgvector, Kafka, LangGraph</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="cta-banner">
              <div>
                <h2>Want to meet the team?</h2>
                <p>Schedule a 30-minute architecture chat with a Spacestack engineering lead.</p>
              </div>
              <div className="cta-banner-actions">
                <GlassButton className="cta-glass-btn" to="/contact" variant="primary">
                  Book a call
                </GlassButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
