import { Fragment, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Check, MenuIcon, Play, XIcon } from './components/Icons'
import { Carousel } from './components/Carousel'
import { GameCard, GameVisual, usePlayableVideo } from './components/Media'
import { HeroReel, HeroTitle, StoryDeck } from './components/HeroStory'
import { SectionKicker } from './components/SectionKicker'
import { ZukSection } from './components/ZukSection'
import { artPieces, blazeShowcase, companyOf, companyStacks, links, nflGames, sharedSiblings, sharedSystems, vibraGames } from './data/portfolio'
import type { WorkItem } from './data/portfolio'

function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /></a>
}

/** Writes how far the page is scrolled (0 to 1) into --scroll-progress for the header's color bar. */
function useScrollProgress() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      ref.current?.style.setProperty('--scroll-progress', progress.toFixed(4))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])
  return ref
}

interface NavSection {
  /** Section id the link scrolls to. */
  id: string
  /** Label in the desktop bar. */
  label: string
  /** Fuller label in the mobile level-select panel. */
  long: string
}

const navSections: NavSection[] = [
  { id: 'top', label: 'Home', long: 'Home' },
  { id: 'work', label: 'NFL', long: 'NFL · ustwo' },
  { id: 'vibra', label: 'Vibra', long: 'Vibragaming' },
  { id: 'blaze', label: 'Blaze', long: 'Blaze · MultiCap' },
  { id: 'zuk', label: 'Side Quest', long: 'Side quest · ZÜK' },
  { id: 'expertise', label: 'Skills', long: 'Engineering skills' },
  { id: 'about', label: 'About', long: 'About · Contact' },
]

/** The section whose top has passed 35% of the viewport; the last one once the page is scrolled to the bottom. */
function useActiveSection(sections: NavSection[]) {
  const [active, setActive] = useState(sections[0].id)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current = sections[0].id
      for (const { id } of sections) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= line) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections[sections.length - 1].id
      setActive(current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [sections])
  return active
}

/**
 * Opening the site with a hash (e.g. /#vibra): React renders the sections after the browser's own
 * fragment scroll, so jump once they exist and again when images finish loading, unless the visitor
 * has started scrolling by then.
 */
function useInitialHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    let userMoved = false
    const markMoved = () => { userMoved = true }
    const jump = () => { if (!userMoved) document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' }) }
    const frame = requestAnimationFrame(jump)
    const inputs = ['wheel', 'touchstart', 'keydown'] as const
    inputs.forEach(type => window.addEventListener(type, markMoved, { passive: true, once: true }))
    if (document.readyState !== 'complete') window.addEventListener('load', jump, { once: true })
    return () => {
      cancelAnimationFrame(frame)
      inputs.forEach(type => window.removeEventListener(type, markMoved))
      window.removeEventListener('load', jump)
    }
  }, [])
}

function Nav() {
  const [open, setOpen] = useState(false)
  const navRef = useScrollProgress()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(navSections)
  const close = () => setOpen(false)

  // While the mobile panel is open: Escape closes it (focus back on the toggle), and so does a tap outside the header.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const onPointer = (event: PointerEvent) => { if (!navRef.current?.contains(event.target as Node)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open, navRef])

  return (
    <header className="site-nav" ref={navRef}>
      <div className="shell nav-inner">
        <a className="brand" href="#top" aria-label="Leidy Rodriguez, back to top" onClick={close}><img className="brand-avatar" src="/media/profile-thumb.webp" alt="" width="128" height="128" /><span className="brand-caption">SR. FULLSTACK DEV/<br />GAME ENGINEER</span></a>
        <button type="button" className="mobile-menu" ref={toggleRef} onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close level select' : 'Open level select'}>{open ? <XIcon /> : <MenuIcon />}</button>
        <nav id="site-menu" className={`nav-links${open ? ' nav-links--open' : ''}`} aria-label="Main navigation">
          <p className="nav-links__title" aria-hidden="true"><img src="/decor/pixel-gamepad.png" alt="" width="30" height="22" /> SELECT LEVEL</p>
          <ul className="nav-levels">
            {navSections.map(section => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={`nav-level${active === section.id ? ' is-active' : ''}`} aria-current={active === section.id ? 'location' : undefined} onClick={close}>
                  <span className="nav-level__label">{section.label}</span>
                  <span className="nav-level__long">{section.long}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="nav-contact" href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Contact me on LinkedIn (opens in a new tab)" onClick={close}>CONTACT <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero shell" id="top" aria-labelledby="hero-title">
      <HeroReel />
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-copy">
        <div className="eyebrow"><span className="availability-dot"/> ING. SOFTWARE <span className="eyebrow-divider">-</span> LEIDY YOHANA RODRIGUEZ FUENTES <span className="eyebrow-divider">//</span> BOGOTÁ, CO</div>
        <div className="hero-playerline"><img src="/decor/pixel-spark.png" alt="" aria-hidden="true" /><span>WELCOME TO MY WORLD</span><span className="hero-playerline__stars">★ ★ ★</span></div>
        <p className="hero-overline">FULL-STACK + GAME ENGINEER <span className="wave">✦</span></p>
        <HeroTitle />
        <p className="hero-exp"><b>07+</b> YEARS EXP</p>
        <p className="hero-description">Senior Full-Stack & Game Engineer building <strong>playful, high-performance digital experiences.</strong> From interactive gameplay and backend systems to AI-native engineering, I make ambitious ideas work end to end.</p>
        <div className="hero-actions"><a href="#work" className="btn btn-primary"><span className="btn-glyph">▶</span> START EXPLORING <ArrowDown size={18}/></a><a href="#about" className="btn btn-text">MORE ABOUT ME <ArrowDown size={18}/></a></div>
        <div className="hero-stack"><span>LOADOUT:</span><span>REACT</span><i /> <span>TYPESCRIPT</span><i /> <span>PIXIJS</span><i /> <span>GSAP</span><i /> <span>NODE.JS</span><i /> <span>AI HARNESSES</span></div>
      </div>
      <div className="hero-art">
        <div className="hero-art__back" aria-hidden="true" />
        <div className="hero-art__main">
          <div className="console-top"><span><i className="pixel-led"/> NOW PLAYING</span><span className="console-controls" aria-hidden="true">◆ ◆ ◆</span></div>
          <StoryDeck />
        </div>
        <div className="hero-art__badge"><img src="/decor/pixel-gamepad.png" alt="" aria-hidden="true" /><span>GAME DEV<br/>MODE: ON</span></div>
        <span className="hero-art__mini">EST. 2019 // LEVEL 07+</span>
      </div>
      <a href="#work" className="hero-scroll" aria-label="Scroll to selected projects"><span>SCROLL TO NEXT LEVEL</span><ArrowDown size={18}/></a>
    </section>
  )
}

const marqueeItems = ['★ REAL GAMES. REAL CODE.', 'INTERACTIVE EXPERIENCES', 'CREATIVE ENGINEERING', 'PIXELS WITH PURPOSE']

/** Slow ticker: two identical halves scroll left forever, so every phrase passes by on any screen width. */
function Marquee() {
  const half = [0, 1].flatMap(repeat => marqueeItems.map(text => (
    <Fragment key={`${repeat}-${text}`}><span className={repeat ? 'is-dup' : undefined}>{text}</span><b className={repeat ? 'is-dup' : undefined}>✦</b></Fragment>
  )))
  return (
    <div className="marquee">
      <p className="visually-hidden">{marqueeItems.join(' · ').replace('★ ', '')}</p>
      <div className="marquee__track" aria-hidden="true">
        <div className="marquee__inner">{half}</div>
        <div className="marquee__inner">{half}</div>
      </div>
    </div>
  )
}

function NflSection({ onOpen }: { onOpen: (item: WorkItem) => void }) {
  return (
    <section className="work-section shell" id="work" aria-labelledby="work-title">
      <SectionKicker number="LEVEL 01 / SELECTED WORK">QUEST LOG: NFL</SectionKicker>
      <div className="section-heading"><div><h2 id="work-title">Some games I developed <em>for NFL fans.</em></h2><p>A selection of interactive products I've helped bring to life, from NFL digital games to scalable casino gaming platforms.</p></div></div>
      <div className="featured-project">
        <div className="featured-project__copy">
          <div className="project-meta"><span className="project-number">STAGE 01 / 03</span><span className="project-type">BOSS LEVEL // FEATURED</span></div>
          <div className="project-emblem"><span>U</span> ustwo <span className="project-emblem__separator">×</span> NFL</div>
          <h3>NFL <span>Mini-Games</span></h3>
          <p className="featured-project__description">A collection of interactive American football experiences combining playful mechanics, polished UI, and real sports data.</p>
          <p className="role-label">MY ROLE</p><p className="role-title">Senior Full-Stack Game Engineer</p>
          <div className="tag-row">{companyStacks.nfl.map(tech => <span key={tech}>{tech}</span>)}</div>
          <ul className="highlights"><li><Check size={17}/> Turned Figma designs into responsive gameplay, animations and reusable UI with React, Next.js and PixiJS</li><li><Check size={17}/> Developed backend score and points persistence with Node.js, Strapi and PostgreSQL</li><li><Check size={17}/> Integrated NFL data and worked across design, product, and engineering</li></ul>
          <ExternalLink href={links.nflVideos} className="inline-link">Open original video collection</ExternalLink>
        </div>
        <div className="featured-project__image"><img src="/media/nfl/primetime-center.webp" alt="Three NFL Primetime Center games: Rank 'Em Rush, Shake & Break, and Before the Snap"/><span className="corner-label">NFL / INTERACTIVE SPORTS</span></div>
      </div>
      <div className="subsection-header"><h3>Select a <em>mini-game.</em></h3><p>Explore each game and the engineering behind it.</p></div>
      <Carousel label="NFL mini-games" trackClassName="game-grid game-grid--three">{nflGames.map(item => <GameCard item={item} key={item.id} onOpen={onOpen}/>)}</Carousel>
    </section>
  )
}

function VibraSection({ onOpen }: { onOpen: (item: WorkItem) => void }) {
  return (
    <section className="vibra-block" id="vibra" aria-labelledby="vibra-title"><div className="shell">
      <div className="vibra-intro"><div><SectionKicker number="LEVEL 02 / SELECTED WORK">ARCADE ROOM: VIBRA</SectionKicker><h2 id="vibra-title">Online casino <em>and betting.</em></h2><p>At Vibragaming, I worked on interactive casino games and shared systems, balancing game logic, motion, reusable architecture, and performance.</p><div className="tag-row tag-row--muted">{companyStacks.vibra.map(tech => <span key={tech}>{tech}</span>)}</div></div><div className="metric"><span className="metric__index">HIGH SCORE / OPTIMIZATION</span><div><span>90s</span><span className="metric__arrow">→</span><span>5s</span></div><p>Game loading-time optimization achieved during my work at Vibragaming.</p></div></div>
      <div className="arcade-subheading"><div><span className="arcade-subheading__tag">01 / GAME COLLECTION</span><h3>Casino and <em>betting games.</em></h3></div><p>Selected work across slots, table games, and interactive browser experiences.</p></div>
      <Carousel label="Vibragaming casino and betting games" trackClassName="game-grid game-grid--four">{vibraGames.filter(item => item.group !== 'quick').sort((a, b) => Number(a.number) - Number(b.number)).map(item => <GameCard item={item} key={item.id} onOpen={onOpen}/>)}</Carousel>
      <div className="arcade-subheading arcade-subheading--quick"><div><span className="arcade-subheading__tag">02 / FAST PLAY</span><h3>Quick & <em>crash games.</em></h3></div><p>Crash-style games built on a shared quick-game library, each with its own visual theme.</p></div>
      <Carousel label="Vibragaming quick and crash games" trackClassName="game-grid game-grid--three">{vibraGames.filter(item => item.group === 'quick').map(item => <GameCard item={item} key={item.id} onOpen={onOpen}/>)}</Carousel>
      <div className="vibra-more"><ExternalLink href={links.vibraDemos} className="btn btn-primary vibra-more__btn"><span className="btn-glyph">▶</span> SEE MORE VIBRA GAMES</ExternalLink></div>
      <div className="vibra-footer"><p><strong>Beyond the visuals:</strong> I designed and developed reusable functionality for a shared slot engine behind Carnaval Alegría, Las Vegas 88 and Condorito, and contributed reusable gameplay logic to the quick-game library behind Mr. Bullet, X-treme Juggler and Crash Game.</p><div className="vibra-footer__links"><ExternalLink href={links.vibraVideos} className="inline-link">Watch project videos</ExternalLink></div></div>
    </div></section>
  )
}

function BlazeSection({ onOpen }: { onOpen: (item: WorkItem) => void }) {
  return <section className="blaze-block shell" id="blaze" aria-labelledby="blaze-title"><SectionKicker number="LEVEL 03 / SELECTED WORK">THE ENGINE ROOM</SectionKicker><div className="blaze-layout"><div className="blaze-description"><div className="blaze-logo"><span className="blaze-logo__symbol">✳</span> BLAZE / MULTICAP</div><h2 id="blaze-title">Built for <em>the long run.</em></h2><p>Frontend and backend engineering for online gaming platforms, from interactive quick games to a redesigned raffles platform, with a focus on modernization, maintainability, and team delivery.</p><div className="blaze-list"><div><span>01</span><p>Technical ownership and engineering leadership</p></div><div><span>02</span><p>Monorepos, reusable components and microfrontends</p></div><div><span>03</span><p>Real-time gaming interactions and modern Next.js architecture</p></div></div><div className="tag-row tag-row--muted">{companyStacks.blaze.map(tech => <span key={tech}>{tech}</span>)}</div></div><div className="blaze-media"><Carousel label="Blaze and MultiCap projects" trackClassName="game-grid game-grid--two">{blazeShowcase.map(item => <GameCard item={item} key={item.id} onOpen={onOpen}/>)}</Carousel></div></div></section>
}

function Expertise() {
  const skills = [
    { number:'01', symbol:'✦', title:'Creative Frontend', desc:'Frontend architecture and responsive interfaces built from Figma, with interactive motion, animations, and accessibility-minded UI delivery.', tags:['React / Next.js', 'Vue / Pinia', 'Angular', 'TypeScript', 'PixiJS / GSAP', 'Tailwind CSS', 'React Native', 'Zustand / Redux', 'Atomic Design', 'Figma to Code', 'Frontend Architecture'] },
    { number:'02', symbol:'◈', title:'Game Engineering', desc:'Reusable game libraries, gameplay business logic, animation systems, asset management, game states, and real-time interactions.', tags:['PixiJS', 'React Pixi', 'XState', 'GSAP', 'Spine', 'Adobe Animate', 'WebSockets', 'Game Architecture', 'Reusable Game Libraries', 'Monorepos / Microfrontends'] },
    { number:'03', symbol:'⌘', title:'Backend & Systems', desc:'End-to-end features with REST APIs, WebSockets, application services, score persistence, data modeling, and testable backend code.', tags:['Node.js / NestJS', 'Strapi', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'DynamoDB', 'Firebase', 'AWS / Lambda', 'Microservices', 'REST / SOAP APIs', 'WebSockets', 'Java Spring Boot'] },
    { number:'04', symbol:'✳', title:'AI-Native Engineering', desc:'Harness Engineering and Spec-Driven Development in real projects: agent-based workflows, automated testing, and code review, with implementation, review, and validation working together.', tags:['Harness Engineering', 'Spec-Driven Development', 'OpenSpec', 'TDD', 'Claude Code', 'GitHub Copilot', 'Agents & Skills', 'AI Code Review', 'Jest / Playwright'] },
  ]
  return <section className="expertise-block" id="expertise" aria-labelledby="expertise-title"><div className="shell"><SectionKicker number="LEVEL 04 / SKILL TREE">SPECIAL ABILITIES</SectionKicker><div className="expertise-heading"><h2 id="expertise-title">More than <em>pixels.</em></h2><p>Creative visuals, production-ready backend systems, and AI-native engineering: a full-stack mindset from concept to delivery.</p></div><div className="expertise-grid expertise-grid--four">{skills.map(s => <div className="expertise-card" key={s.number}><div className="expertise-card__top"><span>{s.number}</span><span className="expertise-card__symbol">{s.symbol}</span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="expertise-card__tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div></div>)}
      <div className="expertise-card expertise-card--art">
        <div className="art-copy">
          <div className="expertise-card__top"><span>05</span><span className="expertise-card__symbol">✎</span></div>
          <h3>Realistic Art</h3>
          <p>Beyond code, I'm a realistic drawing artist. Portraits and characters built up through hours of light, shading and texture trained the eye for detail I bring to games: art direction, visual polish and creative ideas that feel alive.</p>
          <div className="expertise-card__tags">{['Realistic portraits', 'Character art', 'Light & shading', 'Digital & traditional', 'Eye for detail'].map(t => <span key={t}>{t}</span>)}</div>
          <ExternalLink href={links.instagram} className="inline-link">@leidyjoanne_art on Instagram</ExternalLink>
        </div>
        <div className="art-collage">{artPieces.map(piece => <img key={piece.src} src={piece.src} alt={piece.alt} width="480" height="600" loading="lazy" />)}</div>
      </div>
    </div>
    <div className="system-core" aria-label="AI and full-stack engineering approach"><div className="system-core__copy"><div className="system-core__eyebrow"><span className="pixel-led"/> BONUS LEVEL / SYSTEM CORE</div><h3>AI-powered. <em>Human-directed.</em></h3><p>I use Harness Engineering and Spec-Driven Development to structure AI-assisted coding workflows, pairing clear requirements, agent collaboration, code review, and tests with hands-on engineering judgment.</p><p>My work goes beyond frontend: I build and integrate backend services, real-time connections, data flows, and production applications with Node.js, NestJS, Strapi, PostgreSQL, Redis, WebSockets, and AWS.</p><div className="tag-row tag-row--muted"><span>AGENTS</span><span>SPEC-DRIVEN</span><span>REVIEW</span><span>TDD</span><span>BACKEND</span></div></div><div className="system-core__terminal" aria-label="Illustrative engineering workflow"><div className="system-core__terminal-head"><span>ENGINEERING WORKFLOW</span><span>● ● ●</span></div><div className="system-core__terminal-body"><p><span>01</span> DEFINE <b>specs + acceptance criteria</b></p><p><span>02</span> IMPLEMENT <b>agent-assisted iteration</b></p><p><span>03</span> REVIEW <b>human + AI code review</b></p><p><span>04</span> VERIFY <b>tests + quality gates</b></p><p><span>05</span> DELIVER <b>maintainable software</b></p></div><div className="system-core__terminal-foot">ILLUSTRATIVE WORKFLOW / AI-NATIVE ENGINEERING<span>█</span></div></div></div>
  </div></section>
}

function About() {
  return <section className="about-block shell" id="about" aria-labelledby="about-title"><SectionKicker number="ABOUT ME" /><div className="about-layout"><div className="about-art"><figure className="about-avatar"><img src="/media/profile.webp" alt="Leidy Rodriguez smiling, wearing round glasses and a red jacket" width="600" height="800" loading="lazy" decoding="async"/></figure><p className="about-degree"><span className="about-degree__label">UNIVERSITY DEGREE</span><span className="about-degree__title">Systems &amp; Computing Engineer</span><span className="about-degree__school"><span>Antonio Nariño University</span> · <span>Cum laude</span></span></p></div><div className="about-copy"><h2 id="about-title">Curious by nature.<br/><em>Engineer by choice.</em></h2><p>I'm Leidy, a software engineer based in Bogotá with 7+ years of experience across financial products, full-stack platforms, and interactive web games.</p><p>I enjoy turning ambitious ideas into thoughtful, high-performance experiences. My approach combines strong backend architecture, visual detail, automated tests, and AI-native engineering using harnesses, specs, and carefully reviewed agent workflows.</p><div className="about-points"><span><span className="dot"/> Bogotá, Colombia</span><span><span className="dot"/> Full-Stack / Games / AI Engineering</span></div><a className="btn btn-primary about-cta" href={links.linkedin} target="_blank" rel="noopener noreferrer"><span className="btn-glyph" aria-hidden="true">▶</span> CONTACT ME ON LINKEDIN<span className="visually-hidden"> (opens in a new tab)</span><ArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
}

function Contact() {
  return <section className="contact-block" id="contact" aria-labelledby="contact-title"><div className="shell contact-content"><div className="contact-overline"><span className="availability-dot"/> PLAYER MODE: AVAILABLE</div><h2 id="contact-title">Let's make something <em>legendary.</em></h2><p>Have a creative idea, an engineering challenge, or a project worth exploring? I'd love to hear about it.</p><a className="contact-email" href={`mailto:${links.email}`}>{links.email}<ArrowUpRight size={28}/></a><div className="contact-bottom"><span>BASED IN BOGOTÁ · COLLABORATING WORLDWIDE</span><span>© {new Date().getFullYear()} LEIDY RODRIGUEZ</span></div></div></section>
}

function CaseStudyModal({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  const hasVideo = usePlayableVideo(item.video)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    const previous = document.body.style.overflow
    // The card that opened the modal gets focus back on close, without moving the page or its carousel.
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', onKey); opener?.focus({ preventScroll: true }) }
  }, [onClose])
  const external = item.status === 'demo-pending' ? null : item.category === 'nfl' ? links.nflVideos : item.category === 'vibra' ? links.vibraVideos : null
  const shared = item.sharedSystem ? sharedSystems[item.sharedSystem] : null
  const siblings = sharedSiblings(item)
  return <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-top"><span>GAME DATABASE / {item.category.toUpperCase()}</span><button type="button" className="modal-close" aria-label="Close case study" onClick={onClose} ref={closeRef}><XIcon size={23}/></button></div>
      <div className="modal-content"><div className="modal-visual">{hasVideo ? <video src={item.video} controls playsInline preload="metadata" poster={item.image} /> : <GameVisual item={item} featured/>}{hasVideo && <div className="modal-video-label"><Play size={14}/> PROJECT VIDEO</div>}{item.gallery && <div className="modal-gallery">{item.gallery.map(src => <img key={src} src={src} alt={`${item.title} additional project screenshot`} loading="lazy" onError={e => e.currentTarget.remove()}/>)}</div>}</div>
        <div className="modal-details">
          <span className="modal-kind">{companyOf(item)} · {item.kind}</span>
          <h2 id="modal-title">{item.title}</h2>
          <p className="modal-short">{item.short}</p>
          {item.status === 'demo-pending' && <p className="modal-pending">Demo temporarily unavailable. Screenshot or replacement game to be added.</p>}
          <div className="modal-divider"/>
          <h3 className="modal-label">MY ROLE</h3><p className="modal-role">{item.role}</p>
          <h3 className="modal-label">MY CONTRIBUTIONS</h3>
          <ul className="modal-focus">{item.contributions.map(c => <li key={c}><Check size={17}/>{c}</li>)}</ul>
          <h3 className="modal-label">ENGINEERING HIGHLIGHTS</h3>
          <ul className="modal-highlights">{item.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          {shared && <section className="modal-shared" aria-labelledby="modal-shared-title">
            <h3 className="modal-label" id="modal-shared-title">SHARED ARCHITECTURE / {shared.name.toUpperCase()}</h3>
            <p>{shared.summary}</p>
            {siblings.length > 0 && <p className="modal-shared__also">ALSO POWERS: {siblings.join(' · ')}</p>}
          </section>}
          <h3 className="modal-label">TECH STACK</h3>
          <div className="tag-row">{item.stack.map(s => <span key={s}>{s}</span>)}</div>
          {external && <ExternalLink href={external} className="modal-external">Browse original videos</ExternalLink>}
        </div>
      </div>
    </div>
  </div>
}

export default function App() {
  const [selected, setSelected] = useState<WorkItem | null>(null)
  useInitialHashScroll()
  return <><Nav/><main><Hero/><Marquee/><NflSection onOpen={setSelected}/><VibraSection onOpen={setSelected}/><BlazeSection onOpen={setSelected}/><ZukSection/><Expertise/><About/><Contact/></main>{selected && <CaseStudyModal item={selected} onClose={() => setSelected(null)}/>}</>
}
