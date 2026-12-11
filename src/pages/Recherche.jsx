import { useState } from 'react'
import useFetch from '../hooks/useFetch.js'
import useWikipedia from '../hooks/useWikipedia.js'
import { API_URL } from '../api.js'
import SearchBar from '../components/SearchBar.jsx'
import CommuneCard from '../components/CommuneCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

// Champs demandés à l'API pour chaque commune
const CHAMPS = 'nom,code,codesPostaux,population,departement'

// Construit l'adresse de l'API à partir de la recherche et du département choisi.
// Renvoie null tant qu'il n'y a pas assez d'informations pour chercher.
function construireUrl(texte, departement) {
  const recherche = texte.trim()

  if (recherche.length < 2 && !departement) {
    return null
  }

  const params = new URLSearchParams({ fields: CHAMPS })

  if (/^\d{5}$/.test(recherche)) {
    // 5 chiffres : c'est un code postal
    params.set('codePostal', recherche)
  } else if (recherche.length >= 2) {
    params.set('nom', recherche)
  }

  if (departement) {
    params.set('codeDepartement', departement)
  }

  return `${API_URL}/communes?${params}`
}

function Recherche() {
  // Formulaire contrôlé : React garde la valeur de chaque champ dans un état
  const [texte, setTexte] = useState('')
  const [departement, setDepartement] = useState('')
  const [tri, setTri] = useState('population')

  // Liste des départements pour remplir le menu déroulant
  const { data: departements } = useFetch(`${API_URL}/departements?fields=nom,code`)

  // Résultats : l'URL change à chaque frappe, useFetch recharge alors les données
  const url = construireUrl(texte, departement)
  const { data: communes, loading, error } = useFetch(url)

  // Tri choisi par l'utilisateur, puis on garde les 24 premières communes.
  // On trie une copie ([...communes]) pour ne pas modifier les données reçues.
  const resultats = communes
    ? [...communes]
        .sort((a, b) =>
          tri === 'nom'
            ? a.nom.localeCompare(b.nom, 'fr') // ordre alphabétique (gère les accents)
            : (b.population ?? 0) - (a.population ?? 0), // plus peuplée d'abord
        )
        .slice(0, 24)
    : []

  // Images Wikipédia des communes affichées (une seule requête pour toutes)
  const { infos } = useWikipedia(resultats)

  return (
    <section>
      <h1>Rechercher une commune</h1>

      {/* preventDefault évite le rechargement de la page si on appuie sur Entrée */}
      <form className="formulaire" onSubmit={(e) => e.preventDefault()}>
        <SearchBar
          value={texte}
          onChange={setTexte}
          placeholder="Nom de commune ou code postal (ex : Lyon, 33000)"
        />

        <select
          className="champ"
          value={departement}
          onChange={(e) => setDepartement(e.target.value)}
        >
          <option value="">Tous les départements</option>
          {departements?.map((dep) => (
            <option key={dep.code} value={dep.code}>
              {dep.code} - {dep.nom}
            </option>
          ))}
        </select>

        <select className="champ" value={tri} onChange={(e) => setTri(e.target.value)}>
          <option value="population">Trier par population</option>
          <option value="nom">Trier par nom (A → Z)</option>
        </select>
      </form>

      {/* Affichage selon l'état : pas de recherche, chargement, erreur ou résultats */}
      {!url && <p className="info">Tape au moins 2 lettres ou choisis un département.</p>}
      {url && loading && <Loader texte="Recherche des communes..." />}
      {url && error && <ErrorMessage message={error} />}

      {url && !loading && !error && communes && (
        <>
          <p className="info">
            {communes.length} commune(s) trouvée(s)
            {communes.length > resultats.length && ` — affichage des ${resultats.length} premières`}
          </p>
          <div className="grille">
            {resultats.map((commune) => (
              <CommuneCard
                key={commune.code}
                commune={commune}
                image={infos[commune.code]?.image}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default Recherche
