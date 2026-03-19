import { createGlobalStyle, styled } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: "Google Sans", sans-serif;
    }
`;

export const Container = styled.div`
    max-width: 1140px;
    width: 100%;
    margin: 0 auto;
`;