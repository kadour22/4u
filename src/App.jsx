import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Camera, Heart, Home, Infinity, Mail, Music2, Sparkles } from 'lucide-react'
import { content } from './data'
import { useAmbientMusic } from './hooks/useAmbientMusic'
import MusicButton from './components/MusicButton'
import RevealLetter from './components/RevealLetter'

const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: .8, ease: [.22, 1, .36, 1] } } }
const navItems = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'Memories', href: '#memories', icon: Camera },
  { label: 'My Letter', href: '#letter', icon: Mail },
  { label: 'Why You?', href: '#why', icon: Heart },
  { label: 'Forever', href: '#forever', icon: Infinity },
]

function App() {
  const { playing, toggle, start } = useAmbientMusic()
  useEffect(() => {
    const firstGesture = () => { start(); window.removeEventListener('pointerdown', firstGesture); window.removeEventListener('keydown', firstGesture) }
    window.addEventListener('pointerdown', firstGesture, { once: true })
    window.addEventListener('keydown', firstGesture, { once: true })
    return () => { window.removeEventListener('pointerdown', firstGesture); window.removeEventListener('keydown', firstGesture) }
  }, [start])

  const scrollToLetter = () => document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <main className="site-shell">
      <section id="home" className="hero-scene">
        <header className="topbar">
          <a className="brand" href="#home"><Heart size={25} /> <span>For You</span><i>♡</i></a>
          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map(({ label, href, icon: Icon }, i) => <a key={label} className={i === 0 ? 'active' : ''} href={href}><Icon size={15} /><span>{label}</span></a>)}
          </nav>
          <div className="music-panel"><MusicButton playing={playing} onToggle={toggle} /><div className="song-meta"><b>Our Song ♡</b><small>Always with you...</small><span className="song-progress"><i /></span></div><Music2 size={17} /></div>
        </header>

        <motion.div className="polaroid polaroid-left" initial={{ opacity: 0, rotate: -12, x: -20 }} animate={{ opacity: 1, rotate: -9, x: 0 }} transition={{ delay: .5 }}>
          <img src="/stickers/moon-couple.png" alt="A romantic couple under the moon" /><span>You & Me ♡</span>
        </motion.div>
        <motion.div className="polaroid polaroid-right" initial={{ opacity: 0, rotate: 12, x: 20 }} animate={{ opacity: 1, rotate: 8, x: 0 }} transition={{ delay: .7 }}>
          <img src="/stickers/couple.png" alt="A couple together" /><span>Always...</span>
        </motion.div>

        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .17 } } }}>
          <motion.p variants={fadeUp} className="script-kicker">You & Me ♡</motion.p>
          <motion.h1 variants={fadeUp}>I still love you<span>...</span></motion.h1>
          <motion.div variants={fadeUp} className="heart-divider"><i />♡<i /></motion.div>
          <motion.p variants={fadeUp} className="hero-quote">“Even after everything, my feelings for you<br className="desktop-break" /> never changed...” <b>♥</b></motion.p>
          <motion.div variants={fadeUp} className="hero-envelope"><img src="/stickers/letter.png" alt="A sealed love letter" /></motion.div>
          <motion.button variants={fadeUp} onClick={scrollToLetter} className="open-letter-button"><Mail size={18} /> Open My Letter <span>→</span></motion.button>
          <motion.p variants={fadeUp} className="under-button">Click to discover a special message ♡</motion.p>
        </motion.div>

        <div className="love-note"><span>✓</span><div><b>Together... Forever ♡</b><small>No matter what happens...</small></div></div>
        <div className="right-note"><b>♡</b><span>A little<br />letter for you...</span></div>
        <motion.a href="#memories" className="scroll-cue" animate={{ y: [0, 5, 0] }} transition={{ duration: 2.2, repeat: Infinity }} aria-label="Scroll to memories"><ArrowDown size={17} /></motion.a>
        <Heart className="corner-heart" size={24} />
      </section>

      <section id="letter" className="content-section letter-section">
        <p className="eyebrow">A LITTLE LETTER FROM MY HEART</p>
        <h2 className="section-title">Words I couldn't say out loud.</h2>
        <p className="section-intro">I made this little place just for you. Open the envelope whenever you're ready.</p>
        <RevealLetter />
      </section>

      <section id="memories" className="content-section memories-section">
        <p className="eyebrow">OUR LITTLE UNIVERSE</p><h2 className="section-title">The little moments I keep.</h2>
        <p className="section-intro">Replace these with your real memories and photos, the details only the two of you know.</p>
        <div className="memory-grid">{content.memories.map((memory, index) => <motion.article key={memory.title} className="memory-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -5 }}>
          <img src={["/stickers/moon-couple.png", "/stickers/rose.png", "/stickers/polaroid.png"][index % 3]} alt="Romantic memory" />
          <small>{memory.date}</small><h3>{memory.title}</h3><p>{memory.text}</p>
        </motion.article>)}</div>
      </section>

      <section id="why" className="content-section why-section"><Sparkles size={24} /><p className="eyebrow">WHY YOU?</p><h2 className="section-title">Because it's still you.</h2><p className="section-intro">You matter to me. I hope we can understand each other better, with patience, honesty, and effort from both sides.</p><p className="signature">{content.signature}</p></section>
      <footer id="forever" className="forever-footer"><Heart size={20} /><span>Made with love · Just for you · Always ♡</span><Infinity size={22} /></footer>
    </main>
  )
}
export default App
