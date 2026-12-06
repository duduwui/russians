import { useState } from 'react';
import SpaceBackground from '../components/SpaceBackground';
import ScrambledText from '../components/ScrambledText';
import RotatingShinySub from '../components/RotatingShinySub';
import FluxLines from '../components/FluxLines';
import VektorGallery from '../components/VektorGallery';
import Carousel from '../components/Carousel';
import FadeContent from '../components/FadeContent';
import GlassButton from '../components/GlassButton';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import {
  ABOUT_PILLARS,
  ALL_PROJECTS,
  HIGHLIGHTED_PROJECTS,
  PROJECT_CATEGORIES,
} from '../data/siteData';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      {/* 1. Hero Section */}
      <div className="frame">
        <SpaceBackground />
        <div className="screen">
          <main className="hero">
            <h1>
              <ScrambledText
                effect="scramble"
                radius={100}
                strength={1}
                trail={0.6}
                duration={1.2}
                speed={0.5}
                scrambleChars=".:"
                clickBurst
                intro
              >
                {'Software built to\nscale beyond limits'}
              </ScrambledText>
            </h1>

            <RotatingShinySub />

            <div className="cta">
              <GlassButton className="hero-glass-btn" href="#about" variant="ghost">
                About us
              </GlassButton>
              <GlassButton className="hero-glass-btn" href="#contact" variant="primary">
                Start a project
              </GlassButton>
            </div>
          </main>
        </div>
      </div>

      {/* 2. About Us Section (with FluxLines background) */}
      <section className="section cosmic-section cosmic-section--about" id="about">
        <div className="flux-bg-layer mask-fade-both" aria-hidden="true">
          <FluxLines
            colors={['#8ff7c8', '#9b8cff', '#ffffff']}
            speed={0.35}
            scale={1.5}
            turbulence={0.9}
            fluidity={0.14}
            rimWidth={0.22}
            sharpness={2.4}
            shimmer={1.3}
            glow={1.4}
            lineWidth={1}
            flowDirection="down"
            opacity={0.55}
            mouseInteraction
            clickSwirl
          />
        </div>
        <div className="container">
          <FadeContent effect="fade" duration={0.75} ease="power2.out" threshold={0.1}>
            <div className="about-header">
              <h2 className="section-title">What we craft</h2>
              <div className="about-tags">
                {ABOUT_PILLARS.map((pillar) => (
                  <span className="about-tag" key={pillar}>
                    {pillar}
                  </span>
                ))}
              </div>
              <div className="about-actions">
                <GlassButton className="cta-glass-btn" to="/about" variant="ghost">
                  Studio overview
                </GlassButton>
                <GlassButton className="cta-glass-btn" href="#highlighted-projects" variant="primary">
                  Selected work
                </GlassButton>
              </div>
            </div>
          </FadeContent>

          <VektorGallery />
        </div>
      </section>

      {/* 3. Highlighted Projects Section */}
      <section
        className="section cosmic-section cosmic-section--featured"
        id="highlighted-projects"
      >
        <div className="cosmic-orb cosmic-orb--violet-right" aria-hidden="true" />
        <div className="container">
          <FadeContent effect="fade" duration={0.75} ease="power2.out" threshold={0.1}>
            <div className="section-head-row">
              <h2 className="section-title">Selected work</h2>
              <GlassButton className="cta-glass-btn" href="#projects" variant="ghost">
                All projects →
              </GlassButton>
            </div>
          </FadeContent>

          <FadeContent effect="fade" duration={0.7} ease="power2.out" threshold={0.1}>
            <div className="featured-carousel-shell">
              <Carousel
                baseWidth={560}
                aspectRatio={1.05}
                radius={18}
                effect="tilt"
                indicator="bars"
                frame={true}
                arrows={true}
                loop={true}
                autoplay={true}
                autoplayDelay={4200}
                pauseOnHover={true}
                theme="dark"
                items={HIGHLIGHTED_PROJECTS.map((project) => (
                  <article className="featured-slide-card" key={project.id}>
                    <img
                      className="featured-slide-img"
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      draggable={false}
                    />
                    <div className="featured-slide-scrim" aria-hidden="true" />
                    <div className="featured-slide-top">
                      <span className="project-cat">{project.category}</span>
                      <span className="featured-slide-metric">{project.metric}</span>
                    </div>
                    <div className="featured-slide-body">
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                      <div className="project-tags">
                        {project.stack.map((item) => (
                          <span className="project-tag" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              />
              <div className="featured-carousel-cta">
                <GlassButton className="cta-glass-btn" href="#contact" variant="primary">
                  Build something similar
                </GlassButton>
              </div>
            </div>
          </FadeContent>
        </div>
      </section>

      {/* 4. All Projects Section */}
      <section className="section cosmic-section cosmic-section--projects" id="projects">
        <div className="cosmic-orb cosmic-orb--mint-bottom" aria-hidden="true" />
        <div className="container">
          <FadeContent effect="fade" duration={0.75} ease="power2.out" threshold={0.1}>
            <div className="section-head section-head--compact">
              <h2 className="section-title">All work</h2>
            </div>
          </FadeContent>

          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => (
              <GlassButton
                key={category}
                className="filter-glass-btn"
                variant={activeCategory === category ? 'primary' : 'ghost'}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </GlassButton>
            ))}
          </div>

          <div className="grid-3 projects-grid">
            {filteredProjects.map((project) => (
              <article className="project-card cosmic-card" key={project.id}>
                <div className="project-thumb-wrap">
                  <div className="project-thumb mask-hex">
                    <img src={project.image} alt={project.title} loading="lazy" />
                  </div>
                </div>
                <div className="project-content">
                  <span className="project-cat">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span className="project-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <GlassButton className="project-glass-btn" href="#contact" variant="ghost">
                      Request demo
                    </GlassButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Contact Section */}
      <ContactSection id="contact" />

      <Footer />
    </>
  );
}
