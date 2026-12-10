import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Accueil from './pages/Accueil.jsx'
import Recherche from './pages/Recherche.jsx'
import DetailCommune from './pages/DetailCommune.jsx'
import Favoris from './pages/Favoris.jsx'
import APropos from './pages/APropos.jsx'
import NotFound from './pages/NotFound.jsx'

// Toutes les routes de l'application.
// Le Layout est une route "parente" : il s'affiche sur chaque page
// et la page enfant apparaît à la place de son <Outlet />.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="recherche" element={<Recherche />} />
        {/* ":code" est un paramètre d'URL, lu avec useParams() */}
        <Route path="commune/:code" element={<DetailCommune />} />
        <Route path="favoris" element={<Favoris />} />
        <Route path="a-propos" element={<APropos />} />
        {/* "*" attrape toutes les adresses inconnues : page 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
