import { useParams } from 'react-router-dom'

// Détail d'une commune : le code INSEE vient de l'URL, par exemple /commune/75056
function DetailCommune() {
  const { code } = useParams()
  return <h1>Commune : {code}</h1>
}

export default DetailCommune
