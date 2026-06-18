import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Schedule from "@/components/Schedule";
import Location from "@/components/Location";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-6 px-4 border-b border-gray-200">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-sm font-light tracking-widest text-gray-600">
            build //localhost:cagliari
          </h1>
        </div>
      </header>
      <main className="flex-1">
        <Hero />
        <Countdown />
        <Schedule />
        <Location />
      </main>
      <footer className="py-8 px-4 border-t border-gray-200 text-center text-gray-600 font-light">
        <div className="max-w-3xl mx-auto">
          <p>© 2026 build //localhost:cagliari. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
