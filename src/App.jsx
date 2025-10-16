import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PokemonList from "./Komponen/PokemonList";
import PokemonDetail from "./Komponen/PokemonDetail";

export default function App() {
  return (
    <Router>
      <div
        style={{
          margin: 0,
          padding: "20px",
          textAlign: "center",
          backgroundColor: "#20dd95ff",
          minHeight: "100vh",
        }}
      >
        <h1>🔍 Pokémon Explorer</h1>
        <p style={{ fontWeight: 300, fontSize: "18px" }}>
          Menampilkan daftar Pokémon dari PokeAPI :
        </p>

        <Routes>
          <Route path="/" element={<PokemonList />} />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

