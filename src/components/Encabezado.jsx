import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import Icono from './Icono'

export default function Encabezado() {
  const [abierto, setAbierto] = useState(false)
  const { perfil } = useAuth()
  const navigate = useNavigate()

  async function salir() {
    await supabase.auth.signOut()
    setAbierto(false)
    navigate('/')
  }

  const enlace = (to, texto) => (
    <li className="site-nav__item">
      <NavLink className="site-nav__link" to={to} end>{texto}</NavLink>
    </li>
  )

  return (
    <header className="site-header">
      <a className="skip-link" href="#principal">Saltar al contenido principal</a>
      <div className="site-header__inner">
        <Link to="/" className="site-header__brand">
          <img className="site-header__logo" src="/img/amac-logo.png"
            alt="AMAC Bolsa de Trabajo, ir al inicio" width="442" height="75" />
        </Link>

        <button type="button" className="site-header__toggle" aria-expanded={abierto}
          aria-controls="site-nav" onClick={() => setAbierto(!abierto)}>
          <span className="site-header__toggle-bar" />
          <span className="site-header__toggle-bar" />
          <span className="site-header__toggle-bar" />
          <span className="visually-hidden">Menú</span>
        </button>

        <nav id="site-nav" aria-label="Navegación principal"
          className={abierto ? 'site-nav site-nav--open' : 'site-nav'}>
          <ul className="site-nav__list" onClick={(e) => { if (e.target.closest('a')) setAbierto(false) }}>
            {enlace('/', 'Buscar empleos')}

            {!perfil && (
              <li className="site-nav__item">
                <details className="site-nav__submenu">
                  <summary className="site-nav__link">
                    Registro <Icono nombre="chevron" className="site-nav__chevron" />
                  </summary>
                  <ul className="site-nav__sublist">
                    <li><Link className="site-nav__sublink" to="/registro">Registrar candidato</Link></li>
                    <li><Link className="site-nav__sublink" to="/registro-empresa">Registrar empresa</Link></li>
                  </ul>
                </details>
              </li>
            )}

            {!perfil && enlace('/login', 'Iniciar sesión')}

            {perfil?.rol === 'candidato' && enlace('/mis-solicitudes', 'Mis solicitudes')}

            {perfil?.rol === 'empresa' && enlace('/empresa/vacantes', 'Mis vacantes')}
            {perfil?.rol === 'empresa' && enlace('/empresa/publicar', 'Publicar vacante')}
            {perfil?.rol === 'empresa' && enlace('/empresa/solicitudes', 'Solicitudes recibidas')}

            {perfil && (
              <li className="site-nav__item">
                <button type="button" className="site-nav__link" onClick={salir}>Cerrar sesión</button>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}