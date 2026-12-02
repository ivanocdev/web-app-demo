import { createGlobalStyle } from "styled-components";
export const GlobalStyles = createGlobalStyle`
    body{
        margin:0;
        padding: 0;
        box-sizing: border-box;
        background-color: ${({ theme }) => theme.bgtotal};
        font-family: "Inter Variable", "Inter", system-ui, sans-serif;
        color: ${({ theme }) => theme.text};
        -webkit-font-smoothing: antialiased;
    }
    /* Form controls don't inherit the page font by default. */
    button, input, select, textarea {
        font-family: inherit;
    }
`;
