import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import Pagina from '../components/Pagina'

const CLASE = {
  'Enviada': 'status--review',
  'En revisión': 'status--review',
  'Aceptada': 'status--success',
  'Rechazada': 'status--danger',
}

export default function SolicitudesRecibidas() {
  const [lista, setLista] = useState([])
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState('')

  const cargar = useCallback(async () => {
    const { data } = await supabase
      .from('solicitudes')
      .select('id, estatus, creada_en, vacante:vacantes(titulo), candidato:perfiles(nombre, edad, colonia, experiencia)')
      .neq('estatus', 'Cancelada')
      .order('creada_en', { ascending: false })
    setLista(data ?? [])
    setCargando(false)
  }, [])

  useEffect(() => { cargar() }, [cargar])

  async function cambiar(s, estatus) {
    const { error } = await supabase.from('solicitudes').update({ estatus }).eq('id', s.id)
    setMensaje(error ? 'No se pudo cambiar el estatus.' : `Solicitud marcada como ${estatus}.`)
    cargar()
  }

  return (
    <Pagina>
      <div className="page-intro">
        <h1 className="page-intro__title">Solicitudes recibidas</h1>
        <p className="page-intro__subtitle">Candidatos que se postularon a tus vacantes.</p>
      </div>

      {mensaje && <p role="status" className="info-note">{mensaje}</p>}
      {cargando && <p role="status">Cargando…</p>}
      {!cargando && lista.length === 0 && (
        <div className="empty-state"><p className="empty-state__title">Aún no has recibido solicitudes</p></div>
      )}

      <div className="candidate-list">
        {lista.map((s) => (
          <article key={s.id} className="candidate-card">
            <header className="candidate-card__header">
              <div>
                <h2 className="candidate-card__name">{s.candidato?.nombre}</h2>
                <p className="candidate-card__job">{s.vacante?.titulo}</p>
              </div>
              <span className={`status ${CLASE[s.estatus]}`}>{s.estatus}</span>
            </header>
            <div className="candidate-card__body">
              <dl className="candidate-card__facts">
                <div><dt>Edad</dt><dd>{s.candidato?.edad} años</dd></div>
                <div><dt>Colonia</dt><dd>{s.candidato?.colonia}</dd></div>
                <div><dt>Fecha</dt><dd>{new Date(s.creada_en).toLocaleDateString('es-MX')}</dd></div>
              </dl>
              <div className="candidate-card__section">
                <h3 className="candidate-card__subtitle">Experiencia</h3>
                <p>{s.candidato?.experiencia}</p>
              </div>
            </div>
            <footer className="candidate-card__footer">
              <div className="candidate-card__actions">
                <button type="button" className="btn btn--outline" onClick={() => cambiar(s, 'En revisión')}>En revisión</button>
                <button type="button" className="btn btn--success" onClick={() => cambiar(s, 'Aceptada')}>Aceptar</button>
                <button type="button" className="btn btn--danger" onClick={() => cambiar(s, 'Rechazada')}>Rechazar</button>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </Pagina>
  )
}