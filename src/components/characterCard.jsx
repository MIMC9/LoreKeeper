export default function CharacterCard({ character, onDelete }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border mx-8 border-gray-100 mb-4 relative group hover:border-indigo-200 animate-fadeIn transition-all duration-300 hover:scale-[1.01]">
      <button
        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 hover:cursor-pointer transition-colors font-bold"
        onClick={() => onDelete(character.id)}
      >
        X
      </button>

      <h2 className="text-xl font-bold text-gray-800">{character.name}</h2>

      <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
        {character.role}
      </span>

      <p className="mt-3 text-gray-600 text-sm leading-relaxed">{character.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {character.skills.map((skill, index) => (
          <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[10px] font-medium">{skill}</span>
        ))}
      </div>
    </div>
  );
}
