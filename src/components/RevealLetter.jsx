import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { content } from '../data'

export default function RevealLetter() {
  const [opened, setOpened] = useState(false)
  return (
    <div className="mx-auto mt-12 max-w-2xl">
      <button onClick={() => setOpened(v => !v)} className={`envelope ${opened ? 'is-open' : ''}`} aria-label="Open the letter">
        <span className="envelope-paper">
          <span className="font-display text-2xl text-[#69464d]">A letter for you</span>
          <span className="mt-2 block text-[9px] tracking-[.3em] text-[#9a7379]">OPEN WITH CARE</span>
        </span>
        <span className="envelope-back" />
        <span className="envelope-flap" />
        <span className="envelope-front" />
        <span className="envelope-seal">♥</span>
      </button>
      <p className="mt-7 text-center text-[10px] tracking-[.25em] text-rose/70">
        {opened ? 'TAKE YOUR TIME' : 'TAP THE ENVELOPE TO OPEN'}
      </p>
      <AnimatePresence>
        {opened && (
          <motion.article
            initial={{ opacity: 0, y: 24, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: 12, height: 0 }}
            transition={{ duration: .7, ease: [.22, 1, .36, 1] }}
            className="letter-card mt-12 text-left"
          >
            <p className="mb-8 font-display text-3xl text-[#f2dadd]">My {content.nickname},</p>
            {content.letter.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            <p className="mt-10 font-display text-2xl italic text-rose">{content.signature}</p>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  )
}
