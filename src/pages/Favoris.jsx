import { Link } from 'react-router-dom'
import { useFavoris } from '../context/FavorisContext.jsx'
import useWikipedia from '../hooks/useWikipedia.js'
import { formaterNombre } from '../api.js'
import CommuneCard from '../components/CommuneCard.jsx'
import Button from '../components/Button.jsx'

// Page des communes favorites, avec un petit tableau comparatif
function Favoris() {
  const { favoris, viderFavoris } = useFavoris()
  const { infos } = useWikipedia(favoris)

  if (favoris.length === 0) {
    return (
      <section className="centre">
        <h1>Mes favoris</h1>
        <p>Tu n'as encore aucune commune favorite.</p>
        <Link to="/recherche" className="bouton">
          Rechercher une commune
        </Link>
      </section>
    )
  }

  // Copie triée par population pour le comparatif (on ne modifie pas l'état directement)
  const classement = [...favoris].sort((a, b) => (b.population ?? 0) - (a.population ?? 0))

  return (
    <section>
      <h1>Mes favoris ({favoris.length})</h1>

      <h2>Comparatif des populations</h2>
      <table className="tableau">
        <thead>
          <tr>
            <th>#</th>
            <th>Commune</th>
            <th>Département</th>
            <th>Population</th>
          </tr>
        </thead>
        <tbody>
          {classement.map((commune, index) => (
            <tr key={commune.code}>
              <td>{index + 1}</td>
              <td>
                <Link to={`/commune/${commune.code}`}>{commune.nom}</Link>
              </td>
              <td>{commune.departement?.nom}</td>
              <td>{formaterNombre(commune.population)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="grille">
        {favoris.map((commune) => (
          <CommuneCard key={commune.code} commune={commune} image={infos[commune.code]?.image} />
        ))}
      </div>

      <p>
        <Button variante="secondaire" onClick={viderFavoris}>
          Vider les favoris
        </Button>
      </p>
    </section>
  )
}

export default Favoris
