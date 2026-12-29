export default function Footer() {
  return (
    <footer className="bg-tinta text-papel py-12 px-6 text-center">
      <p className="font-serif text-2xl mb-4">Club del Libro de Leslie</p>
      <p className="italic text-papel/70 mb-6">Leer en compañía, aunque el mundo nos separe.</p>
      <p className="text-sm text-papel/50">
        © {new Date().getFullYear()} · Dirigido por Leslie desde Madrid
      </p>
    </footer>
  )
}