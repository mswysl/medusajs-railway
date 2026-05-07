import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function WishlistPage() {
  return (
    <div className="content-container py-14">
      <h1 className="text-3xl font-black uppercase">Wishlist</h1>
      <p className="mt-3 max-w-xl text-ui-fg-subtle">
        Save your favorite products by using your browser bookmark or account notes while full wishlist sync is being finalized.
      </p>
      <LocalizedClientLink href="/store" className="mt-6 inline-block rounded bg-black px-4 py-2 text-white">
        Browse products
      </LocalizedClientLink>
    </div>
  )
}
