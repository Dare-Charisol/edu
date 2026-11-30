import { ArrowLink } from '@/components/arrow-link'
import { Artwork } from '@/components/artwork'
import { HeroExperience } from '@/components/hero-experience'
import { ProjectCard } from '@/components/project-card'
import { ShowreelPreview } from '@/components/showreel-preview'
import { artist, projects, services } from '@/content/portfolio'

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-topline"><span>INDEPENDENT CREATIVE PRACTICE</span><span>EST. IN THE IN-BETWEEN · 2025</span></div>
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="availability-dot" /> {artist.title}</p>
          <h1 id="hero-title">DESIGNING<br />BEYOND THE<br /><em>ORDINARY.</em></h1>
          <p className="hero-description">Making images, objects and worlds at the intersection of art, design and technology.</p>
          <ArrowLink href="#work" className="hero-cta">Explore selected work</ArrowLink>
        </div>
        <HeroExperience />
        <div className="hero-bottomline"><span>SCROLL TO EXPLORE <span className="scroll-line" /></span><span>LAT 00°00' / LON 00°00'</span></div>
        <span className="hero-side-note">DIGITAL WORLDS / OBJECTS / MOTION</span>
      </section>

      <section id="work" className="section work-section" aria-labelledby="work-title">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow">A FEW RECENT OBSESSIONS</p><h2 id="work-title">Selected<br /><em>work.</em></h2></div>
          <p className="section-intro">Experiments in image-making, material and movement. A selection of worlds built from scratch.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} featured={index === 0} />)}
        </div>
        <div className="work-footnote"><span>01—03 / PERSONAL STUDIES</span><span>ALL VISUALS ARE PLACEHOLDERS UNTIL REPLACED WITH ORIGINAL WORK</span></div>
      </section>

      <section id="about" className="section about-section" aria-labelledby="about-title">
        <div className="about-visual" data-reveal><Artwork project={{ palette: 'moss', shape: 'orb' }} label="Replaceable abstract artist portrait placeholder" /><span className="visual-caption">A PLACEHOLDER PORTRAIT / OBJECT STUDY</span></div>
        <div className="about-copy" data-reveal>
          <p className="eyebrow">A LITTLE CONTEXT</p>
          <h2 id="about-title">I make things<br />that <em>feel</em> like<br />something.</h2>
          <p className="about-body">An independent creative practice exploring the space between the tangible and the imagined. From a single object to a whole visual world, the work starts with curiosity and follows the material wherever it goes.</p>
          <p className="about-body muted">AFTERFORM is a working placeholder identity. Replace this introduction with the artist’s real story, voice and background.</p>
          <ArrowLink href="#contact">A little more about me</ArrowLink>
        </div>
      </section>

      <section id="services" className="section services-section" aria-labelledby="services-title">
        <div className="section-heading service-heading" data-reveal><div><p className="eyebrow">HOW I CAN HELP</p><h2 id="services-title">Made to<br /><em>make you look.</em></h2></div><p className="section-intro">From first spark to final frame, a flexible practice for ideas that deserve their own universe.</p></div>
        <div className="services-list">
          {services.map((service) => <article className="service-row" key={service.number} data-reveal><span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.text}</p><span className="service-arrow" aria-hidden="true">↗</span></article>)}
        </div>
      </section>

      <section className="section showreel-section" aria-labelledby="showreel-title">
        <div className="showreel-header" data-reveal><p className="eyebrow">MOVING IMAGE / 00:45</p><span>REEL PREVIEW · REPLACE WITH SHOWREEL</span></div>
        <ShowreelPreview />
        <div className="showreel-caption"><h2 id="showreel-title">A world in<br /><em>motion.</em></h2><p>A small moving-image study. Placeholder animation only — swap in your own reel when it’s ready.</p></div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="contact-kicker"><span>HAVE A GOOD ONE IN MIND?</span><span className="availability"><i className="availability-dot" /> AVAILABLE FOR SELECT PROJECTS</span></div>
        <h2 id="contact-title">LET’S MAKE<br />SOMETHING<br /><em>UNREAL.</em></h2>
        <a className="contact-email" href={`mailto:${artist.email}`}>{artist.email}<span aria-hidden="true">↗</span></a>
        <div className="contact-bottom"><p>{artist.location}<br />Replace the example email and location with real details.</p><div className="social-links">{artist.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}<span aria-hidden="true">↗</span></a>)}</div></div>
      </section>
    </main>
  )
}
