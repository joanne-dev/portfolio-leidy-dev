/**
 * CONTENT + MEDIA MANIFEST
 * All of the media paths below refer to files under /public.
 * Drop an image (.webp) and/or video (.mp4) with the exact name and the site will detect it automatically.
 * The missing-media fallback is intentional, so the portfolio remains publishable at every stage.
 */
export type WorkCategory = 'nfl' | 'vibra' | 'blaze'
export type Accent = 'mint' | 'violet' | 'sky' | 'coral' | 'amber' | 'pink' | 'blue' | 'teal' | 'red'

export interface WorkItem {
  id: string
  number: string
  title: string
  category: WorkCategory
  kind: string
  role: string
  accent: Accent
  short: string
  image: string
  video: string
  stack: string[]
  focus: string[]
  group?: 'featured' | 'quick'
  status?: 'demo-pending'
  gallery?: string[]
  // Add case-study details or exact personal contributions here when ready.
}

export const nflGames: WorkItem[] = [
  {
    id: 'rank-em-rush', number: '01', title: "Rank 'Em Rush", category: 'nfl', kind: 'Trivia / Ranking',
    role: 'Senior Full-Stack Game Engineer', accent: 'mint',
    short: 'Test your football IQ: get the rank order right before the clock runs out. Every drive starts with a play call (run, pass or deep shot) that sets the difficulty, and each correct ranking gains the yards that end the drive in a touchdown, a field goal or a punt.',
    image: '/media/nfl/rank-em-rush.webp', video: '/media/nfl/rank-em-rush.mp4',
    stack: ['React', 'Next.js', 'TypeScript', 'PixiJS'],
    focus: ['Interactive gameplay flows and reusable UI components', 'Frontend architecture and responsive implementation', 'Collaboration with design, product, and engineering teams'],
  },
  {
    id: 'shake-and-break', number: '02', title: 'Shake & Break', category: 'nfl', kind: 'Puzzle / Gameplay',
    role: 'Senior Full-Stack Game Engineer', accent: 'violet',
    short: 'The defense is closing in! Shake the defender and run the perfect route. A daily route-running puzzle: draw the receiver\'s path from the snap to the catch, reach each throwing window on the right count, and use the defenders to lose the Spy who shadows every move. A Training Camp teaches the rules one piece at a time.',
    image: '/media/nfl/shake-and-break.webp', video: '/media/nfl/shake-and-break.mp4',
    stack: ['React', 'Next.js', 'TypeScript', 'PixiJS'],
    focus: ['Interactive gameplay experiences', 'Reusable frontend patterns and visual implementation', 'Cross-functional delivery and performance-aware development'],
  },
  {
    id: 'before-the-snap', number: '03', title: 'Before the Snap', category: 'nfl', kind: 'Strategy / Prediction',
    role: 'Senior Full-Stack Game Engineer', accent: 'sky',
    short: 'Predict NFL outcomes on a 4×4 board. Place your tiles before kickoff and earn Fan Points for every hit. A new board every week, with team, quarter and multiplier tiles and a countdown to kickoff.',
    image: '/media/nfl/before-the-snap.webp', video: '/media/nfl/before-the-snap.mp4',
    stack: ['React', 'Next.js', 'TypeScript', 'APIs'],
    focus: ['Frontend interactions and game flows', 'Data and API integrations for sports experiences', 'Scalable, responsive UI implementation'],
  },
]

export const vibraGames: WorkItem[] = [
  {
    id: 'carnaval-alegria', number: '01', title: 'Carnaval Alegría', category: 'vibra', kind: 'Interactive Casino Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'coral', group: 'featured',
    short: 'A colorful interactive gaming experience developed for the web.',
    image: '/media/vibra/carnaval-alegria.webp', video: '/media/vibra/carnaval-alegria.mp4',
    stack: ['PixiJS', 'TypeScript', 'GSAP'],
    focus: ['Significant hands-on development contribution', 'Interactive frontend implementation', 'Shared game architecture and performance-focused engineering'],
  },
  {
    id: 'condorito', number: '07', title: 'Condorito', category: 'vibra', kind: 'Slot Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'amber', group: 'featured',
    short: "Latin America's most popular comic strip turned into a slot: a 6×4, 50-line game where Condorito and his friends bring free spins, animated features and wins of up to 10,030×.",
    image: '/media/vibra/condorito.webp', video: '/media/vibra/condorito.mp4',
    gallery: ['/media/vibra/condorito-02.webp', '/media/vibra/condorito-03.webp', '/media/vibra/condorito-04.webp', '/media/vibra/condorito-05.webp'],
    stack: ['PixiJS', 'TypeScript', 'Game Logic'],
    focus: ['Contributions to shared slot-game logic and libraries across projects', 'Reusable code and frontend game patterns', 'Game interface and visual presentation'],
  },
  {
    id: 'goleada-millonaria', number: '02', title: 'Goleada Millonaria', category: 'vibra', kind: 'Roulette / Interactive Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'pink', group: 'featured',
    short: 'Interactive roulette-style gameplay and animated web experiences.',
    image: '/media/vibra/goleada-millonaria.webp', video: '/media/vibra/goleada-millonaria.mp4',
    stack: ['PixiJS', 'TypeScript', 'Animations'],
    focus: ['Frontend gaming implementation', 'Interactive experiences and responsive UI', 'Collaboration on reusable frontend systems'],
  },
  {
    id: 'sic-bo', number: '03', title: 'Sic Bo', category: 'vibra', kind: 'Dice Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'blue', group: 'featured',
    short: 'Dice-based casino gameplay built for interactive web platforms.',
    image: '/media/vibra/sic-bo.webp', video: '/media/vibra/sic-bo.mp4',
    stack: ['PixiJS', 'TypeScript', 'Game Logic'],
    focus: ['Significant hands-on development contribution', 'Game logic and interactive frontend behavior', 'Shared systems used across casino gaming experiences'],
  },
  {
    id: 'copino', number: '04', title: 'Copiño', category: 'vibra', kind: 'Interactive Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'teal', group: 'featured',
    short: 'Interactive browser game developed with the Vibragaming team.',
    image: '/media/vibra/copino.webp', video: '/media/vibra/copino.mp4',
    stack: ['PixiJS', 'TypeScript', 'Game UI'],
    focus: ['Hands-on game development and interactive interface work', 'Reusable frontend and gaming patterns', 'Cross-functional game development and visual delivery'],
  },
  {
    id: 'blackjack', number: '05', title: 'Blackjack', category: 'vibra', kind: 'Card Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'mint', group: 'featured',
    short: 'Browser-based card game with player-facing interactions.',
    image: '/media/vibra/blackjack.webp', video: '/media/vibra/blackjack.mp4',
    stack: ['PixiJS', 'TypeScript', 'Game Logic'],
    focus: ['Game-flow implementation and frontend interactions', 'Shared UI and reusable logic', 'Implementation across interactive frontend features'],
  },
  {
    id: 'las-vegas-88', number: '06', title: 'Las Vegas 88', category: 'vibra', kind: 'Casino Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'violet', group: 'featured',
    short: 'Rich interactive casino experience for web players.',
    image: '/media/vibra/las-vegas-88.webp', video: '/media/vibra/las-vegas-88.mp4',
    stack: ['PixiJS', 'TypeScript', 'Interactive UI'],
    focus: ['Interactive gaming frontend development', 'Performance and reusable frontend patterns', 'Game development in a collaborative team environment'],
  },
  {
    id: 'mr-bullet', number: '08', title: 'Mr. Bullet', category: 'vibra', kind: 'Quick Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'coral', group: 'quick',
    short: 'A fast-paced interactive game from the quick-games collection.',
    image: '/media/vibra/mr-bullet.webp', video: '/media/vibra/mr-bullet.mp4',
    stack: ['PixiJS', 'TypeScript', 'Game Logic'],
    focus: ['Development of responsive game interactions', 'Gameplay and UI systems', 'Responsive, performance-aware game UI'],
  },
  {
    id: 'x-treme-juggler', number: '09', title: 'X-treme Juggler', category: 'vibra', kind: 'Quick Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'pink', group: 'quick',
    short: 'Interactive quick-game experience with animated feedback.',
    image: '/media/vibra/x-treme-juggler.webp', video: '/media/vibra/x-treme-juggler.mp4',
    stack: ['PixiJS', 'TypeScript', 'Game UI'],
    focus: ['Frontend implementation of interactive gameplay', 'Shared game components', 'Reusable frontend patterns for interactive games'],
  },
  {
    id: 'crash-game', number: '10', title: 'Crash Game', category: 'vibra', kind: 'Crash / Quick Game',
    role: 'Tech Lead & Senior Frontend Game Developer', accent: 'blue', group: 'quick',
    short: 'Fast-moving crash-style gameplay and responsive browser interactions.',
    image: '/media/vibra/crash-game.webp', video: '/media/vibra/crash-game.mp4',
    stack: ['PixiJS', 'TypeScript', 'Real-Time UI'],
    focus: ['Game state and interaction patterns', 'Fast visual feedback and browser performance', 'Responsive experiences and browser performance'],
  },
]

export const blazeShowcase: WorkItem[] = [
  {
    id: 'blaze-platform', number: '01', title: 'Gaming Platform', category: 'blaze', kind: 'Frontend Architecture',
    role: 'Senior Full-Stack Game Engineer / Tech Lead', accent: 'red',
    short: 'Modernization, reusable frontend systems and game-platform engineering.',
    image: '/media/blaze/blaze-platform.webp', video: '/media/blaze/blaze-platform.mp4',
    stack: ['Next.js', 'React', 'TypeScript', 'PixiJS'],
    focus: ['Technical leadership and ownership of frontend game development', 'Monorepos and microfrontend architecture', 'Modernization of legacy gaming applications'],
  },
  {
    id: 'blaze-gameplay', number: '02', title: 'Interactive Games', category: 'blaze', kind: 'Real-Time Experiences',
    role: 'Senior Full-Stack Game Engineer / Tech Lead', accent: 'teal',
    short: 'Interactive online gaming experiences with real-time data flows.',
    image: '/media/blaze/blaze-gameplay.webp', video: '/media/blaze/blaze-gameplay.mp4',
    stack: ['React', 'PixiJS', 'WebSockets', 'TypeScript'],
    focus: ['Real-time application experiences using WebSockets', 'Frontend performance and reusable code', 'Cross-functional technical decisions and delivery'],
  },
  {
    id: 'double', number: '03', title: 'Double', category: 'blaze', kind: 'Quick Game',
    role: 'Senior Full-Stack Game Engineer / Tech Lead', accent: 'pink',
    short: 'A Blaze game showcase focusing on player-facing gameplay and interaction.',
    image: '/media/blaze/double.webp', video: '/media/blaze/double.mp4',
    stack: ['React', 'Next.js', 'TypeScript', 'Game UI'],
    focus: ['Gaming frontend features and interaction flows', 'Engineering within the Blaze platform ecosystem', 'Technical collaboration on interactive gaming features'],
  },
  {
    id: 'multicap', number: '04', title: 'MultiCap / Raffles', category: 'blaze', kind: 'Raffles Platform / Full-Stack',
    role: 'Senior Full-Stack Engineer', accent: 'amber',
    short: 'Raffles platform combining product frontend, server-side rendering, and backend services.',
    image: '/media/blaze/multicap.webp', video: '/media/blaze/multicap.mp4',
    gallery: ['/media/blaze/multicap-02.webp', '/media/blaze/multicap-03.webp', '/media/blaze/multicap-04.webp', '/media/blaze/multicap-05.webp'],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    focus: ['Raffles and winner experiences built across the application stack', 'Frontend and backend services, including SSR', 'Maintainable product architecture and cross-functional delivery'],
  },
]

/**
 * ZÜK: Lost on Earth, personal project (public/media/zuk/).
 * Screenshots are PNG on purpose: lossless keeps the pixel art crisp. Missing files are hidden.
 * Drop `zuk-gameplay.mp4` in the folder and the main screen switches from the cover to the video.
 */
export interface ZukShot {
  src: string
  caption: string
}

export const zukProject = {
  title: 'ZÜK: Lost on Earth',
  status: 'IN DEVELOPMENT · CHAPTER 1 OF 5',
  short:
    'A cinematic pixel-art adventure platformer that I design and build on my own. Zük, a curious and slightly unsettling alien, crash-lands in a forest at night and has to recover his scattered belongings before humans find him.',
  role: 'Solo developer: game design, narrative, engineering and procedural art',
  cover: '/media/zuk/zuk-cover.png',
  video: '/media/zuk/zuk-gameplay.mp4',
  walkSprite: '/media/zuk/zuk-walk-strip.png',
  screenshots: [
    { src: '/media/zuk/zuk-01.png', caption: 'Waking up next to the wrecked ship' },
    { src: '/media/zuk/zuk-02.png', caption: 'Ancient ruins and a strangely familiar statue' },
    { src: '/media/zuk/zuk-03.png', caption: 'Timed arc hazards from the ship conduits' },
    { src: '/media/zuk/zuk-04.png', caption: 'The cliff top, guarding the wrist device' },
    { src: '/media/zuk/zuk-05.png', caption: 'Inspecting an abandoned human campsite' },
    { src: '/media/zuk/zuk-06.png', caption: 'Thorny plants: Earth plants have teeth' },
  ] satisfies ZukShot[],
  stats: [
    { value: '60 Hz', label: 'Fixed-step physics simulation' },
    { value: '59', label: 'Frames from a code-driven rig' },
    { value: '169', label: 'Automated tests, 91% branch coverage' },
    { value: '100%', label: 'Original art and audio, made with code' },
  ],
  highlights: [
    'Game and player rules modeled as XState state machines, with renderer-free logic tested in Node',
    'Swept-AABB tile collision, coyote time, jump buffering and a bounded look-ahead camera',
    'Procedural pixel art: an inverse-kinematics rig for Zük, autotiled tiles, 7 parallax layers and a bitmap font',
    'Playwright smoke tests drive the real keyboard pipeline from boot to level completion',
  ],
  stack: ['PixiJS 8', 'XState 5', 'TypeScript', 'Vite', 'Vitest', 'Playwright', 'Web Audio'],
  /** Five-chapter campaign from the game design docs; only Chapter I is being built so far. */
  campaign: [
    { numeral: 'I', title: 'The Crash Site', state: 'building' },
    { numeral: 'II', title: 'Hostile Civilization', state: 'locked' },
    { numeral: 'III', title: 'The Captives', state: 'locked' },
    { numeral: 'IV', title: 'The Ancestors', state: 'locked' },
    { numeral: 'V', title: 'The Architecture of Reality', state: 'locked' },
  ] satisfies { numeral: string; title: string; state: 'building' | 'locked' }[],
}

/** Drawings from instagram.com/leidyjoanne_art for the "Realistic Art" card (public/media/art/, 480×600 crops). */
export const artPieces = [
  { src: '/media/art/art-01.webp', alt: 'Realistic black-and-white drawing of a singer holding a microphone' },
  { src: '/media/art/art-02.webp', alt: 'Grayscale portrait with golden eyes and a glowing golden flower' },
  { src: '/media/art/art-03.webp', alt: 'Warm-toned portrait in profile with expressive, painterly strokes' },
  { src: '/media/art/art-04.webp', alt: 'Dark monochrome portrait of a woman with straight black hair' },
  { src: '/media/art/art-05.webp', alt: 'Colorful portrait of a woman with long red hair' },
  { src: '/media/art/art-06.webp', alt: 'Fan art of a grinning shinigami character under a red moon' },
]

/** Tech stack per company, from the CV (CV_LeidyCVSRGAMEdev.pdf). Shown in each company's section. */
export const companyStacks = {
  nfl: ['React', 'Next.js', 'TypeScript', 'PixiJS', 'React Pixi', 'React Native', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Node.js', 'NestJS', 'PostgreSQL', 'Jest', 'React Testing Library', 'Playwright', 'TDD', 'SDD', 'Git / GitHub', 'API Integration', 'AI-assisted development'],
  vibra: ['PixiJS', 'GSAP', 'TypeScript', 'Spine', 'XState', 'Next.js', 'React', 'Vue', 'Pinia', 'Zustand', 'Redux', 'Vite', 'Tailwind CSS', 'WebSockets', 'AWS', 'Git', 'Adobe Animate'],
  blaze: ['React', 'Next.js', 'PixiJS', 'WebSockets', 'TypeScript', 'Vue', 'Pinia', 'Zustand', 'Redux', 'XState', 'GSAP', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'AWS', 'Git', 'AI-assisted development'],
}

export const links = {
  email: 'leidyjoanne86@gmail.com',
  linkedin: 'https://www.linkedin.com/in/leidy-rodriguez-fullstack/',
  instagram: 'https://www.instagram.com/leidyjoanne_art',
  vibraVideos: 'https://drive.google.com/drive/folders/1ocSJog4fAAc01KW_WL1yw1EemiaSTi5K?usp=sharing',
  nflVideos: 'https://drive.google.com/drive/folders/1sTwmwAQ9tWNMfdO90e0aDeyo9Po661yn?usp=sharing',
  vibraDemos: 'https://vibrags.com/games/',
}

/** Hero background reel: lightweight thumbnails in /public/landing/reel (560×350). */
export const heroReel: string[][] = [
  ['rank-em-rush', 'carnaval-alegria', 'blaze-platform', 'sic-bo', 'zuk', 'x-treme-juggler'],
  ['goleada-millonaria', 'double', 'condorito', 'shake-and-break', 'las-vegas-88', 'crash-game'],
  ['before-the-snap', 'copino', 'multicap', 'mr-bullet', 'blackjack', 'primetime-center'],
].map(row => row.map(id => `/landing/reel/${id}.webp`))

export type StoryChapter = { level: string; years: string; title: string; place: string; text: string; stat?: string }

/** "Now playing" story cards in the hero, from the CV. */
export const devStory: StoryChapter[] = [
  {
    level: 'PRESS START', years: '2015-2020', title: 'The origin story',
    place: 'Universidad Antonio Nariño',
    text: 'I studied Systems & Computing Engineering in Bogotá and graduated cum laude, already writing code for real products.',
    stat: 'CUM LAUDE',
  },
  {
    level: 'LEVEL 01', years: '2019-2021', title: 'Banking on code',
    place: 'Banco de Bogotá',
    text: 'Full-stack work on credit products: microservices, lambdas and design patterns that improved the user flow and grew credit sales.',
  },
  {
    level: 'LEVEL 02', years: '2021-2022', title: 'Product power-up',
    place: 'Serempre',
    text: 'Full-stack developer on Tapit and MyCooler for AB InBev: SSO, e-commerce and a microservices refactor that made the apps faster.',
  },
  {
    level: 'LEVEL 03', years: '2022-2024', title: 'Entering the arcade',
    place: 'Vibragaming',
    text: 'Tech lead on casino games built with Vue.js, React Pixi and Next.js, with our own design system and XState game logic.',
    stat: 'LOAD TIME 90s → 5s',
  },
  {
    level: 'LEVEL 04', years: '2024-2026', title: 'Playing at scale',
    place: 'Blaze',
    text: 'Code owner of games on the flagship platform: real-time WebSocket games, monorepos, microfrontends and a migration to Next.js RSC.',
  },
  {
    level: 'LEVEL 05', years: '2026', title: 'Game day',
    place: 'ustwo · NFL',
    text: 'Senior full-stack game engineer on NFL web mini-games, combining live NFL data with AI-native workflows like Harness Engineering and SDD.',
  },
  {
    level: 'NEXT LEVEL', years: 'NOW', title: 'Still leveling up',
    place: 'AI-native engineering + ZÜK',
    text: "I'm doing a master's in AI-native software engineering and building ZÜK, my own pixel-art game, in my spare time.",
  },
]
