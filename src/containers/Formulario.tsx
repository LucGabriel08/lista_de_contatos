import { useState } from "react";
import { useDispatch } from "react-redux";
import { adicionar } from "../store/contactsSlice";
import { useNavigate } from "react-router-dom";

function Formulario() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [erroTelefone, setErroTelefone] = useState("");

  function formatarTelefone(valor: string) {
    valor = valor.replace(/\D/g, "");
    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
    return valor;
  }

  function cadastrar(e: React.FormEvent) {
    e.preventDefault();
    const telefoneLimpo = telefone.replace(/\D/g, "");
    if (telefoneLimpo.length !== 11) {
      setErroTelefone("O telefone deve ter 11 dígitos");
      return;
    }
    setErroTelefone("");
    dispatch(
      adicionar({
        nome,
        email,
        telefone,
      }),
    );
    navigate("/");
  }
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
      }}
    >
      <form
        onSubmit={cadastrar}
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0px 10px 30px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
          Novo Contato
        </h2>
        <input
          placeholder="Digite o nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="exemplo@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="(00) 00000-0000"
          value={telefone}
          onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
          style={inputStyle}
        />
        {erroTelefone && (
          <span style={{ color: "red", fontSize: "12px" }}>{erroTelefone}</span>
        )}
        <button type="submit" style={botaoStyle}>
          Cadastrar
        </button>
        <button type="button" onClick={() => navigate("/")} style={voltarStyle}>
          ← Voltar
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "#f1f3f5",
  fontSize: "14px",
};

const botaoStyle = {
  marginTop: "10px",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "#2f6fed",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "500",
};

const voltarStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "#e9ecef",
  cursor: "pointer",
};

export default Formulario;
