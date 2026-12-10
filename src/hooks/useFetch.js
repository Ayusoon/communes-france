import { useState, useEffect } from 'react'

// Hook personnalisé pour charger des données depuis une API.
// Il renvoie 3 informations : les données, l'état de chargement et l'erreur.
function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Permet d'ignorer la réponse si le composant a changé d'URL
    // ou a disparu avant la fin du chargement
    let annule = false

    // Si l'URL est vide (null), il n'y a rien à charger
    if (!url) {
      setData(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    fetch(url)
      .then((reponse) => {
        // fetch ne lève pas d'erreur sur un code 404 ou 500 : on vérifie nous-mêmes
        if (!reponse.ok) {
          throw new Error(`Erreur ${reponse.status} lors du chargement`)
        }
        return reponse.json()
      })
      .then((json) => {
        if (!annule) setData(json)
      })
      .catch((err) => {
        if (!annule) setError(err.message)
      })
      .finally(() => {
        if (!annule) setLoading(false)
      })

    // Fonction de nettoyage appelée quand l'URL change ou que le composant disparaît
    return () => {
      annule = true
    }
  }, [url]) // on recharge à chaque fois que l'URL change

  return { data, loading, error }
}

export default useFetch
