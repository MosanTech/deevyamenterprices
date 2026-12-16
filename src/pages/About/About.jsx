import PageIntro from '../../components/common/PageIntro'
import shop from '../../assets/showroom/divyam-shop-front.webp'
import factory from '../../assets/factory/paper-cup-manufacturing.webp'

export default function About() {
  return <>
    <PageIntro title="About Divyam Enterprises" text="Wholesale supplier of disposable products, food packaging and hospitality supplies, backed by our own manufacturing unit, ADPS Packaging Co." />
    <section className="container-x section-y grid gap-8 md:grid-cols-2">
      <figure><img src={shop} alt="Divyam Enterprises shop front" className="aspect-[16/10] w-full rounded-3xl object-cover" /><figcaption className="mt-3 text-sm text-bark-soft">Divyam Enterprises: wholesale and distribution.</figcaption></figure>
      <figure><img src={factory} alt="ADPS paper cup manufacturing" className="aspect-[16/10] w-full rounded-3xl object-cover" /><figcaption className="mt-3 text-sm text-bark-soft">ADPS Packaging Co.: paper cup and paper glass manufacturing.</figcaption></figure>
      <p className="max-w-prose leading-relaxed text-bark-soft md:col-span-2 md:mx-auto">Divyam Enterprises handles wholesale and distribution. ADPS Packaging Co. is our manufacturing company, with its factory in the village, specializing in paper glasses and paper cups.</p>
    </section>
  </>
}
