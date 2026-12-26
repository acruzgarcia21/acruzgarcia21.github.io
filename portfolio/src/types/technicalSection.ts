export interface SourceLink {
  label: string
  url: string
}

export interface TechnicalSection {
  id: string
  title: string
  paragraphs: string[]
  sources: SourceLink[]
}
