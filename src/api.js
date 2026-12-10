// Adresse de base de l'API "Découpage administratif" (gratuite, sans clé)
export const API_URL = 'https://geo.api.gouv.fr'

// Formate un nombre à la française : 2165423 -> "2 165 423"
export function formaterNombre(nombre) {
  return (nombre ?? 0).toLocaleString('fr-FR')
}
