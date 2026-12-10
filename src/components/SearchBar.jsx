// Champ de recherche contrôlé :
// la valeur vient du parent (value) et chaque frappe le prévient (onChange).
function SearchBar({ value, onChange, placeholder = 'Rechercher...' }) {
  return (
    <input
      type="search"
      className="champ"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}

export default SearchBar
