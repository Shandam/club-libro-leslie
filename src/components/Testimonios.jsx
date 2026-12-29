const testimonios = [
  { t: "Excelente grupo de intercambio de intereses, cultura, aprendizaje y amistad.", a: "Sandra, Italia" },
  { t: "Está muy bien dirigido y los integrantes son lo máximo de inteligencia, conocimientos, cordialidad, respeto, participación.", a: "Niurka, París" },
  { t: "Un espacio grato para compartir esos buenos momentos con un libro.", a: "Cristina, Caracas" },
]

export default function Testimonios() {
  return (
    <section className="py-24 px-6 bg-papel">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl text-center text-violeta mb-16 ornamento">
          Lo que dicen las lectoras
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {testimonios.map((x, i) => (
            <blockquote key={i} className="bg-beige/60 p-8 rounded-lg border-l-4 border-oro">
              <p className="italic text-lg mb-4">"{x.t}"</p>
              <footer className="text-violeta font-medium">— {x.a}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}