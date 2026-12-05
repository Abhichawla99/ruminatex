export interface PortfolioItem {
  id: string
  title: string
  client: string
  category: 'Brand Film' | 'Commercial' | 'Short Film' | 'Fashion' | 'Social Content' | 'Product Launch'
  youtubeId: string
  description: string
  featured: boolean
  tags: string[]
  /** From the YouTube watch page ("uploadDate"). VideoObject schema needs it. */
  uploadDate?: string
  /** From the YouTube watch page ("lengthSeconds"). */
  durationSeconds?: number
  /**
   * 'client' only once Abhi confirms it was paid client work. Pages call a film client work only when this says so.
   * Abhi, 2026-12-05: every film here is the studio's own work, none commissioned. So a film made for a real
   * brand is 'spec' (pages add "not commissioned by" the brand) and a film with no real brand in it is 'original'.
   */
  kind?: 'client' | 'spec' | 'original'
  /** Self-hosted still, cropped clean of tool watermarks. Used instead of the YouTube thumbnail. */
  poster?: string
  /** Short silent loop cut from the film, played on hover in the work grid. */
  preview?: string
  /** Self-hosted film file. When set, the site plays it in its own player instead of the YouTube embed. */
  film?: string
  /** A 9:16 film published as a YouTube Short. The player opens tall and the link points at the Short. */
  vertical?: boolean
}

export const kindLabel = { client: 'Client work', spec: 'Spec work', original: 'Original film' } as const

/** The sentence a page prints beside a spec film, so a real brand's name never reads as a client. */
export function specNote(item: PortfolioItem): string | null {
  return item.kind === 'spec' ? `Spec work, not commissioned by ${item.client}.` : null
}

/** Order is the display order, best first. The first featured film leads the homepage. */
export const portfolioItems: PortfolioItem[] = [
  {
    id: '5',
    title: 'Fizz: The Mariachi Heist',
    client: 'Fizz',
    category: 'Commercial',
    youtubeId: 'YvX_bCxhjDU',
    description:
      'A heist comedy set in an opera house during a mariachi show, made for Fizz, a soda invented for Runway\'s Big Ad Contest.',
    featured: true,
    tags: ['Commercial', 'Comedy', 'Beverage'],
    uploadDate: '2026-12-02T23:44:03-08:00',
    durationSeconds: 59,
    kind: 'original',
    poster: '/work/fizz.jpg',
    preview: '/work/fizz-preview.mp4',
    film: '/films/fizz.mp4',
  },
  {
    id: '7',
    title: 'Maker\'s Mark: For Special Occasions',
    client: 'Maker\'s Mark',
    category: 'Commercial',
    youtubeId: 'bvfF69WQCIM',
    description:
      'A wedding at a red barn, an older couple at a table outside it, and the bottle of Maker\'s Mark kept for special occasions.',
    featured: true,
    tags: ['Commercial', 'Spirits', 'Emotional'],
    uploadDate: '2026-12-02T23:46:17-08:00',
    durationSeconds: 32,
    kind: 'spec',
    poster: '/work/makers-mark.jpg',
    preview: '/work/makers-mark-preview.mp4',
  },
  {
    id: '6',
    title: 'The Last Resort',
    client: 'Ruminate X',
    category: 'Short Film',
    youtubeId: 'hjz5Xq7hJgE',
    description:
      'A trailer for an original action film. A city burns, the government falls, and one man opens a crate holding a 40-year secret.',
    featured: true,
    tags: ['Trailer', 'Action', 'Cinematic'],
    uploadDate: '2026-12-02T23:45:34-08:00',
    durationSeconds: 110,
    kind: 'original',
    poster: '/work/last-resort.jpg',
    preview: '/work/last-resort-preview.mp4',
    film: '/films/last-resort.mp4',
  },
  {
    id: '8',
    title: 'Folks HR: The Paper Monster',
    client: 'Folks HR',
    category: 'Commercial',
    youtubeId: 'DA2rza0DK-0',
    description:
      'An HR manager is chased down the office hallway by a monster made of leave requests and paperwork, until she books a demo.',
    featured: true,
    tags: ['Commercial', 'SaaS', 'B2B'],
    uploadDate: '2026-12-02T23:47:40-08:00',
    durationSeconds: 37,
    kind: 'spec',
    poster: '/work/folks-hr.jpg',
    preview: '/work/folks-hr-preview.mp4',
    film: '/films/folks-hr.mp4',
  },
  {
    id: '9',
    title: 'The Morning Before',
    client: 'Ruminate X',
    category: 'Short Film',
    youtubeId: '-1rQJTCJBoA',
    description: 'A vertical concept film. A couple run hand in hand across a hillside meadow.',
    featured: false,
    tags: ['Concept', 'Vertical', 'Lifestyle'],
    uploadDate: '2026-12-04T11:08:02-08:00',
    durationSeconds: 39,
    kind: 'original',
    poster: '/work/morning-before.jpg',
    vertical: true,
  },
  {
    id: '1',
    title: 'Calgary Stampede 2026',
    client: 'Calgary Stampede',
    category: 'Brand Film',
    youtubeId: 'd-s9SxA4Klk',
    description: 'An AI short film celebrating gratitude for everyone who makes the Calgary Stampede possible.',
    featured: true,
    tags: ['Brand Film', 'Cinematic', 'Cultural'],
    uploadDate: '2026-03-07T15:54:09-08:00',
    durationSeconds: 56,
    kind: 'spec',
  },
  {
    id: '3',
    title: 'Keen Footwear: Spec Ad',
    client: 'Keen Footwear',
    category: 'Commercial',
    youtubeId: 'Zytga7zsShI',
    description: 'A cinematic spec commercial for Keen Footwear: bold visuals, outdoor soul.',
    featured: false,
    tags: ['Commercial', 'Footwear', 'Outdoor'],
    uploadDate: '2026-03-07T18:12:19-08:00',
    durationSeconds: 32,
    kind: 'spec',
  },
  {
    id: '2',
    title: 'The Love of Trail Running',
    client: 'Ruminate X',
    category: 'Brand Film',
    youtubeId: 'LYA3Do3KEN0',
    description: 'A cinematic AI short film capturing the raw passion and beauty of trail running.',
    featured: false,
    tags: ['Brand Film', 'Lifestyle', 'AI Production'],
    uploadDate: '2026-03-07T18:10:07-08:00',
    durationSeconds: 96,
    kind: 'original',
  },
  {
    id: '4',
    title: 'Keen Hiking Shoes',
    client: 'Keen Footwear',
    category: 'Social Content',
    youtubeId: 'zJgXuxFGU0U',
    description: 'Scroll-stopping AI short film for Keen Hiking Shoes, built for the trail.',
    featured: false,
    tags: ['Social Content', 'Footwear', 'Short Film'],
    uploadDate: '2026-03-07T18:14:37-08:00',
    durationSeconds: 42,
    kind: 'spec',
    vertical: true,
  },
]

/** Clean poster if we have one, otherwise the YouTube thumbnail. */
export function getPoster(item: PortfolioItem): string {
  return item.poster ?? getYoutubeThumbnail(item.youtubeId)
}

export function formatRuntime(seconds?: number): string | null {
  if (!seconds) return null
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export function getYoutubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
}

export function getYoutubeUrl(videoId: string, isShort = false): string {
  if (isShort) return `https://youtube.com/shorts/${videoId}`
  return `https://www.youtube.com/watch?v=${videoId}`
}

export function getVideoUrl(item: PortfolioItem): string {
  if (item.vertical) return `https://youtube.com/shorts/${item.youtubeId}`
  return `https://www.youtube.com/watch?v=${item.youtubeId}`
}

export const portfolioCategories = [
  'All',
  'Brand Film',
  'Commercial',
  'Short Film',
  'Fashion',
  'Social Content',
  'Product Launch',
] as const
