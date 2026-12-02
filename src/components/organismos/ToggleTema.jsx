import styled from "styled-components";
import { FiMoon, FiSun } from "react-icons/fi";
import { useThemeStore } from "../../store/ThemeStore";
import { v } from "../../styles/variables";

/** Light / dark switch: shows the theme you will switch to. */
export function ToggleTema() {
  const { theme, setTheme } = useThemeStore();
  const oscuro = theme === "Dark";
  const etiqueta = oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro";

  return (
    <Container>
      <button
        type="button"
        onClick={setTheme}
        aria-pressed={oscuro}
        aria-label={etiqueta}
        title={etiqueta}
      >
        {oscuro ? <FiSun /> : <FiMoon />}
      </button>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 8px;

  button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid ${({ theme }) => theme.color2};
    border-radius: 12px;
    background: ${({ theme }) => theme.bgtotal};
    color: ${({ theme }) => theme.textsecundario};
    font-size: 18px;
    cursor: pointer;
    transition: background-color 0.15s, color 0.15s;
    &:hover {
      background: ${({ theme }) => theme.bgtotalFuerte};
      color: ${({ theme }) => theme.text};
    }
    &:focus-visible {
      outline: 3px solid ${v.colorBotones}55;
      outline-offset: 2px;
    }
  }
`;
