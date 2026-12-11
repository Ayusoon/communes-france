// Page "À propos" : informations sur le projet
function APropos() {
  return (
    <section>
      <h1>À propos</h1>
      <p>
        Projet final React réalisé par Arthur Chassot. Les données viennent de
        l'API publique et gratuite{' '}
        <a href="https://geo.api.gouv.fr/decoupage-administratif" target="_blank" rel="noreferrer">
          Découpage administratif
        </a>{' '}
        (geo.api.gouv.fr), sans clé. Les photos et résumés des communes viennent de
        l'API de Wikipédia, et les cartes d'OpenStreetMap.
      </p>
      <h2>Technologies</h2>
      <ul>
        <li>React + Vite</li>
        <li>React Router (navigation entre les pages)</li>
        <li>Hook personnalisé useFetch (chargement des données)</li>
        <li>Hook useWikipedia (photos et résumés des communes)</li>
        <li>Context + localStorage (favoris conservés au rechargement)</li>
        <li>Mode sombre avec des variables CSS</li>
      </ul>
    </section>
  )
}

export default APropos
