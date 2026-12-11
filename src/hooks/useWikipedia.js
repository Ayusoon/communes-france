import useFetch from './useFetch.js'

// Adresse de l'API de Wikipédia en français.
// "origin=*" est obligatoire pour pouvoir l'appeler depuis un navigateur (CORS).
const WIKI_API = 'https://fr.wikipedia.org/w/api.php'

// Pour une commune, on essaie deux titres d'article :
// 1. "Nom (Département)", utilisé quand plusieurs communes ont le même nom
//    (ex : "Saint-Denis (Seine-Saint-Denis)")
// 2. "Nom" tout court (ex : "Lyon")
function titresPossibles(commune) {
  return [`${commune.nom} (${commune.departement?.nom})`, commune.nom]
}

// Hook qui récupère une image (et si demandé un résumé) Wikipédia
// pour une liste de communes, en UNE seule requête.
// Renvoie un objet { "code INSEE": { image, resume, titre } }.
function useWikipedia(listeCommunes, avecResume = false) {
  // Wikipédia accepte 50 titres par requête : 25 communes x 2 titres
  const communes = listeCommunes.slice(0, 25)
  const titres = communes.flatMap(titresPossibles)

  // Pas de commune : pas de requête (useFetch accepte une URL null)
  let url = null
  if (titres.length > 0) {
    const params = new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      origin: '*',
      redirects: '1', // suit les redirections entre articles
      prop: avecResume ? 'pageimages|pageprops|extracts' : 'pageimages|pageprops',
      ppprop: 'disambiguation', // pour repérer les pages d'homonymie
      piprop: 'thumbnail',
      pithumbsize: avecResume ? '900' : '400', // largeur de l'image en pixels
      titles: titres.join('|'),
    })
    if (avecResume) {
      params.set('exintro', '1') // seulement l'introduction
      params.set('explaintext', '1') // texte brut, sans HTML
      params.set('exsentences', '3') // 3 phrases maximum
    }
    url = `${WIKI_API}?${params}`
  }

  const { data, loading } = useFetch(url)

  // On transforme la réponse de Wikipédia en un objet simple, rangé par code INSEE
  const infos = {}
  if (data?.query) {
    const { pages = [], normalized = [], redirects = [] } = data.query

    // Retrouve la page correspondant à un titre demandé
    // (Wikipédia peut avoir corrigé le titre, puis suivi une redirection)
    function trouverPage(titre) {
      const corrige = normalized.find((n) => n.from === titre)?.to ?? titre
      const final = redirects.find((r) => r.from === corrige)?.to ?? corrige
      return pages.find((p) => p.title === final)
    }

    for (const commune of communes) {
      // On garde le premier titre qui existe et qui n'est pas une page d'homonymie
      const page = titresPossibles(commune)
        .map(trouverPage)
        .find((p) => p && !p.missing && !p.pageprops?.disambiguation)

      if (page) {
        infos[commune.code] = {
          titre: page.title,
          image: page.thumbnail?.source,
          resume: page.extract,
        }
      }
    }
  }

  return { infos, loading }
}

export default useWikipedia
