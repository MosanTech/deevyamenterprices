
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import lostBunny from '../../assets/Error/lost-bunny.webp'

const float = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

const bunnyFloat = {
  animate: {
    y: [0, -10, 0],
    scale: [1, 0.96, 1],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

function Cloud({ className = '' }) {
  return (
    <motion.div
      variants={float}
      animate="animate"
      className={`absolute ${className}`}
    >
      <svg viewBox="0 0 120 55" fill="none" className="w-full">
        <path
          d="M12 42C-2 35 7 20 22 21C23 7 43 3 53 17C64 4 83 11 83 24C105 17 119 29 111 42C103 52 24 53 12 42Z"
          fill="#DDF6FF"
        />
      </svg>
    </motion.div>
  )
}

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#800000] p-3 sm:p-5">
      <section className="relative mx-auto flex min-h-[calc(100vh-24px)] max-w-[1800px] items-center justify-center overflow-hidden rounded-[24px] border border-white/15 bg-[radial-gradient(ellipse_at_20%_25%,#A32626_0%,transparent_45%),radial-gradient(ellipse_at_85%_20%,#4A0909_0%,transparent_48%),linear-gradient(135deg,#800000_0%,#650000_48%,#360000_100%)] px-5 py-14 sm:min-h-[calc(100vh-40px)] sm:rounded-[30px]">

        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_55%)]" />

        {/* Clouds */}
        <Cloud className="left-[8%] top-[22%] w-24 sm:w-32" />
        <Cloud className="right-[12%] top-[17%] w-20 sm:w-28" />
        <Cloud className="bottom-[24%] left-[18%] w-24 sm:w-32" />

        {/* Hanging left number */}
        <motion.div
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[9%] top-[34%] hidden sm:block"
        >
          <div className="mx-auto h-10 w-px bg-[#DDF6FF]/80" />
          <span className="block -rotate-12 font-serif text-8xl font-bold text-[#E8F8FF]">
            4
          </span>
        </motion.div>

        {/* Hanging right number */}
        <motion.div
          animate={{ rotate: [5, -5, 5] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[10%] top-[30%] hidden sm:block"
        >
          <div className="mx-auto h-10 w-px bg-[#DDF6FF]/80" />
          <span className="block rotate-12 font-serif text-8xl font-bold text-[#B8F0F1]">
            4
          </span>
        </motion.div>

        {/* Main Content */}
        <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">

          {/* Bunny Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative flex w-full justify-center"
          >
            <motion.img
              src={lostBunny}
              alt="A little lost bunny sitting on a floating island"
              variants={bunnyFloat}
              animate="animate"
              className="relative z-10 h-auto w-[230px] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.2)] sm:w-[310px] md:w-[350px]"
            />
          </motion.div>

          {/* 404 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="-mt-12 flex items-center justify-center gap-2 sm:-mt-16 sm:gap-5"
          >
            <span className="font-serif text-[6rem] font-bold leading-none text-[#FFE7BD] sm:text-[9rem] md:text-[11rem]">
              4
            </span>
            <span className="font-serif text-[6rem] font-bold leading-none text-[#FFE7BD] sm:text-[9rem] md:text-[11rem]">
              0
            </span>
            <span className="font-serif text-[6rem] font-bold leading-none text-[#FFE7BD] sm:text-[9rem] md:text-[11rem]">
              4
            </span>
          </motion.div>

          {/* Message */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-5 font-serif text-xs italic tracking-wide text-[#E4F7FF] sm:text-sm"
          >
            Oh no! Our Little Bunny was lost :(
          </motion.p>

          {/* Home Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-6"
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-xs font-semibold text-[#800000] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#FBF7EF] hover:shadow-xl"
            >
              Send Bunny Home
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
