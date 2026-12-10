import Button from './Button.jsx'
import { useFavoris } from '../context/FavorisContext.jsx'

// Bouton "ajouter / retirer des favoris" réutilisé sur les cartes et la page détail
function FavoriButton({ commune }) {
  const { estFavori, basculerFavori } = useFavoris()
  const favori = estFavori(commune.code)

  return (
    <Button
      variante={favori ? 'principal' : 'secondaire'}
      onClick={() => basculerFavori(commune)}
    >
      {favori ? '★ Retirer des favoris' : '☆ Ajouter aux favoris'}
    </Button>
  )
}

export default FavoriButton
