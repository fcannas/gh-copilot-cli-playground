export default function Hero() {
  return (
    <section className="flex-1 flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-3xl">
        <h1 className="text-6xl md:text-7xl font-light mb-6 tracking-tight">
          Microsoft Build<br />
          <span className="text-2xl md:text-3xl">//localhost:cagliari</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-light mb-8">
          L'evento Microsoft Build arriva a Cagliari. Una giornata dedicata all'AI, al Cloud e alle ultime tecnologie Microsoft.
        </p>
        <div className="flex gap-4 justify-center flex-wrap mb-8">
          <a
            href="https://developer.microsoft.com/it-it/reactor/events/27086/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-black text-white text-lg font-light hover:bg-gray-800 transition"
          >
            Registrati
          </a>
          <a
            href="https://www.eventbrite.it/e/1990114441868?aff=oddtdtcreator"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-black text-black text-lg font-light hover:bg-black hover:text-white transition"
          >
            Lab (Posti Limitati)
          </a>
        </div>
        <p className="text-sm text-gray-500 font-light">
          Lab pratico opzionale con registrazione aggiuntiva
        </p>
      </div>
    </section>
  );
}
