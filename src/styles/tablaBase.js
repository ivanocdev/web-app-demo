import { css } from "styled-components";
import { v } from "./variables";

/**
 * Shared look for every data table. The table scrolls inside its card
 * (sticky header) and, on narrow screens, sideways instead of squeezing
 * columns on top of each other. Column alignment comes from
 * `columnDef.meta.className` ("centro", "acciones") so header and cells
 * always line up.
 */
export const tablaBase = css`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;

  .tabla-scroll {
    flex: 1;
    min-height: 0;
    overflow: auto;
  }

  .responsive-table {
    width: 100%;
    min-width: var(--tabla-min, 720px);
    border-collapse: separate;
    border-spacing: 0;
    font-size: 14px;

    th,
    td {
      padding: 0 16px;
      text-align: left;
      vertical-align: middle;
      border-bottom: 1px solid ${({ theme }) => theme.color2};
    }

    thead th {
      position: sticky;
      top: 0;
      z-index: 1;
      height: 44px;
      background-color: ${({ theme }) => theme.bgtotalFuerte};
      color: ${({ theme }) => theme.textsecundario};
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      white-space: nowrap;

      .header-content {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .flechas {
        display: flex;
        flex-direction: column;
        font-size: 11px;
        line-height: 0.8;
        color: ${({ theme }) => theme.color2};
        cursor: pointer;
        .active {
          color: ${({ theme }) => theme.color1};
        }
      }
    }

    tbody td {
      height: 52px;
      white-space: nowrap;
      color: ${({ theme }) => theme.text};
    }
    tbody tr {
      transition: background-color 0.12s;
    }
    tbody tr:hover td {
      background-color: ${({ theme }) => theme.bgtotalFuerte};
    }

    .centro {
      text-align: center;
    }
    .acciones {
      width: 1%;
      white-space: nowrap;
      text-align: right;
    }
    .secundario {
      color: ${({ theme }) => theme.textsecundario};
    }

    .resizer {
      display: none;
    }
  }

  /* Status pills used by sales, order lines and users. */
  .estado-badge,
  .estado {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    background-color: #eef2f6;
    color: #475467;

    &.completado,
    &.activo {
      background-color: #e7f6ec;
      color: #1e7b3f;
    }
    &.incompleto,
    &.inactivo {
      background-color: #fdecec;
      color: #b42318;
    }
    &.en_progreso {
      background-color: #fef4e4;
      color: #b54708;
    }
    &.devolucion {
      background-color: ${v.colorBotones}1a;
      color: ${({ theme }) => theme.color1};
    }
  }
`;
