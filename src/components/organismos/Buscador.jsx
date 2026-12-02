import styled from "styled-components";
import { v } from "../../styles/variables";


export function Buscador({ setBuscador }) {
  function buscar(e) {
    const valor = e.target.value;
    setBuscador(valor);
  }

  return (
    <Container>
      <section className="content">
        <v.iconobuscar className="icono" />
        <input type="text" placeholder="Buscar..." onChange={buscar} />
      </section>
    </Container>
  );
}

const Container = styled.div`
  flex: 1;
  min-width: 0;
  height: 42px;
  border-radius: 10px;
  align-items: center;
  display: flex;
  color: ${(props) => props.theme.textsecundario};
  border: 1px solid ${({ theme }) => theme.color2};
  background-color: ${(props) => props.theme.bgtotal};
  transition: border-color 0.15s, box-shadow 0.15s;
  &:focus-within {
    border-color: ${v.colorBotones};
    box-shadow: 0 0 0 3px ${v.colorBotones}26;
  }
  .content {
    gap: 10px;
    display: flex;
    align-items: center;
    width: 100%;
    padding: 0 12px;
    .icono {
      flex: none;
      font-size: 15px;
      color: ${(props) => props.theme.textsecundario};
    }
    input {
      font-size: 15px;
      width: 100%;
      outline: none;
      background: none;
      border: 0;
      color: ${({ theme }) => theme.text};
      &::placeholder {
        color: ${({ theme }) => theme.textsecundario};
      }
    }
  }
`;
