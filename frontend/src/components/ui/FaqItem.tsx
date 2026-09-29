import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface FaqItemProps {
  question: string
  answer: string
  open: boolean
  onToggle: () => void
  index: number
}

export default function FaqItem({ question, answer, open, onToggle, index }: FaqItemProps) {
  const panelId = `faq-panel-${index}`
  return (
    <div
      className={`rounded-2xl border bg-white transition-colors duration-300 ${
        open ? 'border-brick shadow-[0_10px_30px_rgba(21,34,56,0.08)]' : 'border-[#E7E9EC]'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-serif text-lg text-[#152238]">{question}</span>
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            open ? 'bg-brick text-white' : 'bg-[#FBE3D8] text-[#E15B32]'
          }`}
        >
          <ChevronDown
            size={18}
            className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-[#5B6B7D]">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
