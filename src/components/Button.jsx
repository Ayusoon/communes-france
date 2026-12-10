// Bouton réutilisable.
// "variante" permet de changer son style : "principal" ou "secondaire".
// Les autres props (onClick, type, disabled...) sont transmises au <button>.
function Button({ children, variante = 'principal', ...props }) {
  return (
    <button className={`bouton bouton-${variante}`} {...props}>
      {children}
    </button>
  )
}

export default Button
