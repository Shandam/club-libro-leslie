const testimonios = [
  { t: "Encontré en este club una forma distinta de leer: más lenta, más honda, más compartida.", a: "María, Buenos Aires" },
  { t: "Cada sesión es una ventana a otras miradas. Salgo con el libro iluminado de otra manera.", a: "Claudia, París" },
  { t: "Leslie tiene el don de hacer sentir a todas cercanas, aunque medien miles de kilómetros.", a: "Ana, Caracas" },
]

export default function Testimonios() {
  return (
    <section className="py-24 px-6 bg-papel">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl text-center text-rojo mb-16 ornamento">
          Lo que dicen las lectoras
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {testimonios.map((x, i) => (
            <blockquote key={i} className="bg-beige/60 p-8 rounded-lg border-l-4 border-oro">
              <p className="italic text-lg mb-4">"{x.t}"</p>
              <footer className="text-azul font-medium">— {x.a}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}