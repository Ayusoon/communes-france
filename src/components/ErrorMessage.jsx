// Message affiché quand une erreur survient (par exemple l'API ne répond pas)
function ErrorMessage({ message }) {
  return (
    <div className="erreur">
      <strong>Une erreur est survenue :</strong> {message}
    </div>
  )
}

export default ErrorMessage
