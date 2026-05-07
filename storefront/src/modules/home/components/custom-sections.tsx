import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

const categories = ["sprints", "t-shirts", "long sleeves"]

export default function CustomSections({
  collections,
}: {
  collections: HttpTypes.StoreCollection[]
}) {
  const products = collections.flatMap((c) => c.products || [])
  const random = products[Math.floor(Math.random() * Math.max(products.length, 1))]

  return (
    <section className="content-container py-12">
      <div className="mb-10">
        <h3 className="text-2xl font-bold uppercase">Shop by category</h3>
        <div className="mt-4 grid grid-cols-2 gap-4 small:grid-cols-4">
          {categories.map((category) => (
            <LocalizedClientLink
              key={category}
              href={`/store?q=${encodeURIComponent(category)}`}
              className="rounded-md border-2 border-black bg-white px-4 py-6 text-center text-lg font-bold uppercase hover:bg-black hover:text-white"
            >
              {category}
            </LocalizedClientLink>
          ))}
          <div className="rounded-md border-2 border-black bg-zinc-900 px-4 py-6 text-center text-lg font-bold uppercase text-white">
            Premium 🔒
            <p className="mt-2 text-xs font-normal normal-case text-zinc-300">
              Subscribe to unlock premium drops.
            </p>
          </div>
        </div>
      </div>

      {random && (
        <div className="rounded-md border-2 border-black bg-[#62ff9d] p-6 text-black">
          <p className="text-sm font-semibold uppercase">Random product selector</p>
          <h4 className="mt-2 text-2xl font-black">{random.title}</h4>
          <LocalizedClientLink
            href={`/products/${random.handle}`}
            className="mt-4 inline-block rounded bg-black px-4 py-2 text-sm font-bold text-white"
          >
            View random pick
          </LocalizedClientLink>
        </div>
      )}
    </section>
  )
}
