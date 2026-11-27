import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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

export default function MisSolicitudes() {
  const { sesion } = useAuth()
  const [lista, setLista] = useState([])
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState('')

  const cargar = useCallback(async () => {
    const { data } = await supabase
      .from('solicitudes')
      .select('id, estatus, creada_en, vacante:vacantes(id, titulo, empresa:perfiles(nombre))')
      .eq('candidato_id', sesion.user.id)
      .order('creada_en', { ascending: false })
    setLista(data ?? [])
    setCargando(false)
  }, [sesion.user.id])

  useEffect(() => { cargar() }, [cargar])

  async function cancelar(s) {
    if (!window.confirm('¿Seguro que quieres cancelar esta solicitud?')) return
    const { error } = await supabase.from('solicitudes').update({ estatus: 'Cancelada' }).eq('id', s.id)
    setMensaje(error ? 'No se pudo cancelar la solicitud.' : 'Tu solicitud fue cancelada.')
    cargar()
  }

  return (
    <Pagina>
      <div className="page-intro">
        <h1 className="page-intro__title">Mis solicitudes</h1>
        <p className="page-intro__subtitle">Aquí ves el estatus de cada vacante a la que te postulaste.</p>
      </div>

      {mensaje && <p role="status" className="info-note">{mensaje}</p>}
      {cargando && <p role="status">Cargando…</p>}

      {!cargando && lista.length === 0 && (
        <div className="empty-state">
          <p className="empty-state__title">Aún no tienes solicitudes</p>
          <Link className="btn" to="/">Buscar empleos</Link>
        </div>
      )}

      {lista.length > 0 && (
        <div className="panel">
          <table className="data-table">
            <caption className="data-table__caption">Solicitudes enviadas</caption>
            <thead className="data-table__head">
              <tr>
                <th className="data-table__th" scope="col">Fecha</th>
                <th className="data-table__th" scope="col">Vacante</th>
                <th className="data-table__th" scope="col">Empresa</th>
                <th className="data-table__th" scope="col">Estatus</th>
                <th className="data-table__th data-table__th--end" scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody className="data-table__body">
              {lista.map((s) => (
                <tr key={s.id} className="data-table__row">
                  <td className="data-table__cell" data-label="Fecha">{new Date(s.creada_en).toLocaleDateString('es-MX')}</td>
                  <td className="data-table__cell" data-label="Vacante">{s.vacante?.titulo}</td>
                  <td className="data-table__cell" data-label="Empresa">{s.vacante?.empresa?.nombre}</td>
                  <td className="data-table__cell data-table__cell--status" data-label="Estatus">
                    <span className={`status ${CLASE[s.estatus]}`}>{s.estatus}</span>
                  </td>
                  <td className="data-table__cell data-table__cell--action">
                    <div className="data-table__actions">
                      <Link className="btn btn--outline" to={`/vacantes/${s.vacante?.id}`}>Ver detalle</Link>
                      {(s.estatus === 'Enviada' || s.estatus === 'En revisión') && (
                        <button type="button" className="btn btn--danger" onClick={() => cancelar(s)}>Cancelar</button>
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