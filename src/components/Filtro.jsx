import Icono from './Icono'

export default function Filtro({ id, etiqueta, valor, onChange, opciones }) {
  return (
    <div className="filter">
      <label className="filter__label" htmlFor={id}>{etiqueta}</label>
      <div className="filter__control">
        <select id={id} className="filter__select" value={valor} onChange={(e) => onChange(e.target.value)}>
          <option value="">Todos</option>
          {opciones.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <Icono nombre="chevron" className="filter__icon" />
      </div>
    </div>
  )
}