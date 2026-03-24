import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import { remover } from "../store/contactsSlice";
import { Link } from "react-router-dom";
import * as S from "./styles";

function ListaContatos() {
  const contatos = useSelector((state: RootState) => state.contacts);
  const dispatch = useDispatch();
  const [busca, setBusca] = useState("");

  const contatosFiltrados = contatos.filter(
    (c) =>
      c.nome.toLowerCase().includes(busca.toLowerCase()) ||
      c.email.toLowerCase().includes(busca.toLowerCase()) ||
      c.telefone.includes(busca),
  );
  return (
    <S.Container>
      <S.Search
        placeholder="Buscar"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      {contatosFiltrados.length === 0 && (
        <p style={{ textAlign: "center", color: "#777" }}>
          Nenhum contato cadastrado
        </p>
      )}
      {contatosFiltrados.map((c) => (
        <S.Card key={c.id}>
          <div>
            <S.Nome>{c.nome}</S.Nome>
            <S.Info>{c.email}</S.Info>
            <S.Info>{c.telefone}</S.Info>
          </div>
          <S.Divider />
          <S.Actions>
            <Link to={`/editar/${c.id}`}>
              <S.BotaoEditar>Editar</S.BotaoEditar>
            </Link>
            <S.BotaoRemover onClick={() => dispatch(remover(c.id))}>
              Remover
            </S.BotaoRemover>
          </S.Actions>
        </S.Card>
      ))}
      <Link to="/novo">
        <S.Fab>+</S.Fab>
      </Link>
    </S.Container>
  );
}

export default ListaContatos;
