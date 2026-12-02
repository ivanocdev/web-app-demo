import styled from "styled-components";

export function AccionTabla({ funcion, icono, color, fontSize, titulo }) {
  return (
    <Container
      type="button"
      onClick={funcion}
      $color={color}
      $fontSize={fontSize}
      title={titulo}
      aria-label={titulo}
    >
      {icono}
    </Container>
  );
}
const Container = styled.button`
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: ${(props) => props.$color};
  font-size: ${(props) => props.$fontSize};
  cursor: pointer;
  transition: background-color 0.15s;
  &:hover {
    background-color: ${({ theme }) => theme.color2};
  }
  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 1px;
  }
`;
