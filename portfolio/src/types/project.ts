export interface ProjectScreenshot {
  src: string
  caption: string
  alt: string
}
export type ProjectMedia =
  | { type: 'gallery'; label: string; images: ProjectScreenshot[] }
  | { type: 'video'; src: string; poster: string; label: string }
  | { type: 'code'; filename: string; excerpt: string; url: string }

export interface Project {
  id: string
  title: string
  subtitle?: string
  role: string
  teamSize?: number
  technologies: string[]
  summary: string
  description: string[]
  status: 'Released' | 'Completed' | 'In development'
  version?: string
  metrics?: string[]
  url: string
  github?: string
  live?: { label: string; url: string }
  preview?: ProjectMedia
}

