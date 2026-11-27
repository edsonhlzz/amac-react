import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { HORARIOS, CATEGORIAS } from '../lib/constantes'
import Pagina from '../components/Pagina'
import Icono from '../components/Icono'
import CampoFormulario from '../components/CampoFormulario'

const VACIO = {
  titulo: '', sueldo: '', ubicacion: '', horario: '', categoria: '',
  descripcion: '', requisitos: '', prestaciones: '', via: 'plataforma', telefono: '',
}

function Seleccion({ id, etiqueta, valor, onChange, opciones }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{etiqueta}</label>
      <div className="filter__control">
        <select id={id} className="field__select" required value={valor} onChange={onChange}>
          <option value="">Selecciona una opción</option>
          {opciones.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <Icono nombre="chevron" className="filter__icon" />
      </div>
    </div>
  )
}

export default function PublicarVacante() {
  const { sesion } = useAuth()
  const navigate = useNavigate()
  const [d, setD] = useState(VACIO)
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const cambiar = (c) => (e) => setD({ ...d, [c]: e.target.value })

  async function publicar(e) {
    e.preventDefault()
    setMensaje('')
    if (d.via === 'telefono' && !d.telefono.trim()) return setMensaje('Escribe el teléfono de contacto.')
    setEnviando(true)
    const { error } = await supabase.from('vacantes').insert({
      empresa_id: sesion.user.id,
      titulo: d.titulo,
      sueldo: Number(d.sueldo),
      ubicacion: d.ubicacion,
      horario: d.horario,
      categoria: d.categoria,
      descripcion: d.descripcion,
      requisitos: d.requisitos,
      prestaciones: d.prestaciones,
      telefono_contacto: d.via === 'telefono' ? d.telefono : null,
    })
    setEnviando(false)
    if (error) setMensaje('No se pudo publicar la vacante. Revisa los datos.')
    else navigate('/empresa/vacantes')
  }

  return (
    <Pagina estrecha>
      <form className="auth-card" onSubmit={publicar}>
        <div className="auth-card__header">
          <h1 className="auth-card__title">Publicar vacante</h1>
        </div>
        <div className="auth-card__fields">
          <CampoFormulario id="titulo" etiqueta="Título del puesto" required value={d.titulo} onChange={cambiar('titulo')} />
          <CampoFormulario id="sueldo" etiqueta="Sueldo mensual (MXN)" tipo="number" min="1" step="any" required value={d.sueldo} onChange={cambiar('sueldo')} />
          <CampoFormulario id="ubicacion" etiqueta="Ubicación" required value={d.ubicacion} onChange={cambiar('ubicacion')} />
          <Seleccion id="horario" etiqueta="Horario" valor={d.horario} onChange={cambiar('horario')} opciones={HORARIOS} />
          <Seleccion id="categoria" etiqueta="Categoría" valor={d.categoria} onChange={cambiar('categoria')} opciones={CATEGORIAS} />
          <CampoFormulario id="descripcion" etiqueta="Descripción" tipo="textarea" required value={d.descripcion} onChange={cambiar('descripcion')} />
          <CampoFormulario id="requisitos" etiqueta="Requisitos" tipo="textarea" required ayuda="Escribe un requisito por línea."
            value={d.requisitos} onChange={cambiar('requisitos')} />
          <CampoFormulario id="prestaciones" etiqueta="Prestaciones" tipo="textarea" required ayuda="Escribe una prestación por línea."
            value={d.prestaciones} onChange={cambiar('prestaciones')} />

          <fieldset className="choices">
            <legend className="field__label">¿Cómo quieres recibir postulaciones?</legend>
            <label className="choice">
              <input type="radio" className="choice__input" name="via" value="plataforma"
                checked={d.via === 'plataforma'} onChange={cambiar('via')} />
              Solo por la plataforma
            </label>
            <label className="choice">
              <input type="radio" className="choice__input" name="via" value="telefono"
                checked={d.via === 'telefono'} onChange={cambiar('via')} />
              También por teléfono
            </label>
          </fieldset>

          {d.via === 'telefono' && (
            <CampoFormulario id="telefono" etiqueta="Teléfono de contacto" tipo="tel" required value={d.telefono} onChange={cambiar('telefono')} />
          )}
        </div>
        {mensaje && <p role="alert" className="info-note">{mensaje}</p>}
        <button type="submit" className="btn btn--accent btn--lg btn--block" disabled={enviando}>Publicar vacante</button>
      </form>
    </Pagina>
  )
}