import { useState } from "react";
import styled from "styled-components";
import {
  Title,
  InputText2,
  Btnsave,
  Footer,
  useAuthStore,
} from "../../index";
import { useNavigate } from "react-router-dom";
import { v } from "../../styles/variables";
import { Device } from "../../styles/breakpoints";
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from "../../demo/seed";

export function LoginTemplate() {
  const { loginDirecto, loading } = useAuthStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Shortcut for recruiters / visitors: one click logs in with a demo role.
  const entrarComo = async (email) => {
    setFormData({ email, password: DEMO_PASSWORD });
    const success = await loginDirecto(email, DEMO_PASSWORD);
    if (success) navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await loginDirecto(formData.email, formData.password);
    if (success) {
      navigate("/");
    }
  };

  return (
    <Container>
      <div className="card">
        <ContentLogo>
          <img src={v.logo} alt="Rackly" />
        </ContentLogo>
        <Title $paddingbottom="40px">Ingresar</Title>

        <form onSubmit={handleSubmit}>
          <InputText2>
            <input
              className="form__field"
              placeholder="Correo electrónico"
              aria-label="Correo electrónico"
              autoComplete="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              disabled={loading}
            />
          </InputText2>

          <InputText2>
            <input
              className="form__field"
              placeholder="Contraseña"
              aria-label="Contraseña"
              autoComplete="current-password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              disabled={loading}
            />
          </InputText2>

          <Btnsave
            type="submit"
            titulo={loading ? "Ingresando..." : "Ingresar"}
            width="100%"
            disabled={loading}
          />
        </form>

        <DemoAccess>
          <span>Acceso rápido a la demo</span>
          <div>
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => entrarComo(acc.email)}
                disabled={loading}
              >
                {acc.role}
              </button>
            ))}
          </div>
        </DemoAccess>
      </div>

      <Footer />
    </Container>
  );
}

const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  flex-direction: column;
  padding: 0 10px;
  color: ${({ theme }) => theme.text};
  .card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
    margin: 20px;
    width: 80%;
    @media ${Device.tablet} {
      width: 400px;
    }
  }
`;

const ContentLogo = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px;
  img {
    width: 88px;
    height: 88px;
  }
`;

const DemoAccess = styled.section`
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: ${({ theme }) => theme.colorSubtitle || "#91a4b7"};
  div {
    display: flex;
    gap: 8px;
    justify-content: center;
    flex-wrap: wrap;
  }
  button {
    border: 1px solid rgba(79, 70, 229, 0.4);
    background: rgba(79, 70, 229, 0.08);
    color: #4f46e5;
    padding: 8px 14px;
    border-radius: 999px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
    &:hover:not(:disabled) {
      background: rgba(79, 70, 229, 0.16);
    }
    &:disabled {
      opacity: 0.6;
      cursor: wait;
    }
  }
`;
