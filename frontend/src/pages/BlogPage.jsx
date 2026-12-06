import Footer from '../components/Footer';
import { BLOG_POSTS } from '../data/siteData';

export default function BlogPage() {
  return (
    <>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow">Engineering Blog</span>
            <h1>Notes from the Spacestack bench.</h1>
            <p>
              Practical write-ups on distributed systems, LLM evaluation, frontend performance, and
              shipping software without drama.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid-3">
              {BLOG_POSTS.map((post) => (
                <article className="card" key={post.title}>
                  <div className="card-icon">{post.tag}</div>
                  <h3>{post.title}</h3>
                  <p>{post.summary}</p>
                  <span className="card-meta">{post.meta}</span>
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
