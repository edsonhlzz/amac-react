export default function Pagina({ estrecha = false, children }) {
  return (
    <main id="principal" tabIndex="-1" className={estrecha ? 'page page--narrow' : 'page'}>
      {children}
    </main>
  )
}