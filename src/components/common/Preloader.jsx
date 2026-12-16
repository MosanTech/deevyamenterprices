import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CupSoda, Factory, Leaf, Package } from 'lucide-react'

const float = {
  animate: {
    y: [0, -7, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
}

function LineArtCup({ className = '' }) {
  return (
    <svg viewBox="0 0 180 230" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        <path d="M35 40c20-13 78-13 99 0l-13 139c-2 17-69 17-72 0L35 40Z" />
        <path d="M35 40c20 12 78 12 99 0M43 48c19 9 65 9 83 0M49 62l11 108m11-105 7 111m13-111v112m13-112-7 111m20-114-11 108" />
        <path d="M26 36c22-19 95-20 117 0 6 6 2 15-6 17-28 8-82 8-108 0-10-3-12-11-3-17Z" />
        <path d="M7 198c41 6 78 6 117 0m-111 9c39 5 70 5 107 0m-91 9h69" />
      </g>
    </svg>
  )
}

function LineArtBox({ className = '' }) {
  return (
    <svg viewBox="0 0 260 190" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        <path d="m27 67 91-48 115 20-90 51L27 67Z" />
        <path d="m27 67 10 76 108 25-2-78M145 168l88-51-1-78M27 67l-4 71 111 33" />
        <path d="m118 19 25 71 90-51M79 39l25 72m38-21 2 78" />
        <path d="M81 91c17-10 30-13 44-8-9 11-23 15-44 8Zm7 1 22-8" />
        <path d="M17 154c34 7 73 9 117 8m-104 8c27 6 56 8 86 7m62-3 55-29" />
      </g>
    </svg>
  )
}

function DecorativeLeaves() {
  return (
    <svg viewBox="0 0 240 190" fill="none" className="h-full w-full" aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
        <path d="M8 144C80 113 139 68 210 7M95 90C58 66 42 39 36 8c39 11 62 33 67 67M133 65c-9-34-5-58 14-77 22 27 28 54 16 82m-61 54c9 32 31 49 66 52-3-37-20-61-54-71" />
        <path d="m70 68 30 17M126 40l34 20m-46 50 44 39M45 24l43 53m62-78-5 72m37 70 23 28" />
      </g>
    </svg>
  )
}

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame
    let timeout
    let start
    const duration = 1900

    const animate = (time) => {
      if (!start) start = time
      const value = Math.min(((time - start) / duration) * 100, 100)
      setProgress(Math.round(value))

      if (value < 100) frame = requestAnimationFrame(animate)
      else timeout = setTimeout(onComplete, 250)
    }

    frame = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timeout)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      <motion.main
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        className="fixed inset-0 z-[9999] flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#fff8ed] p-1.5 sm:p-2"
      >
        <section className="relative flex min-h-[calc(100dvh-12px)] w-full max-w-[1800px] items-center justify-center overflow-hidden rounded-[15px] border border-[#4a100e] bg-[#fff8ed] sm:min-h-[calc(100dvh-16px)] sm:rounded-[18px]">
          {/* Warm paper-like background */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,0.72),transparent_65%),linear-gradient(135deg,rgba(217,176,116,0.08),transparent_42%,rgba(225,191,146,0.1))]" />

          {/* Soft premium glow behind the brand */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.22, 0.42, 0.22], scale: [0.92, 1.08, 0.92], x: '-50%', y: '-50%' }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-1/2 top-[39%] h-[270px] w-[270px] rounded-full bg-[radial-gradient(circle,rgba(214,163,75,0.36)_0%,rgba(214,163,75,0.12)_42%,transparent_72%)] blur-2xl sm:h-[390px] sm:w-[390px]"
          />

          {/* Burgundy and gold corner ribbons */}
          <svg className="pointer-events-none absolute left-0 top-0 h-[150px] w-[min(49vw,500px)] sm:h-[205px]" viewBox="0 0 500 205" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0h500C377 23 270 52 185 111 113 161 58 189 0 179V0Z" fill="#760D19" />
            <path d="M0 135c73-4 118-30 178-75C258 0 348 13 500 0 354 35 281 58 205 111 126 166 70 199 0 205v-70Z" fill="#D6A34B" />
            <path d="M0 132c70-3 120-28 182-73C270 0 365 10 500 0" stroke="#F7D994" strokeWidth="2" />
          </svg>
          <svg className="pointer-events-none absolute bottom-0 right-0 h-[145px] w-[min(50vw,520px)] sm:h-[200px]" viewBox="0 0 520 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M520 200H0c133-14 217-38 302-83 71-38 141-61 218-55v138Z" fill="#760D19" />
            <path d="M520 91c-88-3-145 18-215 56C220 165 132 190 0 200c145-27 211-52 293-96 79-42 144-62 227-53v40Z" fill="#D6A34B" />
            <path d="M520 95c-89-7-152 20-221 56C220 189 125 198 0 200" stroke="#F7D994" strokeWidth="2" />
          </svg>

          {/* Fine line-art illustrations */}
          <div className="pointer-events-none absolute -left-5 top-[43%] hidden w-[145px] text-[#C28C54]/45 sm:block sm:w-[175px] lg:w-[205px]">
            <LineArtCup className="h-auto w-full" />
          </div>
          <div className="pointer-events-none absolute right-0 top-0 hidden h-[155px] w-[190px] text-[#BD8B50]/45 sm:block sm:h-[190px] sm:w-[240px]">
            <DecorativeLeaves />
          </div>
          <div className="pointer-events-none absolute -right-7 top-[45%] hidden w-[185px] text-[#C28C54]/45 sm:block sm:w-[230px] lg:w-[260px]">
            <LineArtBox className="h-auto w-full" />
          </div>

          {/* Soft landscape along the bottom */}
          <svg className="pointer-events-none absolute bottom-0 left-0 h-[70px] w-full sm:h-[95px]" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 40c130 14 171 47 302 41 112-5 170-45 286-39 113 5 148 45 273 36 117-9 191-50 339-34v56H0V40Z" fill="#E8D6BC" fillOpacity=".42" />
            <path d="M0 59c126-2 194 28 306 25 99-3 156-31 259-26 116 5 178 30 278 24 143-8 225-41 357-27v45H0V59Z" fill="#DCC5A3" fillOpacity=".25" />
          </svg>

          {/* Centered brand and progress */}
          <div className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col items-center px-5 py-8 text-center sm:max-w-[650px] sm:px-8 sm:py-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-1 text-[#641019] drop-shadow-[0_0_14px_rgba(184,121,45,0.34)]">
                <CupSoda size={64} strokeWidth={1.3} className="sm:h-[76px] sm:w-[76px]" />
                <Leaf size={37} className="absolute -right-5 top-4 -rotate-[35deg] fill-[#B8792D] text-[#B8792D] sm:-right-6 sm:top-5 sm:h-[43px] sm:w-[43px]" />
              </div>
              <h1 className="font-serif text-[2.8rem] font-bold leading-[0.82] tracking-[-0.055em] text-[#641019] sm:text-7xl">
                Divyam
                <span className="mt-1 block text-[2.35rem] sm:text-5xl">Enterprises</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-6 flex w-full items-center justify-center gap-2 sm:mt-7 sm:gap-4"
            >
              <span className="h-px w-7 shrink-0 bg-[#B58A3C] sm:w-16" />
              <p className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.14em] text-[#681019] min-[380px]:text-[10px] sm:text-sm sm:tracking-[0.22em]">
                Packaging Solutions for Businesses
              </p>
              <span className="h-px w-7 shrink-0 bg-[#B58A3C] sm:w-16" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-5 grid w-full max-w-[480px] grid-cols-3 divide-x divide-[#B58A3C]/70 sm:mt-6"
            >
              {[
                { icon: Factory, label: <>Manufacturing<br />(ADPS)</> },
                { icon: Package, label: <>Wholesale<br />Distribution</> },
                { icon: Leaf, label: <>Eco-Friendly<br />Packaging</> },
              ].map(({ icon: Icon, label }, index) => (
                <motion.div
                  key={index}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                  className="flex min-w-0 flex-col items-center gap-1.5 px-1.5 sm:gap-2 sm:px-4"
                >
                  <Icon size={32} strokeWidth={1.5} className="text-[#A87527] sm:h-10 sm:w-10" />
                  <p className="text-[10px] font-medium leading-[1.2] text-[#351D17] min-[380px]:text-[11px] sm:text-sm sm:leading-4">{label}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="mt-6 w-full max-w-[390px] sm:mt-7"
            >
              <div className="mb-2 flex justify-center sm:mb-2.5">
                <Leaf size={22} className="fill-[#681019] text-[#681019] sm:h-6 sm:w-6" />
              </div>
              <p className="mb-3 font-serif text-base italic text-[#351D17] sm:mb-3.5 sm:text-xl">Loading Our Website...</p>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#E9D8C1] sm:h-3">
                  <motion.div className="h-full rounded-full bg-[#760D19] shadow-[0_0_12px_rgba(118,13,25,0.58)]" style={{ width: `${progress}%` }} transition={{ duration: 0.15 }} />
                </div>
                <span className="w-9 text-left text-xs font-bold tabular-nums text-[#681019] sm:w-11 sm:text-sm">{progress}%</span>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.main>
    </AnimatePresence>
  )
}
