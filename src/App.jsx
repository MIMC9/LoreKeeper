import { useEffect, useState } from "react";
import { characters } from "./data/characters";
import CharacterCard from "./components/characterCard";
import CharacterForm from "./components/characterForm";
import SearchBar from "./components/searchBar";
import "./App.css";

function App() {
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem("lorekeeper_characters");
    return saved ? JSON.parse(saved) : characters;
  });

  const addCharacter = (newChar) => {
    setList([...list, newChar]);
  };

  const deleteCharacter = (id) => {
    setList(list.filter((char) => char.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("lorekeeper_characters", JSON.stringify(list));
  }, [list]);

  /*BUSQUEDA DE PERSONAJES*/

  const [search, setSearch] = useState("");

  // console.log("Buscando: ", search);

  const filteredList = list.filter((char) => {
    const coincidence = char.name.toLowerCase().includes(search.toLowerCase());

    // console.log(`¿${char.name} coincide con ${search}?`, coincidence);

    return coincidence;
  });

  // console.log("personajes filtrados: ", filteredList);

  /*RESETEAR BASE DE DATOS*/

  const resetDatabase = () => {
    if (
      window.confirm(
        "¿Estás seguro de que quieres resetear la base de datos? Esta acción no se puede deshacer.",
      )
    ) {
      setList(characters);
    }
  };

  return (
    <div className="main-container">
      <h1 className="text-3xl font-light text-slate-500 text-center mb-12 mt-12 tracking-[0.2em] uppercase">
        Lore <span className="font-bold text-slate-800">Keeper</span>
      </h1>

      <SearchBar value={search} onChange={setSearch} />

      <section className="form-section">
        <CharacterForm onAdd={addCharacter} />
        <button
          className="text-xs ml-5 text-gray-400 hover:text-indigo-600 underline cursor-pointer transition-colors"
          onClick={resetDatabase}
        >
          Resetear Base de Datos
        </button>
      </section>

      <section className="list-section">
        {filteredList.map((char) => (
          <CharacterCard
            key={char.id}
            character={char}
            onDelete={deleteCharacter}
          />
        ))}
      </section>
    </div>
  );
}

export default App;
