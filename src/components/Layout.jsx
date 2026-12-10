import { NavLink, Outlet } from 'react-router-dom'
import { useFavoris } from '../context/FavorisContext.jsx'

// Mise en page commune à toutes les pages : en-tête, menu et pied de page.
// NavLink ajoute automatiquement la classe "active" au lien de la page courante.
function Layout() {
  // Le nombre de favoris est visible sur toutes les pages grâce au Context
  const { favoris } = useFavoris()

  return (
    <>
      <header className="entete">
        <NavLink to="/" className="logo">
          🇫🇷 Communes de France
        </NavLink>
        <nav className="menu">
          {/* "end" évite que "Accueil" soit actif sur toutes les pages */}
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/recherche">Recherche</NavLink>
          <NavLink to="/favoris">Favoris ({favoris.length})</NavLink>
          <NavLink to="/a-propos">À propos</NavLink>
        </nav>
      </header>

      <main className="contenu">
        {/* La page correspondant à l'URL s'affiche ici */}
        <Outlet />
      </main>

      <footer className="pied">
        Données : API Découpage administratif (geo.api.gouv.fr)
      </footer>
    </>
  )
}

export default Layout
