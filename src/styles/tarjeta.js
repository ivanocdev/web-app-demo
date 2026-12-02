import { css } from "styled-components";
import { v } from "./variables";

/** Card surface shared by the dashboard widgets. */
export const tarjeta = css`
  box-sizing: border-box;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.color2};
  background-color: ${({ theme }) => theme.bgtotal};
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.06);
  color: ${({ theme }) => theme.text};

  .tarjeta-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }
  .tarjeta-icono {
    flex: none;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 9px;
    background: ${v.colorBotones}1a;
    color: ${({ theme }) => theme.color1};
    font-size: 15px;
  }
  .tarjeta-titulos {
    flex: 1;
    min-width: 0;
    h2 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
      line-height: 1.25;
    }
    p {
      margin: 1px 0 0;
      font-size: 12px;
      color: ${({ theme }) => theme.textsecundario};
    }
  }
  .tarjeta-cuerpo {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }

  .loading,
  .empty {
    flex: 1;
    display: grid;
    place-items: center;
    min-height: 60px;
    p {
      margin: 0;
      font-size: 13px;
      color: ${({ theme }) => theme.textsecundario};
    }
  }
  .loading p {
    animation: tarjeta-pulso 1.5s infinite;
  }
  @keyframes tarjeta-pulso {
    50% {
      opacity: 0.5;
    }
  }

  /* Rows "label / secondary label ... value or badge". */
  .lista {
    margin: 0;
    padding: 0;
    list-style: none;
    li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 8px 0;
      border-bottom: 1px solid ${({ theme }) => theme.color2};
      &:last-child {
        border-bottom: 0;
      }
    }
    .principal {
      font-size: 13px;
      font-weight: 500;
    }
    .secundario {
      font-size: 12px;
      color: ${({ theme }) => theme.textsecundario};
    }
    .valor {
      font-size: 14px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  }

  .badge {
    flex: none;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    background-color: #eef2f6;
    color: #475467;
    &.verde,
    &.completado {
      background-color: #e7f6ec;
      color: #1e7b3f;
    }
    &.ambar,
    &.en_progreso {
      background-color: #fef4e4;
      color: #b54708;
    }
    &.rojo,
    &.incompleto {
      background-color: #fdecec;
      color: #b42318;
    }
    &.devolucion,
    &.salida {
      background-color: ${v.colorBotones}1a;
      color: ${({ theme }) => theme.color1};
    }
    &.entrada {
      background-color: #e7f6ec;
      color: #1e7b3f;
    }
  }
`;
