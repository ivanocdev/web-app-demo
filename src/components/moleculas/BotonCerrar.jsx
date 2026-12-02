import styled from "styled-components";
import { RiCloseLine } from "react-icons/ri";
import { v } from "../../styles/variables";

/** Close button for modals: real button, visible hover and keyboard focus. */
export function BotonCerrar({ onClick, etiqueta = "Cerrar" }) {
  return (
    <Boton type="button" onClick={onClick} aria-label={etiqueta} title={etiqueta}>
      <RiCloseLine />
    </Boton>
  );
}

const Boton = styled.button`
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: ${({ theme }) => theme.textsecundario};
  font-size: 22px;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
  &:hover {
    background: ${({ theme }) => theme.bgtotalFuerte};
    color: ${({ theme }) => theme.text};
  }
  &:focus-visible {
    outline: 3px solid ${v.colorBotones}55;
    outline-offset: 1px;
  }
`;
