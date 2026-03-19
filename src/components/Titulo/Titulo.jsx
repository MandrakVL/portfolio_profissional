import { useState } from "react";
import styled from "styled-components";

// -- Estilização --

const TituloStyle = styled.h1`
    color: ${({theme}) => theme.colors.corTextoPrincipal};
    font-size: ${({ $fontSize = 0 }) => `${$fontSize}px`};
`;

const CorTitulo = styled.span`
    color: ${({theme}) => theme.colors.corTextoSegundaria};
`;

const TituloSegundarioStyle = styled.h2`
    color: ${({theme}) => theme.colors.corTextoSegundaria};
    font-size: ${({ $fontSize = 0 }) => `${$fontSize}px`};
`;

// -- Componente --

export const TituloPrincipalInicio = ({tituloName, fontSize}) => {
    return <TituloStyle $fontSize={fontSize}>{tituloName}</TituloStyle>
}

export const TituloSegundarioInicio = ({tituloText, fontSize}) => {
    return <TituloSegundarioStyle $fontSize={fontSize}>{tituloText}</TituloSegundarioStyle>
}

export const TituloPrincipalGeral = ({tituloName, fontSize}) => {
    return <TituloStyle $fontSize={fontSize}>{tituloName}</TituloStyle>
}