'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import type { Project } from '@/content/portfolio'
import { Artwork } from '@/components/artwork'

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.article className={`project-card${featured ? ' project-card-featured' : ''}`} whileHover={reduceMotion ? undefined : { y: -7 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
      <Link href={`/work/${project.slug}`} className="project-link" aria-label={`View ${project.title} case study`}>
        <div className="project-image-wrap"><Artwork project={project} /><span className="project-open" aria-hidden="true">↗</span></div>
        <div className="project-info">
          <div className="project-name"><span className="project-number">{project.number} /</span><h3>{project.title}</h3></div>
          <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
        </div>
      </Link>
    </motion.article>
  )
}
