import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Pagina from '../components/Pagina'
import CampoFormulario from '../components/CampoFormulario'

const VACIO = { nombre: '', correo: '', contrasena: '', telefono: '', edad: '', colonia: '', experiencia: '' }

export default function RegistroCandidato() {
  const [datos, setDatos] = useState(VACIO)
  const [terminos, setTerminos] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [listo, setListo] = useState(false)

  const cambiar = (campo) => (e) => setDatos({ ...datos, [campo]: e.target.value })

  async function registrar(e) {
    e.preventDefault()
    setMensaje('')
    if (!terminos) return setMensaje('Debes aceptar los términos y condiciones para registrarte.')
    if (Number(datos.edad) < 18) return setMensaje('Debes tener al menos 18 años.')

    setEnviando(true)
    const { error } = await supabase.auth.signUp({
      email: datos.correo,
      password: datos.contrasena,
      options: {
        data: {
          rol: 'candidato',
          nombre: datos.nombre,
          telefono: datos.telefono,
          edad: datos.edad,
          colonia: datos.colonia,
          experiencia: datos.experiencia,
        },
      },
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
          <p>Tu cuenta debe ser aprobada por AMAC antes de que puedas postularte. Mientras tanto, puedes ver las vacantes.</p>
          <Link className="btn btn--lg btn--block" to="/">Ver vacantes</Link>
        </div>
      </Pagina>
    )
  }

  return (
    <Pagina estrecha>
      <form className="auth-card" onSubmit={registrar}>
        <div className="auth-card__header">
          <h1 className="auth-card__title">Registro de candidato</h1>
          <p className="auth-card__subtitle">Llena tus datos para crear tu cuenta.</p>
        </div>

        <div className="auth-card__fields">
          <CampoFormulario id="nombre" etiqueta="Nombre completo" autoComplete="name" required
            value={datos.nombre} onChange={cambiar('nombre')} />
          <CampoFormulario id="correo" etiqueta="Correo electrónico" tipo="email" autoComplete="email" required
            value={datos.correo} onChange={cambiar('correo')} />
          <CampoFormulario id="contrasena" etiqueta="Contraseña" tipo="password" autoComplete="new-password"
            minLength={8} required ayuda="Mínimo 8 caracteres." value={datos.contrasena} onChange={cambiar('contrasena')} />
          <CampoFormulario id="telefono" etiqueta="Teléfono" tipo="tel" autoComplete="tel" required
            value={datos.telefono} onChange={cambiar('telefono')} />
          <CampoFormulario id="edad" etiqueta="Edad" tipo="number" min={18} max={120} required
            value={datos.edad} onChange={cambiar('edad')} />
          <CampoFormulario id="colonia" etiqueta="Colonia" required value={datos.colonia} onChange={cambiar('colonia')} />
          <CampoFormulario id="experiencia" etiqueta="Experiencia laboral" tipo="textarea" required
            value={datos.experiencia} onChange={cambiar('experiencia')} />

          <label className="notice">
            <input type="checkbox" className="notice__checkbox" checked={terminos}
              onChange={(e) => setTerminos(e.target.checked)} />
            <span className="notice__text">Acepto los términos y condiciones y el aviso de privacidad.</span>
          </label>
        </div>

        {mensaje && <p role="alert" className="info-note">{mensaje}</p>}

        <button type="submit" className="btn btn--accent btn--lg btn--block" disabled={enviando}>
          Completar registro
        </button>

        <p className="auth-card__switch">
          <span className="auth-card__switch-text">¿Ya tienes cuenta?</span>
          <Link className="auth-card__switch-link" to="/login">Inicia sesión</Link>
        </p>
      </form>
    </Pagina>
  )
}