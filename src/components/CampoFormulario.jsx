export default function CampoFormulario({ id, etiqueta, tipo = 'text', ayuda, ...resto }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{etiqueta}</label>
      {tipo === 'textarea' ? (
        <textarea id={id} className="field__textarea" aria-describedby={ayuda ? `${id}-ayuda` : undefined} {...resto} />
      ) : (
        <div className="field__control">
          <input id={id} type={tipo} className="field__input"
            aria-describedby={ayuda ? `${id}-ayuda` : undefined} {...resto} />
        </div>
      )}
      {ayuda && <p id={`${id}-ayuda`} className="field__hint">{ayuda}</p>}
    </div>
  )
}