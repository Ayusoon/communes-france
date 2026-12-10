import { useState, useEffect } from 'react'

// Fonctionne comme useState, mais la valeur est aussi enregistrée
// dans le localStorage du navigateur : elle survit au rechargement de la page.
function useLocalStorage(cle, valeurInitiale) {
  const [valeur, setValeur] = useState(() => {
    // Au premier affichage, on essaie de relire la valeur sauvegardée
    const sauvegarde = localStorage.getItem(cle)
    return sauvegarde !== null ? JSON.parse(sauvegarde) : valeurInitiale
  })

  // À chaque changement de la valeur, on la sauvegarde (en texte JSON)
  useEffect(() => {
    localStorage.setItem(cle, JSON.stringify(valeur))
  }, [cle, valeur])

  return [valeur, setValeur]
}

export default useLocalStorage
