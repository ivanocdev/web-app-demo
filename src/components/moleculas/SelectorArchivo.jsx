import styled from "styled-components";
import { FiUploadCloud } from "react-icons/fi";
import { v } from "../../styles/variables";

/** Large click target to pick a file, with a short hint of what happens next. */
export function SelectorArchivo({ titulo, ayuda, onClick, procesando }) {
  return (
    <Zona type="button" onClick={onClick} disabled={procesando}>
      <span className="icono" aria-hidden="true">
        <FiUploadCloud />
      </span>
      <strong>{procesando ? "Leyendo archivo..." : titulo}</strong>
      {ayuda && <small>{ayuda}</small>}
    </Zona>
  );
}

const Zona = styled.button`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 22px 16px;
  border: 1.5px dashed ${({ theme }) => theme.color2};
  border-radius: 12px;
  background: ${({ theme }) => theme.bgtotalFuerte};
  color: ${({ theme }) => theme.text};
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s;

  .icono {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: ${v.colorBotones}1a;
    color: ${v.colorBotones};
    font-size: 22px;
  }
  strong {
    font-size: 15px;
    font-weight: 600;
  }
  small {
    font-size: 13px;
    color: ${({ theme }) => theme.textsecundario};
  }
  &:hover:not([disabled]) {
    border-color: ${v.colorBotones};
    background: ${v.colorBotones}0d;
  }
  &:focus-visible {
    outline: 3px solid ${v.colorBotones}55;
    outline-offset: 2px;
  }
  &[disabled] {
    cursor: progress;
    opacity: 0.7;
  }
`;
