import { Link } from 'react-router-dom'
import useWikipedia from '../hooks/useWikipedia.js'
import Card from '../components/Card.jsx'

// Quelques grandes villes mises en avant sur l'accueil.
// Liste écrite à la main : code INSEE, nom et département.
const VILLES_A_LA_UNE = [
  { code: '75056', nom: 'Paris', departement: { code: '75', nom: 'Paris' } },
  { code: '13055', nom: 'Marseille', departement: { code: '13', nom: 'Bouches-du-Rhône' } },
  { code: '69123', nom: 'Lyon', departement: { code: '69', nom: 'Rhône' } },
  { code: '31555', nom: 'Toulouse', departement: { code: '31', nom: 'Haute-Garonne' } },
  { code: '06088', nom: 'Nice', departement: { code: '06', nom: 'Alpes-Maritimes' } },
  { code: '33063', nom: 'Bordeaux', departement: { code: '33', nom: 'Gironde' } },
  { code: '44109', nom: 'Nantes', departement: { code: '44', nom: 'Loire-Atlantique' } },
  { code: '67482', nom: 'Strasbourg', departement: { code: '67', nom: 'Bas-Rhin' } },
]

// Page d'accueil : présentation et grandes villes à découvrir
function Accueil() {
  // Photos Wikipédia des villes à la une
  const { infos } = useWikipedia(VILLES_A_LA_UNE)

  return (
    <>
      <section className="banniere">
        <h1>Bienvenue sur Communes de France</h1>
        <p>
          Retrouve n'importe quelle commune française par son nom ou son code
          postal : population, superficie, photo, carte, communes voisines...
          Ajoute tes communes préférées en favoris pour les comparer !
        </p>
        <Link to="/recherche" className="bouton">
          Rechercher une commune
        </Link>
      </section>

      <section>
        <h2>Grandes villes à découvrir</h2>
        <div className="grille">
          {VILLES_A_LA_UNE.map((ville) => (
            <Card
              key={ville.code}
              titre={ville.nom}
              lien={`/commune/${ville.code}`}
              image={infos[ville.code]?.image || '/commune.svg'}
            >
              <p className="petit">{ville.departement.nom}</p>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}

export default Accueil
