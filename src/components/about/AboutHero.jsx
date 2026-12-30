import aboutHeroBg from '../../assets/hero/about-hero-bg.png'

export default function AboutHero() {
  return (
    <section className="w-full px-2 pb-4 pt-2 sm:px-3 lg:px-4" aria-label="About Divyam Enterprises">
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(91,48,20,0.10)] sm:rounded-2xl">
        <img
          src={aboutHeroBg}
          alt="Divyam Enterprises and ADPS Packaging Co."
          className="absolute inset-0 block h-full w-full object-cover"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}
