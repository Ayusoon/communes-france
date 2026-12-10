// Page "À propos" : informations sur le projet
function APropos() {
  return (
    <section>
      <h1>À propos</h1>
      <p>
        Projet final React réalisé par Arthur Chassot. L'application utilise
        l'API gratuite <a href="https://restcountries.com" target="_blank" rel="noreferrer">REST Countries</a>.
      </p>
      <h2>Technologies</h2>
      <ul>
        <li>React + Vite</li>
        <li>React Router (navigation entre les pages)</li>
        <li>Context + localStorage (favoris conservés au rechargement)</li>
      </ul>
    </section>
  )
}

export default APropos
