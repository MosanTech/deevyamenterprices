
export default function ClientLogo({ client }) {
  return (
    <div
      className="
        flex aspect-[1.2/1] w-full
        items-center justify-center
        overflow-hidden rounded-lg
        border border-[#E6D8BE]
        bg-white p-2
        shadow-[0_2px_7px_rgba(55,35,15,0.06)]
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#C49A43]
        hover:shadow-[0_7px_18px_rgba(55,35,15,0.12)]
        sm:aspect-[1.25/1] sm:rounded-xl sm:p-4
      "
    >
      <img
        src={client.logo}
        alt={client.name}
        loading="lazy"
        className="
          max-h-full max-w-full
          object-contain
          transition-transform duration-500
          hover:scale-105
        "
      />
    </div>
  )
}
