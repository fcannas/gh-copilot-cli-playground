export default function Hero() {
  return (
    <section className="flex-1 flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-3xl">
        <h1 className="text-6xl md:text-7xl font-light mb-6 tracking-tight">
          build //localhost:cagliari
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-light mb-8">
          Join us for a day of innovation, collaboration, and building together
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#schedule"
            className="px-8 py-3 bg-black text-white text-lg font-light hover:bg-gray-800 transition"
          >
            View Schedule
          </a>
          <a
            href="#location"
            className="px-8 py-3 border border-black text-black text-lg font-light hover:bg-black hover:text-white transition"
          >
            Location
          </a>
        </div>
      </div>
    </section>
  );
}
