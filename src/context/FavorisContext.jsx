import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

// Le Context permet de partager les favoris entre toutes les pages
// sans les passer en props de composant en composant.
const FavorisContext = createContext(null)

// Le Provider entoure l'application (voir main.jsx) et fournit les favoris
export function FavorisProvider({ children }) {
  // useLocalStorage : les favoris sont conservés même après un rechargement
  const [favoris, setFavoris] = useLocalStorage('communes-favorites', [])

  // Vérifie si une commune est déjà dans les favoris
  function estFavori(code) {
    return favoris.some((f) => f.code === code)
  }

  // Ajoute la commune si elle n'y est pas, sinon la retire
  function basculerFavori(commune) {
    if (estFavori(commune.code)) {
      setFavoris(favoris.filter((f) => f.code !== commune.code))
    } else {
      // On ne garde que les informations utiles pour l'affichage
      const { code, nom, population, departement, codesPostaux } = commune
      setFavoris([...favoris, { code, nom, population, departement, codesPostaux }])
    }
  }

  function viderFavoris() {
    setFavoris([])
  }

  return (
    <FavorisContext.Provider value={{ favoris, estFavori, basculerFavori, viderFavoris }}>
      {children}
    </FavorisContext.Provider>
  )
}

// Petit hook pour utiliser les favoris facilement : const { favoris } = useFavoris()
export function useFavoris() {
  return useContext(FavorisContext)
}
