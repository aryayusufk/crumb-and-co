import { formatRupiah } from '../data/menu'

export default function MenuCard({ item }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-sand bg-white shadow-card">
      <img
        src={item.image}
        alt={item.alt}
        width="800"
        height="600"
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-col gap-2 p-5">
        <h3 className="text-h3 text-cocoa">{item.name}</h3>
        <p className="text-small text-mocha">{item.description}</p>
        <p className="flex items-end justify-between">
          <span className="text-price text-cocoa">{formatRupiah(item.price)}</span>
          <span className="text-small text-mocha">{item.unit}</span>
        </p>
      </div>
    </article>
  )
}