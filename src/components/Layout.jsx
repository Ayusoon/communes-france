import { useEffect } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { useFavoris } from '../context/FavorisContext.jsx'

// Mise en page commune à toutes les pages : en-tête, menu et pied de page.
// NavLink ajoute automatiquement la classe "active" au lien de la page courante.
function Layout() {
  // Le nombre de favoris est visible sur toutes les pages grâce au Context
  const { favoris } = useFavoris()

  // Thème clair ou sombre, retenu dans le localStorage (on réutilise notre hook)
  const [theme, setTheme] = useLocalStorage('theme', 'clair')

  // On place le thème sur la balise <html> : le CSS change alors ses couleurs
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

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
          <button
            className="bouton-theme"
            onClick={() => setTheme(theme === 'clair' ? 'sombre' : 'clair')}
            aria-label="Changer de thème"
          >
            {theme === 'clair' ? '🌙' : '☀️'}
          </button>
        </nav>
      </header>

      <main className="contenu">
        {/* La page correspondant à l'URL s'affiche ici */}
        <Outlet />
      </main>

      <footer className="pied">
        Données : API Découpage administratif (geo.api.gouv.fr) · Photos et résumés : Wikipédia
      </footer>
    </>
  )
}

export default Layout
