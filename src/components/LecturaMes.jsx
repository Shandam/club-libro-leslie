export default function LecturaMes() {
  return (
    <section className="py-24 px-6 bg-beige">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        <div className="aspect-[2/3] border-4 border-oro/40 shadow-2xl overflow-hidden">
          <img
            src="/libro-del-mes.jpeg"
            alt="Portada del libro del mes"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <p className="uppercase tracking-widest text-oro text-sm mb-3">
            Lectura del 12 de enero 2027
          </p>

          <h2 className="text-3xl md:text-5xl text-violeta mb-6">
            La ciudad de los prodigios
          </h2>

          <p className="italic text-tinta/70 mb-6">
            de Eduardo Mendoza
          </p>

          <p className="text-lg leading-relaxed">
            En el período comprendido entre las dos Exposiciones Universales de Barcelona de 1888 y 1929, 
            con el telón de fondo de una ciudad tumultuosa, agitada y pintoresca, real y ficticia, 
            asistimos a las andanzas de Onofre Bouvila, inmigrante paupérrimo, 
            repartidor de propaganda anarquista y vendedor ambulante de crecepelo,
            y su ascensión a la cima del poder financiero y delictivo. LECTURALIA
          </p>
        </div>

      </div>
    </section>
  )
}