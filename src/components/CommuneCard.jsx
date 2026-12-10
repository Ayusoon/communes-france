import Card from './Card.jsx'
import FavoriButton from './FavoriButton.jsx'
import { formaterNombre } from '../api.js'

// Carte d'une commune, construite à partir du composant générique Card
function CommuneCard({ commune }) {
  return (
    <Card titre={commune.nom} lien={`/commune/${commune.code}`}>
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
