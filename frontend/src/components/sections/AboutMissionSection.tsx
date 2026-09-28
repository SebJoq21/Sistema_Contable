import { Eye, Handshake, MessagesSquare, RefreshCw, ShieldCheck, Target } from 'lucide-react'
import type { ReactNode } from 'react'
import IconCard from '../ui/IconCard'
import { ABOUT_MISSION } from '../../data/content'

const BIG_ICONS: Record<string, ReactNode> = {
  target: <Target size={22} />,
  eye: <Eye size={22} />,
}

const VALUE_ICONS: Record<string, ReactNode> = {
  handshake: <Handshake size={22} />,
  shieldCheck: <ShieldCheck size={22} />,
  refreshCw: <RefreshCw size={22} />,
  messagesSquare: <MessagesSquare size={22} />,
}

export default function AboutMissionSection() {
  return (
    <section className="bg-[#F6F7F9]">
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center">
        <h2 className="font-serif text-3xl text-[#152238] md:text-4xl">
          {ABOUT_MISSION.title}
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-[#5B6B7D]">{ABOUT_MISSION.subtitle}</p>
        <div className="mt-8 grid gap-5 text-left md:grid-cols-2">
          {ABOUT_MISSION.big.map((c) => (
            <IconCard
              key={c.title}
              icon={BIG_ICONS[c.icon]}
              title={c.title}
              description={c.description}
            />
          ))}
        </div>
        <div className="mt-5 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_MISSION.values.map((v) => (
            <IconCard
              key={v.title}
              icon={VALUE_ICONS[v.icon]}
              title={v.title}
              description={v.description}
              variant="dark"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
