import { useState } from 'react'
import Icono from './Icono'

const TELEFONO_AMAC = '8100000000'

export default function Pie() {
  const [alto, setAlto] = useState(false)

  function alternarContraste() {
    const nuevo = !alto
    setAlto(nuevo)
    if (nuevo) document.documentElement.setAttribute('data-contraste', 'alto')
    else document.documentElement.removeAttribute('data-contraste')
  }

  return (
    <>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <section>
            <h2 className="site-footer__title">AMAC</h2>
            <p className="site-footer__text">
              Bolsa de trabajo que conecta a adultos mayores con empresas que valoran su experiencia.
            </p>
          </section>
          <address className="site-footer__contact">
            <h2 className="site-footer__title">Contacto</h2>
            <a className="site-footer__link" href={`tel:${TELEFONO_AMAC}`}>{TELEFONO_AMAC}</a>
          </address>
          <section>
            <h2 className="site-footer__title">Accesibilidad</h2>
            <button type="button" className="contrast-toggle" aria-pressed={alto} onClick={alternarContraste}>
              Alto contraste
            </button>
          </section>
          <p className="site-footer__legal">© 2026 AMAC. Todos los derechos reservados.</p>
        </div>
      </footer>

      <a className="help-fab" href={`tel:${TELEFONO_AMAC}`} aria-label="Llamar a AMAC">
        <Icono nombre="telefono" className="help-fab__icon" />
      </a>
    </>
  )
}