export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative max-w-md mx-auto mb-8">
      {/* Icono decorativo */}
      <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
        🔍
      </span>
      
      <input
        type="text"
        placeholder="Buscar personaje o rol..."
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)} // Aquí enviamos el dato hacia arriba
      />
      
      {value && (
        <button 
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-3 text-gray-400 hover:text-gray-600 hover:cursor-pointer transition-colors font-bold"
        >
          ✕
        </button>
      )}
    </div>
  );
}