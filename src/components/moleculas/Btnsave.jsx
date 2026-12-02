import styled from "styled-components";
import { Icono } from "../../index";
import { v } from "../../styles/variables";

/**
 * Main button of the app.
 * variant="primary" (default) uses `bgcolor` (brand indigo by default);
 * variant="secondary" is an outlined button for less important actions
 * (import/export, cancel, returns) so one screen never shows several
 * competing solid colors.
 */
export function Btnsave({
  funcion,
  titulo,
  bgcolor,
  icono,
  url,
  color,
  disabled,
  width,
  variant = "primary",
  type = "submit",
}) {
  const content = (
    <>
      {icono && <Icono $color="currentColor">{icono}</Icono>}
      {titulo && <span className="btn">{titulo}</span>}
    </>
  );
  return (
    <Container
      $width={width}
      disabled={disabled}
      $color={color}
      type={type}
      $bgcolor={bgcolor || v.colorBotones}
      $variant={variant}
      onClick={funcion}
    >
      {url ? (
        <a className="content" href={url} target="_blank" rel="noreferrer">
          {content}
        </a>
      ) : (
        <span className="content">{content}</span>
      )}
    </Container>
  );
}
const Container = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 18px;
  width: ${(props) => props.$width};
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, box-shadow 0.15s,
    filter 0.15s;

  ${({ $variant, $bgcolor, $color, theme }) =>
    $variant === "secondary"
      ? `
    background-color: ${theme.bgtotal};
    color: ${theme.text};
    border: 1px solid ${theme.color2};
    &:hover:not([disabled]) { background-color: ${theme.bgtotalFuerte}; border-color: ${theme.textsecundario}; }
    .content svg { color: ${v.colorBotones}; }
  `
      : `
    background-color: ${$bgcolor};
    color: ${$color || "#fff"};
    border: 1px solid transparent;
    box-shadow: 0 1px 2px rgba(16, 24, 40, 0.12);
    &:hover:not([disabled]) { filter: brightness(0.92); }
  `}

  .content {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: inherit;
    text-decoration: none;
  }
  &:focus-visible {
    outline: 3px solid ${v.colorBotones}55;
    outline-offset: 2px;
  }
  &:active:not([disabled]) {
    transform: translateY(1px);
  }
  &[disabled] {
    opacity: 0.55;
    cursor: not-allowed;
    box-shadow: none;
  }
`;
