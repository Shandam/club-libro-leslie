export default function Inscripcion() {
  return (
    <section id="inscripcion" className="py-24 px-6 bg-beige text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl text-violeta mb-6 ornamento">
          ¿Nos acompañas?
        </h2>
        <p className="text-lg mb-10 text-tinta/80">
          Escríbenos y reserva tu lugar en el próximo encuentro.
          Un café o un té, un libro y buena compañía te esperan.
        </p>
        <a
          href="mailto:clubdellibrodeleslie@gmail.com"
          className="inline-block bg-violeta hover:bg-lavanda text-papel font-semibold px-10 py-4 rounded-full transition-colors shadow-lg text-lg"
        >
          Quiero unirme
        </a>
      </div>
    </section>
  )
}