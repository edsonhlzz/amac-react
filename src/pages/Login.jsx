import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Pagina from '../components/Pagina'
import CampoFormulario from '../components/CampoFormulario'

export default function Login() {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const navigate = useNavigate()

  async function entrar(e) {
    e.preventDefault()
    setMensaje('')
    setEnviando(true)
    const { error } = await supabase.auth.signInWithPassword({ email: correo, password: contrasena })
    setEnviando(false)
    if (error) setMensaje('Correo o contraseña incorrectos.') // no decir cuál falló
    else navigate('/')
  }

  return (
    <Pagina estrecha>
      <div className="auth">
        <form className="auth-card" onSubmit={entrar}>
          <div className="auth-card__header">
            <h1 className="auth-card__title">Iniciar sesión</h1>
            <p className="auth-card__subtitle">Entra para postularte o administrar tus vacantes.</p>
          </div>

          <div className="auth-card__fields">
            <CampoFormulario id="correo" etiqueta="Correo electrónico" tipo="email" autoComplete="email"
              required value={correo} onChange={(e) => setCorreo(e.target.value)} />
            <CampoFormulario id="contrasena" etiqueta="Contraseña" tipo="password" autoComplete="current-password"
              required value={contrasena} onChange={(e) => setContrasena(e.target.value)} />
          </div>

          {mensaje && <p role="alert" className="info-note">{mensaje}</p>}

          <button type="submit" className="btn btn--accent btn--lg btn--block" disabled={enviando}>Entrar</button>

          <p className="auth-card__switch">
            <span className="auth-card__switch-text">¿Aún no tienes cuenta?</span>
            <Link className="auth-card__switch-link" to="/registro">Regístrate aquí</Link>
          </p>
        </form>
      </div>
    </Pagina>
  )
}