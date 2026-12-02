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
    /* SweetAlert dialogs use the app font and the same rounded corners. */
    .swal2-popup {
        font-family: inherit;
        border-radius: 16px;
    }
    .swal2-styled.swal2-confirm,
    .swal2-styled.swal2-cancel,
    .swal2-styled.swal2-deny {
        border-radius: 10px;
        font-weight: 600;
    }
    /* Form controls don't inherit the page font by default. */
    button, input, select, textarea {
        font-family: inherit;
    }
`;
