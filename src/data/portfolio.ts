/**
 * CONTENT + MEDIA MANIFEST
 * All of the media paths below refer to files under /public.
 * Drop an image (.webp) and/or video (.mp4) with the exact name and the site will detect it automatically.
 * The missing-media fallback is intentional, so the portfolio remains publishable at every stage.
 */
export type WorkCategory = 'nfl' | 'vibra' | 'blaze'
export type Accent = 'mint' | 'violet' | 'sky' | 'coral' | 'amber' | 'pink' | 'blue' | 'teal' | 'red'
export type SharedSystemId = 'slot-engine' | 'quick-games'

/**
 * One project card. The case-study modal shows the fields in this order:
 * company · kind, title, short (overview), role, contributions, highlights, shared system, stack.
 * Only list technologies and work that are confirmed for that specific project.
 */
export interface WorkItem {
  id: string
  number: string
  title: string
  category: WorkCategory
  /** Overrides the company label taken from the category (see `categoryCompany`). */
  company?: string
  /** Project category, shown on the card and in the modal. */
  kind: string
  role: string
  accent: Accent
  /** Overview: what the game or platform is, in one or two sentences. */
  short: string
  /** My individual engineering work on the project (3–6 items). */
  contributions: string[]
  /** Short engineering themes, shown as compact chips. */
  highlights: string[]
  /** Technologies confirmed for this project. */
  stack: string[]
  /** Reusable architecture the project is built on, described once in `sharedSystems`. */
  sharedSystem?: SharedSystemId
  image: string
  video: string
  group?: 'featured' | 'quick'
  status?: 'demo-pending'
  gallery?: string[]
}

export const categoryCompany: Record<WorkCategory, string> = {
  nfl: 'ustwo × NFL',
  vibra: 'Vibragaming',
  blaze: 'Blaze',
}

/**
 * Shared libraries at Vibragaming. They are architecture, not games: each game card that uses one
 * shows this summary plus the other games built on it.
 */
export const sharedSystems: Record<SharedSystemId, { name: string; summary: string }> = {
  'slot-engine': {
    name: 'Shared Slot Engine',
    summary: 'I designed and developed reusable slot functionality for a shared library, so common business and gameplay logic is written once and each game keeps its own assets, animations and sound. Built with PixiJS, with Spine and Adobe Animate animation workflows.',
  },
  'quick-games': {
    name: 'Quick-Game Library',
    summary: 'I developed reusable business and gameplay logic for a shared quick-game library: the same crash-style mechanics run several games, each with its own visual theme and Spine animations.',
  },
}

const nflStack = ['React', 'Next.js', 'TypeScript', 'PixiJS', 'Node.js', 'Strapi', 'PostgreSQL', 'REST APIs']

export const nflGames: WorkItem[] = [
  {
    id: 'rank-em-rush', number: '01', title: "Rank 'Em Rush", category: 'nfl', kind: 'Trivia / Ranking',
    role: 'Senior Full-Stack Game Engineer', accent: 'mint',
    short: 'Test your football IQ: get the rank order right before the clock runs out. Every drive starts with a play call (run, pass or deep shot) that sets the difficulty, and each correct ranking gains the yards that end the drive in a touchdown, a field goal or a punt.',
    contributions: [
      'Implemented the interactive ranking mechanics and game-state flow with React, Next.js, TypeScript and PixiJS.',
      'Developed the gameplay animations, screen transitions and answer feedback across each drive.',
      'Implemented point tracking during play and the backend logic that persists player scores, built on Node.js, Strapi and PostgreSQL.',
      'Built responsive, reusable UI components from Figma designs, working closely with designers on visual accuracy.',
    ],
    highlights: ['Ranking mechanics', 'Gameplay transitions', 'Animations & feedback', 'Point tracking', 'Score persistence'],
    image: '/media/nfl/rank-em-rush.webp', video: '/media/nfl/rank-em-rush.mp4',
    stack: nflStack,
  },
  {
    id: 'shake-and-break', number: '02', title: 'Shake & Break', category: 'nfl', kind: 'Puzzle / Gameplay',
    role: 'Senior Full-Stack Game Engineer', accent: 'violet',
    short: 'The defense is closing in! Shake the defender and run the perfect route. A daily route-running puzzle: draw the receiver\'s path from the snap to the catch, reach each throwing window on the right count, and use the defenders to lose the Spy who shadows every move. A Training Camp teaches the rules one piece at a time.',
    contributions: [
      'Implemented the interactive route-running gameplay and its animations with React, Next.js, TypeScript and PixiJS.',
      'Managed frontend game state for the puzzle flow and player interactions.',
      'Translated Figma designs into responsive, production-ready interactions, collaborating with designers on interaction quality.',
      'Integrated scoring with the backend services that record player points (Node.js, Strapi, PostgreSQL).',
    ],
    highlights: ['Gameplay animations', 'Frontend state management', 'Responsive interactions', 'Scoring integration', 'Figma to code'],
    image: '/media/nfl/shake-and-break.webp', video: '/media/nfl/shake-and-break.mp4',
    stack: nflStack,
  },
  {
    id: 'before-the-snap', number: '03', title: 'Before the Snap', category: 'nfl', kind: 'Strategy / Prediction',
    role: 'Senior Full-Stack Game Engineer', accent: 'sky',
    short: 'Predict NFL outcomes on a 4×4 board. Place your tiles before kickoff and earn Fan Points for every hit. A new board every week, with team, quarter and multiplier tiles and a countdown to kickoff.',
    contributions: [
      'Implemented the interactive 4×4 prediction board and tile-placement flow with React, Next.js and TypeScript.',
      'Developed the visual feedback and transitions that respond to each player decision on the board.',
      'Integrated the game with backend services to award and persist Fan Points, working with Node.js, Strapi and PostgreSQL.',
      'Integrated REST APIs for gameplay data and player progress, and built reusable frontend components.',
    ],
    highlights: ['Strategy gameplay', 'Visual feedback', 'Transitions', 'API integration', 'Points integration'],
    image: '/media/nfl/before-the-snap.webp', video: '/media/nfl/before-the-snap.mp4',
    stack: nflStack,
  },
]

const vibraRole = 'Senior Game Developer / Technical Lead'

export const vibraGames: WorkItem[] = [
  {
    id: 'carnaval-alegria', number: '01', title: 'Carnaval Alegría', category: 'vibra', kind: 'Slot Game',
    role: vibraRole, accent: 'coral', group: 'featured', sharedSystem: 'slot-engine',
    short: 'A carnival-parade slot full of dancers, music and color: 5×3 reels, 25 lines, an applause meter and wins of up to 4,000×.',
    contributions: [
      'Implemented the reel progression animations and the visual feedback that accompanies each spin.',
      'Developed the applause animations and synchronized their audio with reel progression.',
      'Built the confetti effects, win celebrations and reward animations.',
      'Integrated the game-specific sound effects, visual assets and animations.',
      'Contributed reusable slot functionality to the shared slot library, also used by Las Vegas 88 and Condorito.',
    ],
    highlights: ['Reel animations', 'Audio synchronization', 'Animation sequencing', 'Win celebrations', 'Asset integration'],
    image: '/media/vibra/carnaval-alegria.webp', video: '/media/vibra/carnaval-alegria.mp4',
    stack: ['PixiJS', 'TypeScript', 'GSAP'],
  },
  {
    id: 'condorito', number: '07', title: 'Condorito', category: 'vibra', kind: 'Slot Game',
    role: vibraRole, accent: 'amber', group: 'featured', sharedSystem: 'slot-engine',
    short: "Latin America's most popular comic strip turned into a slot: a 6×4, 50-line game where Condorito and his friends bring free spins, animated features and wins of up to 10,030×.",
    contributions: [
      'Built the game on the shared slot engine, reusing its common business and gameplay logic.',
      "Integrated Condorito's game-specific visual assets, animations and sound effects.",
      'Implemented custom animation sequences on top of the shared mechanics, keeping the comic-strip identity separate from engine code.',
    ],
    highlights: ['Shared slot architecture', 'Game-specific assets', 'Custom animations', 'Reusable game logic'],
    image: '/media/vibra/condorito.webp', video: '/media/vibra/condorito.mp4',
    gallery: ['/media/vibra/condorito-02.webp', '/media/vibra/condorito-03.webp', '/media/vibra/condorito-04.webp', '/media/vibra/condorito-05.webp'],
    stack: ['PixiJS', 'TypeScript'],
  },
  {
    id: 'goleada-millonaria', number: '02', title: 'Goleada Millonaria', category: 'vibra', kind: 'Football / Casino Game',
    role: vibraRole, accent: 'pink', group: 'featured',
    short: 'A football-themed casino game with player selection and team assignment. The same game serves several casino operators, each with its own team jerseys and branded assets.',
    contributions: [
      'Implemented the game loading experience and the Play button interactions with their gameplay logic.',
      'Developed player selection and team assignment.',
      'Built multi-brand customization driven by reusable configurations, so one game swaps team jerseys and branded assets for each casino operator.',
      'Integrated the visual assets and interactive elements into a responsive UI.',
    ],
    highlights: ['Gameplay initialization', 'Player selection', 'Multi-brand customization', 'Reusable configurations', 'Asset management', 'Responsive UI'],
    image: '/media/vibra/goleada-millonaria.webp', video: '/media/vibra/goleada-millonaria.mp4',
    stack: ['PixiJS', 'TypeScript'],
  },
  {
    id: 'sic-bo', number: '03', title: 'Sic Bo', category: 'vibra', kind: 'Dice Game',
    role: vibraRole, accent: 'blue', group: 'featured',
    short: 'A browser version of the classic three-dice casino game, opening with an animated dragon sequence.',
    contributions: [
      'Developed the dice gameplay logic.',
      'Implemented the dice animations and the visual transitions around each roll.',
      'Integrated the animated dragon sequence that plays when the game starts.',
      'Managed asset loading and game initialization, and integrated the visual assets and gameplay animations.',
    ],
    highlights: ['Dice logic', 'Animation sequencing', 'Asset loading', 'Game initialization', 'Interactive visual effects'],
    image: '/media/vibra/sic-bo.webp', video: '/media/vibra/sic-bo.mp4',
    stack: ['PixiJS', 'TypeScript'],
  },
  {
    id: 'copino', number: '04', title: 'Copiño', category: 'vibra', kind: 'Interactive Casino Game',
    role: vibraRole, accent: 'teal', group: 'featured',
    short: 'A crash game set in a Brazilian beach bar: players place a bet and cash out while Copiño drinks his way up the multiplier.',
    contributions: [
      "Developed the game's backend functionality.",
      'Implemented WebSocket connections for real-time communication between the game and the server.',
      'Integrated the Spine animation assets.',
      'Implemented state-driven transitions and animations, so every change in game state plays its matching visual sequence.',
    ],
    highlights: ['Backend integration', 'WebSockets', 'Real-time state sync', 'Spine animations', 'State-driven transitions'],
    image: '/media/vibra/copino.webp', video: '/media/vibra/copino.mp4',
    stack: ['PixiJS', 'TypeScript', 'WebSockets', 'Spine'],
  },
  {
    id: 'blackjack', number: '05', title: 'Blackjack', category: 'vibra', kind: 'Card Game',
    role: vibraRole, accent: 'mint', group: 'featured',
    short: 'A browser version of the classic casino card game, played against the dealer.',
    contributions: [
      'Implemented the gameplay business logic.',
      "Connected player interactions with the game's functional rules.",
      'Integrated the visual assets and game resources.',
      'Contributed to the interactive frontend behavior and reusable game components.',
    ],
    highlights: ['Business logic', 'Game rules', 'Asset integration', 'Gameplay interactions', 'Reusable components'],
    image: '/media/vibra/blackjack.webp', video: '/media/vibra/blackjack.mp4',
    stack: ['PixiJS', 'TypeScript'],
  },
  {
    id: 'las-vegas-88', number: '06', title: 'Las Vegas 88', category: 'vibra', kind: 'Slot Game',
    role: vibraRole, accent: 'violet', group: 'featured', sharedSystem: 'slot-engine',
    short: 'A Las Vegas-themed slot on a 5×3, 20-line grid, with neon lights, free spins and multipliers.',
    contributions: [
      "Reused the shared slot engine's business and gameplay logic instead of duplicating it for a new game.",
      'Integrated the game-specific visual assets and sound effects behind its neon Las Vegas theme.',
      "Implemented customized animation sequences for the game's presentation.",
    ],
    highlights: ['Shared slot logic reuse', 'Asset integration', 'Custom animation sequences'],
    image: '/media/vibra/las-vegas-88.webp', video: '/media/vibra/las-vegas-88.mp4',
    stack: ['PixiJS', 'TypeScript'],
  },
  {
    id: 'mr-bullet', number: '08', title: 'Mr. Bullet', category: 'vibra', kind: 'Quick Game',
    role: vibraRole, accent: 'coral', group: 'quick', sharedSystem: 'quick-games',
    short: 'A crash-style quick game in which the multiplier climbs as Mr. Bullet flies across the sky. Players can run two bets at once, with autoplay and auto cash-out.',
    contributions: [
      "Implemented Mr. Bullet's game-specific frontend interactions on top of the shared quick-game library.",
      'Integrated the Spine animations and assets for the flying character.',
      "Developed animation sequences linked to each of the round's gameplay states.",
    ],
    highlights: ['Game-specific interactions', 'Spine integration', 'State-driven animation'],
    image: '/media/vibra/mr-bullet.webp', video: '/media/vibra/mr-bullet.mp4',
    stack: ['PixiJS', 'TypeScript', 'Spine'],
  },
  {
    id: 'x-treme-juggler', number: '09', title: 'X-treme Juggler', category: 'vibra', kind: 'Quick Game',
    role: vibraRole, accent: 'pink', group: 'quick', sharedSystem: 'quick-games',
    short: 'A crash-style quick game on a circus stage, where a juggler keeps a set of bombs in the air while the multiplier rises.',
    contributions: [
      'Reused the shared quick-game mechanics while giving the game its own circus-stage visual identity.',
      'Integrated the Spine animations and visual assets for the juggling act.',
      'Linked animation sequences to gameplay states, so the act reacts as each round progresses.',
    ],
    highlights: ['Shared mechanics reuse', 'Visual theming', 'Spine integration', 'Gameplay-state animation'],
    image: '/media/vibra/x-treme-juggler.webp', video: '/media/vibra/x-treme-juggler.mp4',
    stack: ['PixiJS', 'TypeScript', 'Spine'],
  },
  {
    id: 'crash-game', number: '10', title: 'Crash Game', category: 'vibra', kind: 'Crash / Quick Game',
    role: vibraRole, accent: 'blue', group: 'quick', sharedSystem: 'quick-games',
    short: "Vibra's space-themed crash game: a shooting star carries the multiplier upward while players track their personal bet history and cash out.",
    contributions: [
      'Contributed reusable business and gameplay logic to the shared library that also powers Mr. Bullet and X-treme Juggler.',
      'Implemented the game-specific frontend interactions for its space-themed presentation.',
      "Integrated Spine animations and assets, and tied animation sequences to the game's states.",
    ],
    highlights: ['Reusable game engine', 'Shared business logic', 'Modular architecture', 'Gameplay animations'],
    image: '/media/vibra/crash-game.webp', video: '/media/vibra/crash-game.mp4',
    stack: ['PixiJS', 'TypeScript', 'Spine'],
  },
]

export const blazeShowcase: WorkItem[] = [
  {
    id: 'blaze-platform', number: '01', title: 'Gaming Platform', category: 'blaze', kind: 'Frontend Architecture',
    role: 'Senior Frontend Engineer / Technical Co-Owner', accent: 'red',
    short: "Modernization and restructuring of Blaze's main gaming platform, including a rebuilt landing experience that brings together casino games, gaming content, live esports and the blog.",
    contributions: [
      'Co-owned the frontend modernization and helped define its technical direction and architecture.',
      'Restructured and modernized the Blaze landing experience using modern Next.js patterns.',
      'Developed and integrated the sections that showcase casino games, gaming content, live esports and blog content.',
      'Reorganized components for reusability and performance, contributing to a more maintainable and scalable frontend structure.',
    ],
    highlights: ['Frontend modernization', 'Platform architecture', 'Technical ownership', 'UI restructuring', 'Scalability', 'Component reusability'],
    image: '/media/blaze/blaze-platform.webp', video: '/media/blaze/blaze-platform.mp4',
    stack: ['Next.js', 'React', 'TypeScript'],
  },
  {
    id: 'blaze-gameplay', number: '02', title: 'Interactive Games', category: 'blaze', kind: 'Real-Time Experiences',
    role: 'Senior Full-Stack Game Engineer / Tech Lead', accent: 'teal',
    short: 'Interactive online gaming experiences with real-time data flows.',
    contributions: [
      'Developed real-time application experiences using WebSockets.',
      'Focused on frontend performance and reusable code.',
      'Contributed to cross-functional technical decisions and delivery.',
    ],
    highlights: ['Real-time data flows', 'WebSockets', 'Frontend performance', 'Reusable code'],
    image: '/media/blaze/blaze-gameplay.webp', video: '/media/blaze/blaze-gameplay.mp4',
    stack: ['React', 'PixiJS', 'WebSockets', 'TypeScript'],
  },
  {
    id: 'double', number: '03', title: 'Double', category: 'blaze', kind: 'Quick Game',
    role: 'Senior Game / Full-Stack Engineer', accent: 'pink',
    short: 'A round-based Blaze Original: a countdown leads into each roll, with an animated host and a running history of recent results.',
    contributions: [
      'Developed the gameplay with PixiJS, including Spine animations and gameplay transitions.',
      'Integrated the game assets and animation resources.',
      'Implemented wallet connectivity and its integration with gameplay.',
      'Developed the points and reward logic, plus the win feedback and winning-result modals.',
      'Connected game events with interactive frontend behavior.',
    ],
    highlights: ['Wallet integration', 'Gameplay business logic', 'Points management', 'Win states', 'Asset loading', 'Animated UI'],
    image: '/media/blaze/double.webp', video: '/media/blaze/double.mp4',
    stack: ['PixiJS', 'Spine', 'React', 'Next.js', 'TypeScript'],
  },
  {
    id: 'multicap', number: '04', title: 'MultiCap / Raffles', category: 'blaze', company: 'MultiCap', kind: 'Raffles Platform',
    role: 'Senior Frontend Engineer / Frontend Architecture Owner', accent: 'amber',
    short: 'A redesigned raffles application for desktop and mobile, migrated from the previous experience to a new frontend. Players browse raffles, follow the latest winners and instant prizes, and buy entries through a wallet-based Pix payment flow.',
    contributions: [
      'Led the frontend architecture of the redesigned application and designed a maintainable structure for its components and features.',
      'Migrated the previous application experience into the new frontend implementation.',
      'Implemented the new design from Figma as responsive mobile and desktop interfaces, with interactive UI elements and animations.',
      'Built the raffle browsing, selection and purchase flows.',
      'Integrated backend service APIs for raffle data and purchases, including wallet-based purchases paid with Pix.',
    ],
    highlights: ['Frontend architecture', 'Application migration', 'Figma to code', 'Responsive design', 'API integration', 'Pix payment integration'],
    image: '/media/blaze/multicap.webp', video: '/media/blaze/multicap.mp4',
    gallery: ['/media/blaze/multicap-02.webp', '/media/blaze/multicap-03.webp', '/media/blaze/multicap-04.webp', '/media/blaze/multicap-05.webp'],
    stack: ['Next.js', 'React', 'Figma', 'API Integration', 'Pix'],
  },
]

/** Company / client label for a card. */
export const companyOf = (item: WorkItem) => item.company ?? categoryCompany[item.category]

/** Titles of the other games built on the same shared system. */
export const sharedSiblings = (item: WorkItem) =>
  item.sharedSystem ? vibraGames.filter(game => game.sharedSystem === item.sharedSystem && game.id !== item.id).map(game => game.title) : []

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
  nfl: ['React', 'Next.js', 'TypeScript', 'PixiJS', 'React Pixi', 'React Native', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Node.js', 'NestJS', 'Strapi', 'PostgreSQL', 'Jest', 'React Testing Library', 'Playwright', 'TDD', 'SDD', 'Git / GitHub', 'API Integration', 'AI-assisted development'],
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
