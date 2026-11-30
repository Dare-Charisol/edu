import type { Project } from '@/content/portfolio'

export function Artwork({ project, label = 'Temporary artwork placeholder' }: { project: Pick<Project, 'palette' | 'shape'>; label?: string }) {
  return (
    <div className={`artwork art--${project.palette} shape--${project.shape}`} role="img" aria-label={`${label} — abstract 3D study`}>
      <span className="artwork-grain" />
      <span className="artwork-orbit orbit-one" />
      <span className="artwork-orbit orbit-two" />
      <span className="artwork-core" />
      <span className="artwork-label">PLACEHOLDER VISUAL / REPLACE WITH ARTWORK</span>
      <span className="artwork-index">01—04</span>
    </div>
  )
}
