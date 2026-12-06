import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow">Contact</span>
            <h1>Let&apos;s build something extraordinary.</h1>
            <p>
              Share your goals, timeline, and technical context. An engineering lead—not a sales
              script—will respond within one business day.
            </p>
          </div>
        </section>

        <ContactSection id="contact-page-form" isPage />
      </main>
      <Footer />
    </>
  );
}
