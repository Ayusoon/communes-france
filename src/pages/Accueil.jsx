import { Link } from 'react-router-dom'

// Page d'accueil : présentation rapide de l'application
function Accueil() {
  return (
    <section className="accueil">
      <h1>Bienvenue sur Communes de France</h1>
      <p>
        Retrouve n'importe quelle commune française par son nom ou son code
        postal : population, superficie, département, région...
        Ajoute tes communes préférées en favoris pour les comparer !
      </p>
      <Link to="/recherche" className="bouton">
        Rechercher une commune
      </Link>
    </section>
  )
}

export default Accueil
