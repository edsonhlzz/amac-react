import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import Pagina from '../components/Pagina'
import Icono from '../components/Icono'

const aLista = (texto) => texto.split('\n').map((l) => l.trim()).filter(Boolean)

export default function DetalleVacante() {
  const { id } = useParams()
  const { sesion, perfil } = useAuth()
  const [vacante, setVacante] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const dialogo = useRef(null)

  useEffect(() => {
    async function cargar() {
      setCargando(true)
      const { data } = await supabase
        .from('vacantes')
        .select('*, empresa:perfiles(nombre)')
        .eq('id', id)
        .maybeSingle()
      setVacante(data)
      setCargando(false)
    }
    cargar()
  }, [id])

  async function postular() {
    setMensaje('')
    setEnviando(true)
    const { error } = await supabase
      .from('solicitudes')
      .insert({ vacante_id: vacante.id, candidato_id: sesion.user.id })
    setEnviando(false)

    if (error?.code === '23505') setMensaje('Ya te postulaste a esta vacante.')
    else if (error) setMensaje('Tu registro aún no ha sido aprobado por AMAC. Por favor espera.')
    else dialogo.current.showModal()
  }

  if (cargando) return <Pagina><p role="status">Cargando vacante…</p></Pagina>

  if (!vacante) {
    return (
      <Pagina>
        <div className="empty-state">
          <p className="empty-state__title">Esta vacante no está disponible</p>
          <Link className="btn" to="/">Regresar al listado</Link>
        </div>
      </Pagina>
    )
  }

  const puedePostular = perfil?.rol === 'candidato'

  return (
    <Pagina>
      <Link className="btn btn--outline back-link" to="/">Regresar al listado</Link>

      <article className="job-detail">
        <header className="job-detail__header">
          <h1 className="job-detail__title">{vacante.titulo}</h1>
          <p className="job-detail__company">{vacante.empresa?.nombre}</p>
        </header>

        <dl className="job-detail__info">
          <div className="job-detail__info-row">
            <dt className="job-detail__info-label">Ubicación: </dt>
            <dd className="job-detail__info-value">{vacante.ubicacion}</dd>
          </div>
          <div className="job-detail__info-row">
            <dt className="job-detail__info-label">Horario: </dt>
            <dd className="job-detail__info-value">{vacante.horario}</dd>
          </div>
          <div className="job-detail__info-row">
            <dt className="job-detail__info-label">Sueldo: </dt>
            <dd className="job-detail__info-value">
              ${Number(vacante.sueldo).toLocaleString('es-MX')} mensuales
            </dd>
          </div>
        </dl>

        <hr className="job-detail__divider" />

        <section className="job-detail__section">
          <h2 className="job-detail__section-title">Descripción</h2>
          <p className="job-detail__text">{vacante.descripcion}</p>
        </section>

        <section className="job-detail__section">
          <h2 className="job-detail__section-title">Requisitos</h2>
          <ul className="requirements">
            {aLista(vacante.requisitos).map((r, i) => <li key={i} className="requirements__item">{r}</li>)}
          </ul>
        </section>

        <section className="job-detail__section">
          <h2 className="job-detail__section-title">Prestaciones</h2>
          <ul className="requirements">
            {aLista(vacante.prestaciones).map((p, i) => <li key={i} className="requirements__item">{p}</li>)}
          </ul>
        </section>

        {mensaje && <p role="alert" className="info-note">{mensaje}</p>}

        <div className="job-detail__actions">
          {puedePostular && (
            <button type="button" className="btn btn--accent btn--lg" onClick={postular} disabled={enviando}>
              Postularme
            </button>
          )}
          {!sesion && (
            <Link className="btn btn--accent btn--lg" to="/login">Inicia sesión para postularte</Link>
          )}
          {vacante.telefono_contacto && (
            <a className="btn btn--lg" href={`tel:${vacante.telefono_contacto}`}>
              <Icono nombre="telefono" /> Llamar
            </a>
          )}
        </div>
      </article>

      <dialog ref={dialogo} className="modal" aria-labelledby="titulo-confirmacion">
        <div className="modal__content">
          <Icono nombre="check" className="modal__icon" />
          <h2 id="titulo-confirmacion" className="modal__title">¡Listo! Tu solicitud fue enviada.</h2>
          <p>Puedes revisar su estatus en Mis solicitudes.</p>
          <div className="modal__actions">
            <Link className="btn btn--lg" to="/mis-solicitudes">Ver mis solicitudes</Link>
            <button type="button" className="btn btn--outline btn--lg" onClick={() => dialogo.current.close()}>
              Cerrar
            </button>
          </div>
        </div>
      </dialog>
    </Pagina>
  )
}