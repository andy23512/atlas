export interface RoadmapLink {
  label: string
  url: string
}

/** One block of the detail panel: an optional heading, then paragraphs and/or bullets. */
export interface RoadmapDetail {
  heading?: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface RoadmapItem {
  title: string
  description: string
  /** Short aside shown next to the title, e.g. a suggested WPM range. */
  note?: string
  links?: RoadmapLink[]
  /** Extra content shown in the side panel; items without it are not clickable. */
  details?: RoadmapDetail[]
}

export interface RoadmapSection {
  title: string
  description: string
  items: RoadmapItem[]
}
