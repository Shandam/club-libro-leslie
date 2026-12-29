import Hero from './components/Hero.jsx'
import SobreLeslie from './components/SobreLeslie.jsx'
import ComoFunciona from './components/ComoFunciona.jsx'
import LecturaMes from './components/LecturaMes.jsx'
import Colaboraciones from './components/Colaboraciones.jsx'
import Comunidad from './components/Comunidad.jsx'
import Testimonios from './components/Testimonios.jsx'
import Inscripcion from './components/Inscripcion.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <main>
      <Hero />
      <SobreLeslie />
      <ComoFunciona />
      <LecturaMes />
      <Colaboraciones />
      <Comunidad />
      <Testimonios />
      <Inscripcion />
      <Footer />
    </main>
  )
}