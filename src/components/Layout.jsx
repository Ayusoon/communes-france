import { NavLink, Outlet } from 'react-router-dom'

// Mise en page commune à toutes les pages : en-tête, menu et pied de page.
// NavLink ajoute automatiquement la classe "active" au lien de la page courante.
function Layout() {
  return (
    <>
      <header className="entete">
        <NavLink to="/" className="logo">
          🌍 Explorateur de pays
        </NavLink>
        <nav className="menu">
          {/* "end" évite que "Accueil" soit actif sur toutes les pages */}
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/pays">Pays</NavLink>
          <NavLink to="/favoris">Favoris</NavLink>
          <NavLink to="/a-propos">À propos</NavLink>
        </nav>
      </header>

      <main className="contenu">
        {/* La page correspondant à l'URL s'affiche ici */}
        <Outlet />
      </main>

      <footer className="pied">
        Données fournies par l'API REST Countries
      </footer>
    </>
  )
}

export default Layout
