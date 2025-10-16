import { Link } from "react-router-dom";

export default function PokemonCard({ id, name, image }) {
  return (
    <Link
      to={`/pokemon/${id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "12px",
          textAlign: "center",
          width: "150px",
          background: "#f7f7f7",
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
      >
        <img src={image} alt={name} width="100" height="100" />
        <h3 style={{ textTransform: "capitalize" }}>{name}</h3>
        <p style={{ color: "#888", margin: 0 }}>ID: {id}</p>
      </div>
    </Link>
  );
}
