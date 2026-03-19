import styled from "styled-components"

const ParagrafoStyle = styled.p`
    color: ${({theme}) => theme.colors.corParagrafo};
`;

const ParagrafoSobreStyle = styled.p`
    color: ${({theme}) => theme.colors.corTextoPrincipal};
`;

export const Paragrafo = ({paragrafoText}) => {
    return <ParagrafoStyle>{paragrafoText}</ParagrafoStyle>
}

export const ParagrafoSobre = ({text}) => {
    let texto = text.split(":");
    
    let formatBoldText = texto[0];
    let textInf = texto[1];

    return <ParagrafoSobreStyle><strong>{formatBoldText}</strong>:{textInf}</ParagrafoSobreStyle>
}