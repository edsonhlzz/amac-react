import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import Pagina from '../components/Pagina'

const CLASE = {
  'Enviada': 'status--review',
  'En revisión': 'status--review',
  'Aceptada': 'status--success',
  'Rechazada': 'status--danger',
  'Cancelada': 'status--danger',
}

export default function SolicitudesRecibidas() {
  const { sesion } = useAuth()
  const { vacanteId } = useParams()
  const [lista, setLista] = useState([])
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState('')

  const cargar = useCallback(async () => {
    setCargando(true)
    let consulta = supabase
      .from('solicitudes')
      .select('id, estatus, creada_en, vacante:vacantes!inner(id, titulo, empresa_id), candidato:perfiles(nombre, edad, colonia, experiencia)')
      .eq('vacante.empresa_id', sesion.user.id)
      .neq('estatus', 'Cancelada')
      .order('creada_en', { ascending: false })

    if (vacanteId) consulta = consulta.eq('vacante_id', vacanteId)

    const { data, error } = await consulta
    if (error) setMensaje('No se pudieron cargar las solicitudes.')
    setLista(data ?? [])
    setCargando(false)
  }, [sesion.user.id, vacanteId])

  useEffect(() => { cargar() }, [cargar])

  async function cambiarEstatus(s, estatus) {
    const { error } = await supabase.from('solicitudes').update({ estatus }).eq('id', s.id)
    setMensaje(error ? 'No se pudo actualizar el estatus.' : `Solicitud marcada como ${estatus}.`)
    cargar()
  }

  return (
    <Pagina>
      <div className="page-intro">
        <h1 className="page-intro__title">Solicitudes recibidas</h1>
        <p className="page-intro__subtitle">Revisa y cambia el estatus de cada candidato.</p>
      </div>
      <Link className="btn btn--outline back-link" to="/empresa/vacantes">Volver a mis vacantes</Link>

      {mensaje && <p role="status" className="info-note">{mensaje}</p>}
      {cargando && <p role="status">Cargando…</p>}
      {!cargando && lista.length === 0 && (
        <div className="empty-state"><p className="empty-state__title">Aún no hay solicitudes</p></div>
      )}

      {lista.length > 0 && (
        <div className="panel">
          <table className="data-table">
            <caption className="data-table__caption">Solicitudes de tus vacantes</caption>
            <thead className="data-table__head">
              <tr>
                <th className="data-table__th" scope="col">Fecha</th>
                <th className="data-table__th" scope="col">Vacante</th>
                <th className="data-table__th" scope="col">Candidato</th>
                <th className="data-table__th" scope="col">Datos</th>
                <th className="data-table__th" scope="col">Estatus</th>
                <th className="data-table__th data-table__th--end" scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody className="data-table__body">
              {lista.map((s) => (
                <tr key={s.id} className="data-table__row">
                  <td className="data-table__cell" data-label="Fecha">{new Date(s.creada_en).toLocaleDateString('es-MX')}</td>
                  <td className="data-table__cell" data-label="Vacante">{s.vacante?.titulo}</td>
                  <td className="data-table__cell" data-label="Candidato">{s.candidato?.nombre}</td>
                  <td className="data-table__cell" data-label="Datos">
                    {s.candidato?.edad} años · {s.candidato?.colonia}
                    {s.candidato?.experiencia && <><br /><small>{s.candidato.experiencia}</small></>}
                  </td>
                  <td className="data-table__cell data-table__cell--status" data-label="Estatus">
                    <span className={`status ${CLASE[s.estatus]}`}>{s.estatus}</span>
                  </td>
                  <td className="data-table__cell data-table__cell--action">
                    <div className="data-table__actions">
                      {s.estatus !== 'Aceptada' && (
                        <button type="button" className="btn btn--outline" onClick={() => cambiarEstatus(s, 'En revisión')}>En revisión</button>
                      )}
                      {s.estatus !== 'Aceptada' && (
                        <button type="button" className="btn" onClick={() => cambiarEstatus(s, 'Aceptada')}>Aceptar</button>
                      )}
                      {s.estatus !== 'Rechazada' && (
                        <button type="button" className="btn btn--danger" onClick={() => cambiarEstatus(s, 'Rechazada')}>Rechazar</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Pagina>
  )
}