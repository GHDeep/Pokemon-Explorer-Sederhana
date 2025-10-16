import { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";

export default function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const cardsPerPage = 33;

  useEffect(() => {
    async function fetchPokemons() {
      try {
        setLoading(true);
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=330");
        const data = await res.json();

        const details = await Promise.all(
          data.results.map(async (pokemon) => {
            const resDetail = await fetch(pokemon.url);
            const info = await resDetail.json();

            return {
              id: info.id,
              name: info.name,
              image:
                info.sprites.front_default ||
                info.sprites.other["official-artwork"].front_default,
            };
          })
        );

        setPokemons(details);
      } catch (error) {
        console.error("Gagal memuat data Pokémon:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemons();
  }, []);

  // Filter pencarian
  const filteredPokemons = pokemons.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredPokemons.length / cardsPerPage);
  const startIndex = currentPage * cardsPerPage;
  const currentPokemons = filteredPokemons.slice(
    startIndex,
    startIndex + cardsPerPage
  );

  // Navigasi halaman
  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 0));

  // Loading spinner (animasi Pokéball)
  if (loading)
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <div
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            border: "4px solid black",
            position: "relative",
            overflow: "hidden",
            animation: "spin 1s linear infinite",
          }}
        >
          <div
            style={{
              background: "red",
              height: "50%",
              width: "100%",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              width: "100%",
              height: "4px",
              background: "black",
              transform: "translateY(-50%)",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "18px",
              height: "18px",
              background: "white",
              border: "4px solid black",
              borderRadius: "50%",
              zIndex: 2,
            }}
          ></div>
        </div>

        <p style={{ marginTop: "16px", color: "#000000ff", fontWeight: 700, fontSize: "18px" }}>
          Menangkap Pokémon...
        </p>

        <style>
          {`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    );

  const hasResults = filteredPokemons.length > 0;

  // Tampilan utama
  return (
    <div style={{ textAlign: "center" }}>
      <input
        type="text"
        placeholder="Cari Pokémon..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(0);
        }}
        style={{
          padding: "8px 12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          width: "60%",
          maxWidth: "300px",
        }}
      />

      {hasResults ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "16px",
          }}
        >
          {currentPokemons.map((p) => (
            <PokemonCard key={p.id} id={p.id} name={p.name} image={p.image} />
          ))}
        </div>
      ) : (
        <div
          style={{
            minHeight: "50vh",
            display: "grid",
            placeItems: "center",
            color: "#333",
          }}
        >
          <p>Tidak menemukan Pokémon dengan nama itu</p>
        </div>
      )}

      {hasResults && totalPages > 1 && (
        <div
          style={{
            marginTop: "25px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: currentPage === 0 ? "#ccc" : "#042a94ff",
                color: "white",
                cursor: currentPage === 0 ? "not-allowed" : "pointer",
              }}
            >
              Previous
            </button>

            <span style={{ color: "#030303d5" }}>
              Halaman {currentPage + 1} dari {totalPages}
            </span>

            <button
              onClick={nextPage}
              disabled={currentPage === totalPages - 1}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                backgroundColor:
                  currentPage === totalPages - 1 ? "#ccc" : "#042a94ff",
                color: "white",
                cursor:
                  currentPage === totalPages - 1 ? "not-allowed" : "pointer",
              }}
            >
              Next
            </button>
          </div>

          <div style={{ fontSize: "12px", color: "#063b2f", opacity: 0.9 }}>
            © 2025-Oct · Pradipta Triatmaja Purwa Nugraha · Data oleh
            {" "}
            <a href="https://pokeapi.co/" target="_blank" rel="noreferrer" style={{ color: "inherit" }}>
              PokeAPI
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
