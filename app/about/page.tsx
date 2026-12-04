import type { Metadata } from 'next'
import Link from 'next/link'
import { Artwork } from '@/components/artwork'
import { ArrowLink } from '@/components/arrow-link'
import { artist, services } from '@/content/portfolio'

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet the independent creative practice behind AFTERFORM®.',
}

const capabilities = ['3D modelling', 'Material studies', 'Look development', 'Motion systems', 'Digital campaigns', 'Art direction']

export default function AboutPage() {
  return (
    <main id="main" className="about-page">
      <section className="about-page-hero">
        <p className="eyebrow">A PRACTICE IN PROGRESS / ABOUT</p>
        <h1>Curious by<br />nature.<br /><em>Intentional</em><br />by design.</h1>
        <div className="about-page-intro">
          <span className="availability"><i className="availability-dot" /> AVAILABLE FOR SELECT PROJECTS</span>
          <p>Independent 3D artist, digital designer and motion maker working wherever image, object and imagination meet.</p>
        </div>
      </section>

      <section className="about-page-story section">
        <div className="about-page-image" data-reveal>
          <Artwork project={{ palette: 'moss', shape: 'orb' }} label="Replaceable abstract artist portrait placeholder" />
          <span className="visual-caption">PORTRAIT / OBJECT STUDY · REPLACE WITH ORIGINAL ARTWORK</span>
        </div>
        <div className="about-page-copy" data-reveal>
          <p className="eyebrow">THE SHORT VERSION</p>
          <h2>Making room<br />for the <em>unexpected.</em></h2>
          <p>AFTERFORM is a placeholder identity for an independent creative practice. The work moves between 3D art, digital design and motion — building considered visual worlds from an early idea, a material question or a feeling that needs a form.</p>
          <p className="placeholder-note">Replace this paragraph with the artist’s real background, influences and point of view before publishing.</p>
          <ArrowLink href="/#work">Explore selected work</ArrowLink>
        </div>
      </section>

      <section className="about-page-services section" aria-labelledby="about-services-title">
        <div className="about-services-top"><p className="eyebrow">WHAT I BRING TO THE TABLE</p><h2 id="about-services-title">A practice built<br />to <em>stay curious.</em></h2></div>
        <div className="about-service-list">
          {services.map((service) => <div className="about-service-row" key={service.number}><span>{service.number}</span><div><h3>{service.title}</h3><p>{service.text}</p></div><span aria-hidden="true">↗</span></div>)}
        </div>
      </section>

      <section className="about-page-capabilities section">
        <div><p className="eyebrow">TOOLS & CRAFT</p><h2>From first<br />sketch to <em>final frame.</em></h2></div>
        <div className="capability-tags">{capabilities.map((capability) => <span key={capability}>{capability}</span>)}</div>
        <p className="placeholder-note">Capability list is a working placeholder. Update to reflect the artist’s actual skill set and tools.</p>
      </section>

      <section className="about-page-contact">
        <p className="eyebrow">SOMETHING ON YOUR MIND?</p>
        <h2>Let’s find out<br />what it <em>could be.</em></h2>
        <p>For projects, collaborations or a good conversation about making things.</p>
        <a className="about-email" href={`mailto:${artist.email}`}>{artist.email}<span aria-hidden="true">↗</span></a>
        <Link className="back-home" href="/">← Back to the homepage</Link>
      </section>
    </main>
  )
}
