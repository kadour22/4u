import { Music2, VolumeX } from 'lucide-react'
import { motion } from 'framer-motion'

export default function MusicButton({ playing, onToggle }) {
  return (
    <motion.button whileTap={{ scale: .94 }} onClick={onToggle}
      className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-3 text-[10px] tracking-[.18em] text-[#f4dfe1] backdrop-blur-xl transition hover:bg-white/10"
      aria-label={playing ? 'Turn music off' : 'Turn music on'}>
      {playing ? <Music2 size={14} className="animate-pulse" /> : <VolumeX size={14} />}
      <span>{playing ? 'MUSIC ON' : 'MUSIC OFF'}</span>
    </motion.button>
  )
}
