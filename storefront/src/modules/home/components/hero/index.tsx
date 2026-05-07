const Hero = () => {
  return (
    <div className="relative min-h-[78vh] w-full border-b-2 border-black bg-black">
      <div
        className="h-[78vh] w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/true-underground-tees-hero.jpg')" }}
        role="img"
        aria-label="True Underground Tees hero image"
      />
      <p className="absolute bottom-10 left-1/2 w-full -translate-x-1/2 px-6 text-center text-2xl font-extrabold uppercase tracking-wide text-pink-500 sm:text-4xl">
        New shirts every three days
      </p>
    </div>
  )
}

export default Hero
