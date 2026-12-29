const paises = [
  { b: "🇪🇸", n: "España" },
  { b: "🇻🇪", n: "Venezuela" },
  { b: "🇦🇷", n: "Argentina" },
  { b: "🇫🇷", n: "Francia" },
  { b: "🇮🇹", n: "Italia" },
  { b: "🇬🇧", n: "Inglaterra" },
]

export default function Comunidad() {
  return (
    <section className="py-24 px-6 bg-beige">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl text-violeta mb-6 ornamento">
          Una comunidad sin fronteras
        </h2>
        <p className="max-w-2xl mx-auto text-lg mb-14 text-tinta/80 italic">
          Varios países, un mismo libro abierto.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {paises.map(p => (
            <div key={p.n} className="bg-papel rounded-lg p-6 shadow-md border border-oro/20">
              <div className="text-4xl mb-2">{p.b}</div>
              <p className="text-tinta font-medium">{p.n}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}