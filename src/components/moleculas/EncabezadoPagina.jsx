import styled from "styled-components";
import { FaArrowLeft } from "react-icons/fa6";
import { v } from "../../styles/variables";

/** Page title used by every screen: optional back button, icon, title and subtitle. */
export function EncabezadoPagina({ icono: IconoPagina, titulo, subtitulo, onVolver }) {
  return (
    <Header>
      {onVolver && (
        <button type="button" className="volver" onClick={onVolver} aria-label="Volver">
          <FaArrowLeft />
        </button>
      )}
      {IconoPagina && (
        <span className="icono" aria-hidden="true">
          <IconoPagina />
        </span>
      )}
      <div className="textos">
        <h1>{titulo}</h1>
        {subtitulo && <p>{subtitulo}</p>}
      </div>
    </Header>
  );
}

const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 40px;

  .volver,
  .icono {
    flex: none;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    font-size: 17px;
  }
  .volver {
    border: 1px solid ${({ theme }) => theme.color2};
    background: ${({ theme }) => theme.bgtotal};
    color: ${({ theme }) => theme.text};
    cursor: pointer;
    transition: background-color 0.15s;
    &:hover {
      background: ${({ theme }) => theme.bgtotalFuerte};
    }
    &:focus-visible {
      outline: 3px solid ${v.colorBotones}55;
      outline-offset: 2px;
    }
  }
  .icono {
    background: ${v.colorBotones}1a;
    color: ${({ theme }) => theme.color1};
  }
  .textos {
    min-width: 0;
  }
  h1 {
    margin: 0;
    font-size: 22px;
    font-weight: 700;
    line-height: 1.2;
    color: ${({ theme }) => theme.text};
  }
  p {
    margin: 2px 0 0;
    font-size: 14px;
    color: ${({ theme }) => theme.textsecundario};
  }
`;
