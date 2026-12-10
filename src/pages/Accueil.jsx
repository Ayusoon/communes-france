import { Link } from 'react-router-dom'

// Page d'accueil : présentation rapide de l'application
function Accueil() {
  return (
    <section className="accueil">
      <h1>Bienvenue sur l'Explorateur de pays</h1>
      <p>
        Découvre les pays du monde : leur drapeau, leur capitale, leur
        population et leurs voisins. Ajoute tes pays préférés en favoris !
      </p>
      <Link to="/pays" className="bouton">
        Voir tous les pays
      </Link>
    </section>
  )
}

export default Accueil
