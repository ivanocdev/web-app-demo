import styled from "styled-components";
import { LinksArray, SecondarylinksArray, ToggleTema } from "../../../index";
import { v } from "../../../styles/variables";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/AuthStore";
import { forwardRef } from "react";

export const Sidebar = forwardRef(({ state, setState }, ref) => {
  const { cerrarSesion } = useAuthStore();
  const navigate = useNavigate();

  return (
    <Main $isopen={state.toString()}>
      <Container
        ref={ref}
        $isopen={state.toString()}
        className={state ? "active" : ""}
      >
        <div className="Logocontent" onClick={() => setState(!state)}>
          <section className={state ? "content open" : "content"}>
            <div className="Linkicon">
              {state ? <v.felchaizquierdalarga /> : <v.iconobarras />}
            </div>
            {state && <span className="label_ver">Rackly</span>}
          </section>
        </div>

        <Divider />

        {LinksArray.map(({ icon: LinkIcon, label, to }) => (
          <div
            className={state ? "LinkContainer active" : "LinkContainer"}
            key={label}
          >
            <NavLink
              to={to}
              className={({ isActive }) => `Links${isActive ? ` active` : ``}`}
            >
              <section className={state ? "content open" : "content"}>
                <LinkIcon className="Linkicon" />
                <span className={state ? "label_ver" : "label_oculto"}>
                  {label}
                </span>
              </section>
            </NavLink>
          </div>
        ))}
        <Divider />
        {SecondarylinksArray.map(({ icon: LinkIcon, label, to, color }) => (
          <div
            className={state ? "LinkContainer active" : "LinkContainer"}
            key={label}
            onClick={() => {
              if (label === "Salir") {
                cerrarSesion();
                navigate("/login");
              }
            }}
          >
            <NavLink
              to={to}
              className={({ isActive }) => `Links${isActive ? ` active` : ``}`}
            >
              <section className={state ? "content open" : "content"}>
                <LinkIcon color={color} className="Linkicon" />
                <span className={state ? "label_ver" : "label_oculto"}>
                  {label}
                </span>
              </section>
            </NavLink>
          </div>
        ))}
        <ToggleTema />
      </Container>
    </Main>
  );
});

const Container = styled.div`
  background: ${({ theme }) => theme.bgtotal};
  color: ${(props) => props.theme.text};
  position: relative;
  z-index: 2;
  height: 90vh;
  width: 68px;
  overflow: hidden;
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.color2};
  box-shadow: 0 8px 24px -12px rgba(16, 24, 40, 0.25);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 0 10px;
  box-sizing: border-box;
  transition: width 0.25s ease-in-out;

  &.active {
    width: 240px;
  }

  /* Toggle (hamburger / back arrow) and brand */
  .Logocontent {
    cursor: pointer;
    height: 48px;
    display: flex;
    align-items: center;

    .content {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 44px;
      border-radius: 12px;
      transition: background-color 0.15s;
      &:hover {
        background: ${({ theme }) => theme.bgtotalFuerte};
      }
    }
    .content.open {
      justify-content: start;
      gap: 14px;
      padding-left: 14px;
    }
    .Linkicon {
      display: flex;
      font-size: 18px;
    }
    .label_ver {
      font-size: 20px;
      font-weight: 700;
      color: ${(props) => props.theme.text};
    }
  }

  .LinkContainer {
    display: flex;
    width: 100%;
  }

  .Links {
    display: flex;
    align-items: center;
    width: 100%;
    height: 44px;
    border-radius: 12px;
    text-decoration: none;
    color: ${({ theme }) => theme.textsecundario};
    transition: background-color 0.15s, color 0.15s;

    .content {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      &.open {
        justify-content: start;
        gap: 14px;
        padding-left: 14px;
      }
    }
    .Linkicon {
      flex: none;
      font-size: 19px;
    }
    .label_ver {
      font-size: 15px;
      font-weight: 600;
      white-space: nowrap;
    }
    .label_oculto {
      display: none;
    }

    &:hover {
      background: ${({ theme }) => theme.bgtotalFuerte};
      color: ${({ theme }) => theme.text};
    }
    &.active {
      background: ${v.colorBotones}1a;
      color: ${({ theme }) => theme.color1};
    }
    &:focus-visible {
      outline: 3px solid ${v.colorBotones}55;
      outline-offset: 1px;
    }
  }
`;
const Main = styled.div`
  display: flex;
  align-items: center;
  height: 100vh;
  position: fixed;
  padding: 0 30px;
`;

const Divider = styled.div`
  height: 1px;
  width: 100%;
  margin: 10px 0;
  background: ${({ theme }) => theme.color2};
`;
