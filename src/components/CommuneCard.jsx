import Card from './Card.jsx'
import FavoriButton from './FavoriButton.jsx'
import { formaterNombre } from '../api.js'

// Carte d'une commune, construite à partir du composant générique Card.
// "image" vient de Wikipédia ; sans image, on affiche une illustration par défaut.
function CommuneCard({ commune, image }) {
  return (
    <Card titre={commune.nom} lien={`/commune/${commune.code}`} image={image || '/commune.svg'}>
      <p>👥 {formaterNombre(commune.population)} habitants</p>
      <p>
        📍 {commune.departement?.nom} ({commune.departement?.code})
      </p>
      <p className="petit">CP : {commune.codesPostaux?.join(', ')}</p>
      <FavoriButton commune={commune} />
    </Card>
  )
}

export default CommuneCard
