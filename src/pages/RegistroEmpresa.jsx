import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Pagina from '../components/Pagina'
import CampoFormulario from '../components/CampoFormulario'

export default function RegistroEmpresa() {
  const [datos, setDatos] = useState({ nombre: '', giro: '', telefono: '', correo: '', contrasena: '' })
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [listo, setListo] = useState(false)
  const cambiar = (c) => (e) => setDatos({ ...datos, [c]: e.target.value })

  async function registrar(e) {
    e.preventDefault()
    setMensaje('')
    setEnviando(true)
    const { error } = await supabase.auth.signUp({
      email: datos.correo,
      password: datos.contrasena,
      options: { data: { rol: 'empresa', nombre: datos.nombre, giro: datos.giro, telefono: datos.telefono } },
    })
    setEnviando(false)
    if (error?.code === 'user_already_exists') setMensaje('Ese correo ya está registrado.')
    else if (error) setMensaje('No se pudo completar el registro. Revisa tus datos e intenta de nuevo.')
    else setListo(true)
  }

  if (listo) {
    return (
      <Pagina estrecha>
        <div className="auth-card">
          <h1 className="auth-card__title">¡Registro completado!</h1>
          <p>Tu empresa ya puede publicar vacantes.</p>
          <Link className="btn btn--lg btn--block" to="/empresa/publicar">Publicar mi primera vacante</Link>
        </div>
      </Pagina>
    )
  }

  return (
    <Pagina estrecha>
      <form className="auth-card" onSubmit={registrar}>
        <div className="auth-card__header">
          <h1 className="auth-card__title">Registro de empresa</h1>
          <p className="auth-card__subtitle">Crea tu cuenta para publicar vacantes.</p>
        </div>
        <div className="auth-card__fields">
          <CampoFormulario id="nombre" etiqueta="Nombre de la empresa" required value={datos.nombre} onChange={cambiar('nombre')} />
          <CampoFormulario id="giro" etiqueta="Giro" required value={datos.giro} onChange={cambiar('giro')} />
          <CampoFormulario id="telefono" etiqueta="Teléfono" tipo="tel" autoComplete="tel" required value={datos.telefono} onChange={cambiar('telefono')} />
          <CampoFormulario id="correo" etiqueta="Correo electrónico" tipo="email" autoComplete="email" required value={datos.correo} onChange={cambiar('correo')} />
          <CampoFormulario id="contrasena" etiqueta="Contraseña" tipo="password" autoComplete="new-password" minLength={8} required
            ayuda="Mínimo 8 caracteres." value={datos.contrasena} onChange={cambiar('contrasena')} />
        </div>
        {mensaje && <p role="alert" className="info-note">{mensaje}</p>}
        <button type="submit" className="btn btn--accent btn--lg btn--block" disabled={enviando}>Registrar empresa</button>
        <p className="auth-card__switch">
          <span className="auth-card__switch-text">¿Ya tienes cuenta?</span>
          <Link className="auth-card__switch-link" to="/login">Inicia sesión</Link>
        </p>
      </form>
    </Pagina>
  )
}