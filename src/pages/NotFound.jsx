import { Link } from 'react-router-dom'

// Page 404 : affichée quand l'adresse ne correspond à aucune route
function NotFound() {
  return (
    <section className="centre">
      <h1>404</h1>
      <p>Oups, cette page n'existe pas.</p>
      <Link to="/" className="bouton">
        Retour à l'accueil
      </Link>
    </section>
  )
}

export default NotFound
