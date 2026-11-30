export type Project = {
  slug: string
  number: string
  title: string
  category: string
  year: string
  summary: string
  palette: string
  shape: string
  brief: string
  process: string[]
  tools: string[]
}

export const artist = {
  name: 'AFTERFORM',
  title: 'Independent 3D artist & digital designer',
  email: 'studio@example.com',
  location: 'Available worldwide · Based somewhere between ideas',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Behance', href: 'https://behance.net/' },
    { label: 'Are.na', href: 'https://are.na/' },
  ],
}

export const services = [
  { number: '01', title: '3D art & visualization', text: 'Objects, materials and imagined spaces made tangible through digital craft.' },
  { number: '02', title: 'Motion graphics', text: 'A moving image language for ideas that refuse to sit still.' },
  { number: '03', title: 'Digital design', text: 'Visual systems and campaigns with a point of view.' },
  { number: '04', title: 'Art direction', text: 'A clear world, built around the feeling a project should leave behind.' },
]

export const projects: Project[] = [
  {
    slug: 'soft-machines', number: '01', title: 'Soft Machines', category: '3D art & experiments', year: '2025',
    summary: 'A study in the tension between engineered form and organic movement.',
    palette: 'moss', shape: 'orb',
    brief: 'A self-initiated study asking what an object might look like if it could remember being liquid.',
    process: ['Built a family of forms from a single procedural base, then pushed each one toward a different material behaviour.', 'Balanced crisp silhouette against soft, low-frequency movement to keep the objects feeling both fabricated and alive.'],
    tools: ['Blender', 'Cinema 4D', 'Redshift', 'After Effects'],
  },
  {
    slug: 'objects-of-desire', number: '02', title: 'Objects of Desire', category: 'Product visualization', year: '2024',
    summary: 'An imagined object collection, lit like artefacts from a near future.',
    palette: 'oxide', shape: 'vessel',
    brief: 'An exploratory product world for objects that do not exist yet. Form, light and surface do the storytelling.',
    process: ['Designed a restrained family of silhouettes before treating each object as a small stage.', 'Used hard-edged highlights and warm reflected light to give the surfaces a tactile, collectible quality.'],
    tools: ['Blender', 'Octane', 'Photoshop'],
  },
  {
    slug: 'signal-bloom', number: '03', title: 'Signal Bloom', category: 'Motion graphics', year: '2024',
    summary: 'A visual rhythm experiment where signal noise opens into colour.',
    palette: 'violet', shape: 'bloom',
    brief: 'A short-form motion exploration about finding a moment of clarity inside a field of noise.',
    process: ['Composed each frame as a transition between interference and stillness.', 'Kept the camera close to the material so changes in focus and light become part of the rhythm.'],
    tools: ['Cinema 4D', 'Redshift', 'After Effects'],
  },
]

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug)
