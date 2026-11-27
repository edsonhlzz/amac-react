import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { HORARIOS, CATEGORIAS } from '../lib/constantes'
import Pagina from '../components/Pagina'
import Icono from '../components/Icono'
import Filtro from '../components/Filtro'
import TarjetaVacante from '../components/TarjetaVacante'

export default function ListadoVacantes() {
  const [vacantes, setVacantes] = useState([])
  const [texto, setTexto] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [horario, setHorario] = useState('')
  const [categoria, setCategoria] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function cargar() {
      setCargando(true)
      let consulta = supabase
        .from('vacantes')
        .select('*, empresa:perfiles(nombre)')
        .eq('estado', 'activa')
        .order('creada_en', { ascending: false })

      // se quitan caracteres que rompen el filtro .or()
      const limpio = busqueda.replace(/[,()%]/g, ' ').trim()
      if (limpio) consulta = consulta.or(`titulo.ilike.%${limpio}%,ubicacion.ilike.%${limpio}%`)
      if (horario) consulta = consulta.eq('horario', horario)
      if (categoria) consulta = consulta.eq('categoria', categoria)

      const { data, error } = await consulta
      setError(!!error)
      if (!error) setVacantes(data)
      setCargando(false)
    }
    cargar()
  }, [busqueda, horario, categoria])

  function buscar(e) {
    e.preventDefault()
    setBusqueda(texto)
  }

  return (
    <Pagina>
      <div className="page-intro">
        <h1 className="page-intro__title">Vacantes disponibles</h1>
        <p className="page-intro__subtitle">Encuentra un trabajo cerca de ti.</p>
      </div>

      <form className="search-panel" role="search" onSubmit={buscar}>
        <div className="search-panel__row">
          <div className="search-panel__field">
            <label className="filter__label" htmlFor="busqueda">Puesto o ubicación</label>
            <div className="search-panel__control">
              <Icono nombre="buscar" className="search-panel__icon" />
              <input id="busqueda" type="search" className="search-panel__input"
                placeholder="Ej. cajero, Apodaca" value={texto} onChange={(e) => setTexto(e.target.value)} />
            </div>
          </div>
          <button type="submit" className="btn btn--accent">Buscar</button>
        </div>
        <div className="search-panel__filters">
          <Filtro id="f-horario" etiqueta="Horario" valor={horario} onChange={setHorario} opciones={HORARIOS} />
          <Filtro id="f-categoria" etiqueta="Categoría" valor={categoria} onChange={setCategoria} opciones={CATEGORIAS} />
        </div>
      </form>

      {cargando && <p role="status">Cargando vacantes…</p>}
      {error && <p role="alert">No se pudieron cargar las vacantes. Intenta de nuevo.</p>}
      {!cargando && !error && vacantes.length === 0 && (
        <div className="empty-state"><p className="empty-state__title">No hay vacantes para mostrar</p></div>
      )}

      <div className="job-list">
        {vacantes.map((v) => <TarjetaVacante key={v.id} vacante={v} />)}
      </div>
    </Pagina>
  )
}