import { Link } from 'react-router-dom'

// Carte réutilisable : une image, un titre cliquable et un contenu libre.
// "children" contient ce qu'on place entre <Card> et </Card>.
function Card({ image, titre, lien, children }) {
  return (
    <article className="carte">
      {image && <img src={image} alt={titre} className="carte-image" loading="lazy" />}
      <div className="carte-corps">
        <h3>
          <Link to={lien}>{titre}</Link>
        </h3>
        {children}
      </div>
    </article>
  )
}

export default Card
