const pasos = [
  { n: "I", t: "Elegimos los libros", d: "Cada quince días proponemos una lectura: novela, poesía, ensayo o relatos." },
  { n: "II", t: "Leemos a nuestro ritmo", d: "Durante dos semanas, cada quien avanza desde su rincón del mundo." },
  { n: "III", t: "Nos reunimos online", d: "Dos tardes, los días martes conversamos por videollamada, con café o té y marcadores." },
  { n: "IV", t: "Dejamos huella", d: "Compartimos citas, impresiones y recomendaciones en nuestro espacio común." },
]

export default function ComoFunciona() {
  return (
    <section className="py-24 px-6 bg-papel">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl text-center text-violeta mb-16 ornamento">Cómo funciona</h2>
        <div className="grid md:grid-cols-4 gap-10">
          {pasos.map(p => (
            <div key={p.n} className="text-center">
              <div className="font-serif text-5xl text-oro mb-4">{p.n}</div>
              <h3 className="text-xl text-violeta mb-3">{p.t}</h3>
              <p className="text-tinta/80">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
