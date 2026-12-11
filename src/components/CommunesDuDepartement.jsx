import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { API_URL, formaterNombre } from '../api.js'
import Loader from './Loader.jsx'
import ErrorMessage from './ErrorMessage.jsx'

// Affiche les communes les plus peuplées d'un département,
// sauf la commune actuellement affichée (codeActuel).
function CommunesDuDepartement({ departement, codeActuel }) {
  const { data, loading, error } = useFetch(
    `${API_URL}/departements/${departement.code}/communes?fields=nom,code,population`,
  )

  if (loading) return <Loader texte="Chargement des communes du département..." />
  if (error) return <ErrorMessage message={error} />

  const communes = data
    .filter((c) => c.code !== codeActuel)
    .sort((a, b) => (b.population ?? 0) - (a.population ?? 0))
    .slice(0, 8)

  return (
    <div>
      <h2>Autres communes : {departement.nom}</h2>
      <div className="pastilles">
        {communes.map((c) => (
          <Link key={c.code} to={`/commune/${c.code}`} className="pastille">
            {c.nom} <span className="petit">{formaterNombre(c.population)} hab.</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default CommunesDuDepartement
