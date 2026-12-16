export default function ClientLogo({ client }) {
  return (
    <div className="flex h-28 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sand/70 bg-white shadow-soft sm:h-32 sm:w-48">
      <img src={client.logo} alt={client.name} loading="lazy" className="h-full w-full object-contain" />
    </div>
  )
}
