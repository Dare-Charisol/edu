import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Artwork } from '@/components/artwork'
import { ArrowLink } from '@/components/arrow-link'
import { projects, projectBySlug } from '@/content/portfolio'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projectBySlug(slug)
  if (!project) return { title: 'Work not found' }
  return { title: project.title, description: project.summary, openGraph: { title: `${project.title} — AFTERFORM®`, description: project.summary } }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = projectBySlug(slug)
  if (!project) notFound()
  const index = projects.findIndex((item) => item.slug === project.slug)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <main id="main" className="case-study">
      <section className="case-hero">
        <p className="eyebrow">CASE STUDY / {project.number} — PERSONAL STUDY</p>
        <h1>{project.title}<span>.</span></h1>
        <p className="case-summary">{project.summary}</p>
        <div className="case-cover"><Artwork project={project} label={`Replaceable cover art for ${project.title}`} /></div>
        <div className="case-facts"><span>{project.category}</span><span>{project.year}</span><span>Independent study</span></div>
      </section>

      <section className="case-overview section" data-reveal>
        <p className="eyebrow">THE IDEA</p><h2>A small world<br />with a <em>feeling.</em></h2>
        <div><p>{project.brief}</p><p className="placeholder-note">This is editable sample copy. Replace it with the real project brief and context.</p></div>
      </section>

      <section className="case-process section">
        <div className="case-process-heading"><p className="eyebrow">PROCESS / EXPERIMENT / REFINE</p><h2>Making the<br /><em>invisible visible.</em></h2></div>
        {project.process.map((paragraph, itemIndex) => <div className="process-row" key={paragraph} data-reveal><span>0{itemIndex + 1}</span><p>{paragraph}</p></div>)}
      </section>

      <section className="case-gallery section" aria-label="Project visual placeholders">
        <div className="case-gallery-main"><Artwork project={project} label={`${project.title} process visual placeholder`} /><span className="visual-caption">PROCESS FRAME 01 / REPLACE WITH WORK-IN-PROGRESS</span></div>
        <div className="case-gallery-side"><Artwork project={{ palette: project.palette === 'moss' ? 'oxide' : project.palette, shape: project.shape }} label={`${project.title} material exploration placeholder`} /><span className="visual-caption">MATERIAL STUDY / REPLACE WITH ORIGINAL RENDER</span></div>
      </section>

      <section className="case-tools section"><div><p className="eyebrow">TOOLS OF THE TRADE</p><h2>Built with<br /><em>curiosity.</em></h2></div><ul>{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul><p className="placeholder-note">Tool list is illustrative, not verified. Update to match the actual project.</p></section>

      <section className="case-next"><p className="eyebrow">KEEP WANDERING</p><div className="case-next-links"><Link href={`/work/${previous.slug}`}><span>← PREVIOUS</span><strong>{previous.title}</strong></Link><Link href={`/work/${next.slug}`}><span>NEXT →</span><strong>{next.title}</strong></Link></div><ArrowLink href="/#work">Back to selected work</ArrowLink></section>
    </main>
  )
}
