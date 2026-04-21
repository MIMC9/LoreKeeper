import { useState } from "react";

function CharacterForm({ onAdd }) {

    const [name, setName] = useState("");
    const [role, setRole] = useState("");

  return (
    <form className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 max-w-md mx-auto mb-8 flex flex-col gap-3" onSubmit={(e) => {
      e.preventDefault();
      onAdd({ 
        id: Date.now(),
        name,
        role: role || "Desconocido",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.",
        skills: ["Espada", "Escudo", "Armadura"],
        isAntagonist: false,
        createdAt: "2026-04-13",});
      setName("");
      setRole("");
    }}>
      <input className="border border-gray-300 p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Nombre" type="text" value={name} onChange={e => setName(e.target.value)}/>
      <input className="border border-gray-300 p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Rol" type="text" value={role} onChange={e => setRole(e.target.value)}/>

      <button className="bg-indigo-600 text-white text-sm font-bold py-2 rounded hover:bg-indigo-700 hover:cursor-pointer transition-all shadow-md active:scale-95">Guardar Personaje</button>
    </form>
  );
}

export default CharacterForm;
