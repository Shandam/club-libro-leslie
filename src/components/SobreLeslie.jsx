export default function SobreLeslie() {
  return (
    <section className="py-24 px-6 bg-beige">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl text-violeta mb-8 ornamento text-center md:text-left">
            Sobre Leslie
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-tinta/90">
            Desde Madrid, Leslie reúne cada mes a lectoras y lectores de distintos
            rincones del mundo para conversar sobre libros con la calma de una
            sobremesa larga. Su club nace del convencimiento de que leer en compañía
            multiplica la experiencia: ilumina pasajes, revela matices y teje
            amistades que atraviesan husos horarios.
          </p>
        </div>
        <div className="flex justify-center">
          <img
            src="/leslie.jpg"
            alt="Leslie, fundadora del Club del Libro"
            className="w-full max-w-sm aspect-square object-cover rounded-full shadow-xl border-4 border-oro/40"
          />
        </div>
      </div>
    </section>
  )
}