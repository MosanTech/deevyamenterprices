
import { motion } from 'framer-motion'

import barbeque from '../../../assets/clients/barbeque-nation.webp'
import centrePoint from '../../../assets/clients/centre-point.webp'
import corridorSeven from '../../../assets/clients/corridor-seven.webp'
import essentia from '../../../assets/clients/essentia.webp'
import hilton from '../../../assets/clients/hilton-garden-inn.webp'
import hitchki from '../../../assets/clients/hitchki.webp'
import lalamama from '../../../assets/clients/lalamama-brewing.webp'
import leMeridien from '../../../assets/clients/le-meridien.webp'
import panino from '../../../assets/clients/panino.webp'
import pride from '../../../assets/clients/pride-hotels.webp'
import radisson from '../../../assets/clients/radisson-blu.webp'
import saavan from '../../../assets/clients/saavan-hotel.webp'
import sayaji from '../../../assets/clients/sayaji.webp'
import taj from '../../../assets/clients/taj-safaris.webp'

const clients = [
  { name: 'Radisson Blu', logo: radisson },
  { name: 'Le Meridien', logo: leMeridien },
  { name: 'Essentia', logo: essentia },
  { name: 'Hilton Garden Inn', logo: hilton },
  { name: 'Pride Hotels', logo: pride },
  { name: 'Centre Point', logo: centrePoint },
  { name: 'Taj Safaris', logo: taj },
  { name: 'Saavan Hotel', logo: saavan },
  { name: 'Sayaji', logo: sayaji },
  { name: 'Barbeque Nation', logo: barbeque },
  { name: 'Corridor Seven', logo: corridorSeven },
  { name: 'Panino', logo: panino },
  { name: 'Hitchki', logo: hitchki },
  { name: 'Lalamama Brewing Company', logo: lalamama },
]

export default function ClientsMarquee() {
  return (
    <section
      className="relative w-full overflow-hidden bg-transparent py-5 sm:py-7 lg:py-9"
      aria-label="Our clients"
    >
      {/* Infinite Logo Track */}
      <div className="clients-marquee flex w-max">

        {/* First Group */}
        <div className="clients-group flex shrink-0 items-center">
          {clients.map((client) => (
            <motion.div
              key={client.name}
              whileHover={{ y: -4, scale: 1.035 }}
              className="
                group mx-1 flex h-[68px] w-[104px] shrink-0
                items-center justify-center
                bg-transparent px-2 py-2
                transition-all duration-300
                sm:mx-2 sm:h-[115px] sm:w-[160px] sm:px-5
                lg:mx-2.5 lg:h-[130px] lg:w-[185px]
              "
            >
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                draggable="false"
                className="
                  max-h-[48px] max-w-full object-contain
                  transition-transform duration-500
                  group-hover:scale-105
                  sm:max-h-[78px]
                  lg:max-h-[90px]
                "
              />
            </motion.div>
          ))}
        </div>

        {/* Duplicate Group: Seamless Infinite Loop */}
        <div
          className="clients-group flex shrink-0 items-center"
          aria-hidden="true"
        >
          {clients.map((client) => (
            <div
              key={`duplicate-${client.name}`}
              className="
                mx-1 flex h-[68px] w-[104px] shrink-0
                items-center justify-center
                bg-transparent px-2 py-2
                sm:mx-2 sm:h-[115px] sm:w-[160px] sm:px-5
                lg:mx-2.5 lg:h-[130px] lg:w-[185px]
              "
            >
              <img
                src={client.logo}
                alt=""
                loading="lazy"
                draggable="false"
                className="max-h-[48px] max-w-full object-contain sm:max-h-[78px] lg:max-h-[90px]"
              />
            </div>
          ))}
        </div>

      </div>

      {/* Smooth Infinite Animation */}
      <style>{`
        .clients-marquee {
          width: max-content;
          animation: clients-infinite 55s linear infinite;
          will-change: transform;
        }

        .clients-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes clients-infinite {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .clients-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
