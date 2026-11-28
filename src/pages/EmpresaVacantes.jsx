import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import Pagina from '../components/Pagina'

const CLASE = { activa: 'status--success', pausada: 'status--review', cerrada: 'status--danger' }

export default function EmpresaVacantes() {
  const { sesion } = useAuth()
  const [lista, setLista] = useState([])
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState('')

  const cargar = useCallback(async () => {
    const { data } = await supabase
      .from('vacantes')
      .select('id, titulo, estado, creada_en, solicitudes(count)')
      .eq('empresa_id', sesion.user.id)
      .order('creada_en', { ascending: false })
    setLista(data ?? [])
    setCargando(false)
  }, [sesion.user.id])

  useEffect(() => { cargar() }, [cargar])

  async function cambiarEstado(v, estado) {
    if (estado === 'cerrada' && !window.confirm('¿Cerrar esta vacante? Ya no se podrá reactivar.')) return
    const { error } = await supabase.from('vacantes').update({ estado }).eq('id', v.id)
    setMensaje(error ? 'No se pudo actualizar la vacante.' : `La vacante quedó ${estado}.`)
    cargar()
  }

  return (
    <Pagina>
      <div className="page-intro">
        <h1 className="page-intro__title">Mis vacantes</h1>
        <p className="page-intro__subtitle">Administra las vacantes que publicaste.</p>
      </div>
      <Link className="btn btn--accent back-link" to="/empresa/publicar">Publicar vacante</Link>

      {mensaje && <p role="status" className="info-note">{mensaje}</p>}
      {cargando && <p role="status">Cargando…</p>}
      {!cargando && lista.length === 0 && (
        <div className="empty-state"><p className="empty-state__title">Aún no has publicado vacantes</p></div>
      )}

      {lista.length > 0 && (
        <div className="panel">
          <table className="data-table">
            <caption className="data-table__caption">Vacantes publicadas</caption>
            <thead className="data-table__head">
              <tr>
                <th className="data-table__th" scope="col">Vacante</th>
                <th className="data-table__th" scope="col">Solicitudes</th>
                <th className="data-table__th" scope="col">Estado</th>
                <th className="data-table__th data-table__th--end" scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody className="data-table__body">
              {lista.map((v) => (
                <tr key={v.id} className="data-table__row">
                  <td className="data-table__cell" data-label="Vacante">{v.titulo}</td>
                  <td className="data-table__cell" data-label="Solicitudes">{v.solicitudes?.[0]?.count ?? 0}</td>
                  <td className="data-table__cell data-table__cell--status" data-label="Estado">
                    <span className={`status ${CLASE[v.estado]}`}>{v.estado}</span>
                  </td>
                  <td className="data-table__cell data-table__cell--action">
                    <div className="data-table__actions">
                      {v.estado === 'activa' && (
                        <button type="button" className="btn btn--outline" onClick={() => cambiarEstado(v, 'pausada')}>Pausar</button>
                      )}
                      {v.estado === 'pausada' && (
                        <button type="button" className="btn btn--success" onClick={() => cambiarEstado(v, 'activa')}>Reactivar</button>
                      )}
                      {v.estado !== 'cerrada' && (
                        <button type="button" className="btn btn--danger" onClick={() => cambiarEstado(v, 'cerrada')}>Cerrar</button>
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