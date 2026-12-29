export default function Colaboraciones() {
  return (
    <section id="colaboraciones" className="py-24 px-6 bg-papel">
      <div className="max-w-6xl mx-auto">
        <p className="text-center uppercase tracking-widest text-oro text-sm mb-3">
          Colaboraciones & proyectos especiales
        </p>
        <h2 className="text-3xl md:text-5xl text-center text-violeta mb-4 ornamento">
          Voces del club
        </h2>
        <p className="text-center max-w-2xl mx-auto text-tinta/80 mb-16 italic">
          Un espacio dedicado a los proyectos literarios que nacen entre las personas participantes
          del club y que merecen ser leídos, celebrados y compartidos.
        </p>

        <article className="grid md:grid-cols-2 gap-12 items-center bg-beige/60 p-8 md:p-12 rounded-lg border border-oro/30 shadow-lg">
          <div className="aspect-[9/16] overflow-hidden rounded-md shadow-xl border-4 border-oro/40">
            <img
              src="/cuentagotas.jpeg"
              alt="A cuentagotas y algo más"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="uppercase tracking-widest text-violeta text-xs mb-3">
              Proyecto destacado
            </p>
            <h3 className="font-serif text-3xl md:text-4xl text-violeta mb-4">
              A cuentagotas y algo más…
            </h3>
            <p className="italic text-tinta/70 mb-6">
              Un proyecto de una de nuestras participantes: Sandra Bucci.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Una obra que, como su título sugiere, se bebe despacio: textos breves,
              imágenes delicadas y una sensibilidad que convierte lo cotidiano en
              materia poética. Un homenaje a la escritura paciente, a la mirada atenta
              y al gesto de compartir lo íntimo con quienes también leen con el alma.
            </p>
            <a
              href="#"
              className="inline-block border-2 border-violeta text-violeta hover:bg-violeta hover:text-papel font-semibold px-6 py-2 rounded-full transition-colors"
            >
              Conocer el proyecto
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}