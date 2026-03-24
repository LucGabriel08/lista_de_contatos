import styled from "styled-components";

export const Container = styled.div`
  max-width: 700px;
  margin: 40px auto;
  padding: 0 16px;
`;

export const Search = styled.input`
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  border: none;
  background: #f1f3f5;
  margin-bottom: 20px;
  font-size: 14px;
`;

export const Card = styled.div`
  background: #fff;
  padding: 20px;
  margin-bottom: 16px;
  border-radius: 12px;
  border: 1px solid #e6e6e6;
`;

export const Nome = styled.h3`
  margin: 0;
  font-size: 18px;
`;

export const Info = styled.p`
  margin: 4px 0;
  color: #666;
  font-size: 14px;
`;

export const Divider = styled.hr`
  margin: 16px 0;
  border: none;
  border-top: 1px solid #eee;
`;

export const Actions = styled.div`
  display: flex;
  gap: 10px;
`;

export const BotaoEditar = styled.button`
  background: #e7f0ff;
  color: #2f6fed;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
`;

export const BotaoRemover = styled.button`
  background: #ffe7e7;
  color: #e63946;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
`;

export const Fab = styled.button`
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #2f6fed;
  color: #fff;
  font-size: 30px;
  border: none;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
`;
