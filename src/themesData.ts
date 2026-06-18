export type Category =
  | 'Events & Seasons'
  | 'Interior Design Styles'
  | 'Location'
  | 'Visual Accents'

export interface ThemeEntry {
  id: string
  lines: string[]
  image?: string
  special?: boolean
  category?: Category
}

export const categories: Array<'All' | Category> = [
  'All',
  'Events & Seasons',
  'Interior Design Styles',
  'Location',
  'Visual Accents',
]

export const themes: ThemeEntry[] = [
  { id: 'ai-auto', lines: ['AI Auto', '(Default)'], special: true },
  { id: '4th-of-july', lines: ['4th of July'], image: '/themes/4th-of-july.jpg', category: 'Events & Seasons' },
  { id: 'abstract', lines: ['Abstract'], image: '/themes/abstract.jpg', category: 'Visual Accents' },
  { id: 'autumn', lines: ['Autumn'], image: '/themes/autumn.jpg', category: 'Events & Seasons' },
  { id: 'back-to-school', lines: ['Back to', 'School'], image: '/themes/back-to-school.jpg', category: 'Events & Seasons' },
  { id: 'backyard', lines: ['Backyard'], image: '/themes/backyard.jpg', category: 'Location' },
  { id: 'beach', lines: ['Beach'], image: '/themes/beach.jpg', category: 'Location' },
  { id: 'bohemian-style-interior', lines: ['Bohemian', 'Style Interior'], image: '/themes/bohemian-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'botanical-arrangement', lines: ['Botanical', 'Arrangement'], image: '/themes/botanical-arrangement.jpg', category: 'Visual Accents' },
  { id: 'christmas-indoor', lines: ['Christmas', '(indoor)'], image: '/themes/christmas-indoor.jpg', category: 'Events & Seasons' },
  { id: 'christmas-outdoor', lines: ['Christmas', '(outdoor)'], image: '/themes/christmas-outdoor.jpg', category: 'Events & Seasons' },
  { id: 'city', lines: ['City'], image: '/themes/city.jpg', category: 'Location' },
  { id: 'coastal-style-interior', lines: ['Coastal', 'Style Interior'], image: '/themes/coastal-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'contemporary-style-interior', lines: ['Contemporary', 'Style Interior'], image: '/themes/contemporary-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'cottagecore-style-interior', lines: ['Cottagecore', 'Style Interior'], image: '/themes/cottagecore-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'deep-forest', lines: ['Deep Forest'], image: '/themes/deep-forest.jpg', category: 'Location' },
  { id: 'diwali', lines: ['Diwali'], image: '/themes/diwali.jpg', category: 'Events & Seasons' },
  { id: 'easter', lines: ['Easter'], image: '/themes/easter.jpg', category: 'Events & Seasons' },
  { id: 'eid', lines: ['Eid'], image: '/themes/eid.jpg', category: 'Events & Seasons' },
  { id: 'elegant-floral-drapery', lines: ['Elegant Floral', 'Drapery'], image: '/themes/elegant-floral-drapery.jpg', category: 'Visual Accents' },
  { id: 'flowers', lines: ['Flowers'], image: '/themes/flowers.jpg', category: 'Visual Accents' },
  { id: 'game-day', lines: ['Game Day'], image: '/themes/game-day.jpg', category: 'Events & Seasons' },
  { id: 'garden', lines: ['Garden'], image: '/themes/garden.jpg', category: 'Location' },
  { id: 'gifts-and-party-decor', lines: ['Gifts and', 'Party Decor'], image: '/themes/gifts-and-party-decor.jpg', category: 'Events & Seasons' },
  { id: 'graduation', lines: ['Graduation'], image: '/themes/graduation.jpg', category: 'Events & Seasons' },
  { id: 'halloween', lines: ['Halloween'], image: '/themes/halloween.jpg', category: 'Events & Seasons' },
  { id: 'holi', lines: ['Holi'], image: '/themes/holi.jpg', category: 'Events & Seasons' },
  { id: 'industrial-style-interior', lines: ['Industrial', 'Style Interior'], image: '/themes/industrial-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'kwanzaa', lines: ['Kwanzaa'], image: '/themes/kwanzaa.jpg', category: 'Events & Seasons' },
  { id: 'liquid-splash', lines: ['Liquid Splash'], image: '/themes/liquid-splash.jpg', category: 'Visual Accents' },
  { id: 'metallic', lines: ['Metallic'], image: '/themes/metallic.jpg', category: 'Visual Accents' },
  { id: 'midcentury-modern-style-interior', lines: ['Midcentury Modern', 'Style Interior'], image: '/themes/midcentury-modern-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'minimalist-style-interior', lines: ['Minimalist', 'Style Interior'], image: '/themes/minimalist-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'modern-style-interior', lines: ['Modern', 'Style Interior'], image: '/themes/modern-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'mountain', lines: ['Mountain'], image: '/themes/mountain.jpg', category: 'Location' },
  { id: 'neon', lines: ['Neon'], image: '/themes/neon.jpg', category: 'Visual Accents' },
  { id: 'new-years', lines: ["New Year's"], image: '/themes/new-years.jpg', category: 'Events & Seasons' },
  { id: 'rocky-landscape', lines: ['Rocky', 'Landscape'], image: '/themes/rocky-landscape.jpg', category: 'Location' },
  { id: 'rustic-style-interior', lines: ['Rustic Style', 'Interior'], image: '/themes/rustic-style-interior.jpg', category: 'Interior Design Styles' },
  { id: 'sci-fi', lines: ['Sci-Fi'], image: '/themes/sci-fi.jpg', category: 'Visual Accents' },
  { id: 'simple-gradient-background', lines: ['Simple Gradient', 'Background'], image: '/themes/simple-gradient-background.jpg', category: 'Visual Accents' },
  { id: 'skate-park', lines: ['Skate Park'], image: '/themes/skate-park.jpg', category: 'Location' },
  { id: 'spa', lines: ['Spa'], image: '/themes/spa.jpg', category: 'Visual Accents' },
  { id: 'spring', lines: ['Spring'], image: '/themes/spring.jpg', category: 'Events & Seasons' },
  { id: 'summer', lines: ['Summer'], image: '/themes/summer.jpg', category: 'Events & Seasons' },
  { id: 'summer-beauty-haul', lines: ['Summer', 'Beauty Haul'], image: '/themes/summer-beauty-haul.jpg', category: 'Events & Seasons' },
  { id: 'thanksgiving', lines: ['Thanksgiving'], image: '/themes/thanksgiving.jpg', category: 'Events & Seasons' },
  { id: 'valentines-day', lines: ["Valentine's", 'Day'], image: '/themes/valentines-day.jpg', category: 'Events & Seasons' },
  { id: 'wedding', lines: ['Wedding'], image: '/themes/wedding.jpg', category: 'Events & Seasons' },
  { id: 'winter', lines: ['Winter'], image: '/themes/winter.jpg', category: 'Events & Seasons' },
]
