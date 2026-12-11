import { useParams, useNavigate, Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import useWikipedia from '../hooks/useWikipedia.js'
import { API_URL, formaterNombre } from '../api.js'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Button from '../components/Button.jsx'
import FavoriButton from '../components/FavoriButton.jsx'
import CommunesDuDepartement from '../components/CommunesDuDepartement.jsx'

const CHAMPS = 'nom,code,codesPostaux,population,surface,departement,region,centre'

// Page détail d'une commune : le code INSEE vient de l'URL (/commune/75056)
function DetailCommune() {
  const { code } = useParams() // lit le paramètre ":code" de la route
  const navigate = useNavigate() // permet de revenir à la page précédente

  const { data: commune, loading, error } = useFetch(
    `${API_URL}/communes/${code}?fields=${CHAMPS}`,
  )

  // Photo et résumé Wikipédia. Les hooks doivent être appelés AVANT les "return",
  // donc on passe une liste vide tant que la commune n'est pas chargée.
  const { infos } = useWikipedia(commune ? [commune] : [], true)
  const wiki = commune ? infos[commune.code] : null

  if (loading) return <Loader texte="Chargement de la commune..." />

  if (error) {
    return (
      <section>
        <ErrorMessage message={`Commune introuvable (${error})`} />
        <p>
          <Link to="/recherche">Retour à la recherche</Link>
        </p>
      </section>
    )
  }

  // L'API donne la superficie en hectares : 100 hectares = 1 km²
  const superficieKm2 = commune.surface / 100
  const densite = superficieKm2 > 0 ? Math.round(commune.population / superficieKm2) : 0

  // Coordonnées du centre de la commune : [longitude, latitude]
  const [longitude, latitude] = commune.centre?.coordinates ?? []

  return (
    <section className="detail">
      <Button variante="secondaire" onClick={() => navigate(-1)}>
        ← Retour
      </Button>

      <h1>{commune.nom}</h1>
      <FavoriButton commune={commune} />

      <div className="detail-colonnes">
        <dl className="infos">
          <dt>Code INSEE</dt>
          <dd>{commune.code}</dd>

          <dt>Codes postaux</dt>
          <dd>{commune.codesPostaux?.join(', ')}</dd>

          <dt>Population</dt>
          <dd>{formaterNombre(commune.population)} habitants</dd>

          <dt>Superficie</dt>
          <dd>{superficieKm2.toLocaleString('fr-FR')} km²</dd>

          <dt>Densité</dt>
          <dd>{formaterNombre(densite)} hab./km²</dd>

          <dt>Département</dt>
          <dd>
            {commune.departement?.nom} ({commune.departement?.code})
          </dd>

          <dt>Région</dt>
          <dd>{commune.region?.nom}</dd>
        </dl>

        {/* Bloc Wikipédia : affiché seulement si un article a été trouvé */}
        {wiki && (
          <div className="wiki">
            {wiki.image && <img src={wiki.image} alt={commune.nom} className="wiki-image" />}
            {wiki.resume && <p>{wiki.resume}</p>}
            <a
              href={`https://fr.wikipedia.org/wiki/${encodeURIComponent(wiki.titre)}`}
              target="_blank"
              rel="noreferrer"
              className="petit"
            >
              Source : article Wikipédia « {wiki.titre} »
            </a>
          </div>
        )}
      </div>

      {latitude && (
        <>
          <h2>Carte</h2>
          {/* Carte OpenStreetMap intégrée avec un marqueur au centre de la commune */}
          <iframe
            className="carte-osm"
            title={`Carte de ${commune.nom}`}
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.06},${latitude - 0.035},${longitude + 0.06},${latitude + 0.035}&layer=mapnik&marker=${latitude},${longitude}`}
          ></iframe>
          <a
            className="petit"
            href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=13/${latitude}/${longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            Agrandir la carte sur OpenStreetMap
          </a>
        </>
      )}

      {/* Composant réutilisable qui fait sa propre requête avec useFetch */}
      {commune.departement && (
        <CommunesDuDepartement departement={commune.departement} codeActuel={commune.code} />
      )}
    </section>
  )
}

export default DetailCommune
