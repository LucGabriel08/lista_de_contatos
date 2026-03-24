import ListaContatos from "../containers/ListaContatos";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "0 16px",
      }}
    >
      <h1
        style={{
          marginBottom: "20px",
          fontSize: "24px",
          fontWeight: "600",
        }}
      >
        Lista de Contatos
      </h1>
      <ListaContatos />
      <Link to="/novo">
        <button
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "#007bff",
            color: "#fff",
            border: "none",
            fontSize: "30px",
            cursor: "pointer",
            boxShadow: "0px 6px 16px rgba(0,0,0,0.2)",
          }}
        >
          +
        </button>
      </Link>
    </div>
  );
}

export default Home;
