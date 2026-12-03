import { css } from "styled-components";
import { Device } from "./breakpoints";

/**
 * Layout shared by the list screens: page title on top and a card with a
 * toolbar (search on the left, actions on the right) and the table.
 */
export const pageLayout = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-sizing: border-box;
  min-height: calc(100vh - 70px);
  padding: 16px;

  .main {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    border-radius: 14px;
    border: 1px solid ${({ theme }) => theme.color2};
    background-color: ${({ theme }) => theme.bgtotal};
    box-shadow: 0 1px 3px rgba(16, 24, 40, 0.08);
    overflow: hidden;

    > .header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 16px;
      background-color: ${({ theme }) => theme.bgtotalFuerte};
      border-bottom: 1px solid ${({ theme }) => theme.color2};
    }
  }

  .toolbar-busqueda {
    display: flex;
    gap: 10px;
    flex: 1 1 240px;
    max-width: 420px;
  }
  .toolbar-acciones {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  @media (max-width: 575px) {
    .toolbar-busqueda {
      max-width: none;
    }
    .toolbar-acciones {
      width: 100%;
      > * {
        flex: 1 1 auto;
      }
    }
  }

  /* La página crece con la tabla y se desplaza completa; antes medía
     100vh y la tabla tenía su propia barra en pantallas bajas */
  @media ${Device.tablet} {
    min-height: 100vh;
    padding: 24px 24px 24px 0;
  }
`;
