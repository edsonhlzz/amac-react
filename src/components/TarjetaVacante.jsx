import { Link } from 'react-router-dom'

export default function TarjetaVacante({ vacante }) {
  return (
    <article className="job-card">
      <div className="job-card__body">
        <h2 className="job-card__title">{vacante.titulo}</h2>
        <p className="job-card__company">{vacante.empresa?.nombre}</p>
        <p><span className="tag">{vacante.horario}</span></p>
        <p><strong>Ubicación:</strong> {vacante.ubicacion}</p>
        <p className="job-card__salary">
          <strong>Sueldo:</strong>{' '}
          <span className="job-card__salary-amount">
            ${Number(vacante.sueldo).toLocaleString('es-MX')} mensuales
          </span>
        </p>
      </div>
      <Link className="btn btn--lg" to={`/vacantes/${vacante.id}`}>Ver vacante</Link>
    </article>
  )
}