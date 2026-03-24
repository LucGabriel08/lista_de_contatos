import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editar } from "../../store/contactsSlice";
import { useNavigate, useParams } from "react-router-dom";
import { RootState } from "../../store/store";

function EditarContato() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const contato = useSelector((state: RootState) =>
    state.contacts.find((c) => c.id === Number(id)),
  );

  const [nome, setNome] = useState(contato?.nome || "");
  const [email, setEmail] = useState(contato?.email || "");
  const [telefone, setTelefone] = useState(contato?.telefone || "");
  const [erroTelefone, setErroTelefone] = useState("");

  function formatarTelefone(valor: string) {
    valor = valor.replace(/\D/g, "");
    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
    return valor;
  }

  function salvar(e: React.FormEvent) {
    e.preventDefault();

    const telefoneLimpo = telefone.replace(/\D/g, "");

    if (telefoneLimpo.length !== 11) {
      setErroTelefone("O telefone deve ter 11 dígitos");
      return;
    }

    setErroTelefone("");

    dispatch(
      editar({
        id: Number(id),
        nome,
        email,
        telefone,
      }),
    );

    navigate("/");
  }

  if (!contato) {
    return (
      <p style={{ textAlign: "center", marginTop: "40px" }}>
        Contato não encontrado
      </p>
    );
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
        onSubmit={salvar}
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
        <h2 style={{ textAlign: "center" }}>Editar Contato</h2>

        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          style={inputStyle}
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          value={telefone}
          onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
          style={inputStyle}
        />

        {erroTelefone && (
          <span style={{ color: "red", fontSize: "12px" }}>{erroTelefone}</span>
        )}

        <button type="submit" style={botaoStyle}>
          Salvar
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
};

const botaoStyle = {
  marginTop: "10px",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "#2f6fed",
  color: "#fff",
  cursor: "pointer",
};

const voltarStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "#e9ecef",
  cursor: "pointer",
};

export default EditarContato;
