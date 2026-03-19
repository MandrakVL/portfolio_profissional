import styled from "styled-components";

const BotaoStyle = styled.button`
    width: 160px;
    height: 40px;
    background-color: ${({theme}) => theme.colors.corBotao};
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
`;

export const Botao = ({name}) => {
    return <BotaoStyle>{name}</BotaoStyle>
}