import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function PokemonDetail() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await res.json();
        setPokemon(data);
      } catch (error) {
        console.error("Gagal memuat detail Pokémon:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [id]);

  if (loading)
    return <p style={{ textAlign: "center" }}>Memuat detail Pokémon...</p>;

  if (!pokemon)
    return <p style={{ textAlign: "center" }}>Pokémon tidak ditemukan.</p>;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <img
        src={
          pokemon.sprites.other["official-artwork"].front_default ||
          pokemon.sprites.front_default
        }
        alt={pokemon.name}
        width="200"
      />
      <h2 style={{ textTransform: "capitalize" }}>{pokemon.name}</h2>
      <p>
        <strong>ID:</strong> {pokemon.id}
      </p>
      <p>
        <strong>Weight:</strong> {pokemon.weight}
      </p>

      <p>
        <strong>Type:</strong>{" "}
        {pokemon.types.map((t) => t.type.name).join(", ")}
      </p>

      <p>
        <strong>Abilities:</strong>{" "}
        {pokemon.abilities.map((a) => a.ability.name).join(", ")}
      </p>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "8px 16px",
          backgroundColor: "#0a98ebff",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        Kembali
      </Link>
    </div>
  );
}

