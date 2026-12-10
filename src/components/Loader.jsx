// Message affiché pendant le chargement des données
function Loader({ texte = 'Chargement...' }) {
  return (
    <div className="loader">
      <div className="spinner"></div>
      <p>{texte}</p>
    </div>
  )
}

export default Loader
