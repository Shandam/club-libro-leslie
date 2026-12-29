export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 bg-papel">
      <img src="/logo.jpg" alt="Club del Libro de Leslie" className="w-64 md:w-80 rounded-lg shadow-xl mb-10" />
      <h1 className="text-4xl md:text-6xl text-tinta max-w-3xl leading-tight">
        Un club donde los libros <span className="italic text-violeta">acortan distancias</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg md:text-xl text-tinta/80 italic">
        Leemos en compañía desde Madrid, Caracas, Buenos Aires, París, Roma y Londres.
      </p>
      <a href="#inscripcion" className="mt-10 inline-block border-2 border-violeta text-violeta hover:bg-violeta hover:text-papel font-semibold px-8 py-3 rounded-full transition-colors shadow-lg">
        Únete al próximo encuentro
      </a>
    </section>
  )
}