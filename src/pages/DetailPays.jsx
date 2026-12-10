import { useParams } from 'react-router-dom'

// Détail d'un pays : le code vient de l'URL, par exemple /pays/FRA
function DetailPays() {
  const { code } = useParams()
  return <h1>Pays : {code}</h1>
}

export default DetailPays
