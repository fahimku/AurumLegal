export default function Marquee({ items, speed = 35 }) {
  const doubled = [...items, ...items]

  return (
    <div className="relative overflow-hidden border-y border-gold-100 bg-gold-50 py-4">
      <div className="flex whitespace-nowrap animate-marquee" style={{ animationDuration: `${speed}s` }}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 mx-8 text-sm font-medium text-gold-700">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
