import styled from "styled-components";
import { Paragrafo } from "../components/Paragrafo/Paragrafo";

const BoxHabilidade = styled.div`
    background: linear-gradient(-90deg, #0c0e14, #131623);
    height: 250px; 
    text-align: center;
    border-radius: 8px;
    border: 2px solid #1E2133;
    padding: 1rem;
    box-shadow: 0px 0px 15px rgba(0, 0, 0, 0.03);
    position: relative;

    img {
        height: 100px;
    }

    span {
        text-align: left;
        display: block;
        color: #fff;
        font-size: 12px;
        margin-top: 1rem;
        margin-bottom: 0.4rem;
    }

    &::after {
        content: "";
        width: 15px;
        height: 70px;
        border-radius: 4px 0px 0px 4px;
        background-color: #1E2133;
        box-shadow: 0px 0px 15px rgba(30, 33, 51, 0.3);
        position: absolute;
        left: -15px;
        bottom: 150px;
    }
`;

const Trace = styled.div`
    width: 100%;
    height: 10px;
    background-color: ${({theme}) => theme.colors.corSegundaria};
    padding: 0 1rem;
    border-radius: 8px;
    position: relative;
    
    &::after {
        content: "";
        position: absolute;
        inset: 2px 3px;
        height: 6px;
        width: calc((${({ $value = 0 }) => `${$value}%`}) - 6px);
        background-color: ${({theme}) => theme.colors.corTextoSegundaria};
        border-radius: 4px;
        box-shadow: 0px 0px 15px #008cff53;
}`;

const ListarHabilidades = ({HabilidadeData}) => {

    return (
        <>
            {HabilidadeData.map((habilidade) => (
                <BoxHabilidade key={habilidade.name}>
                    <img src={habilidade.src} alt="" />
                    <Paragrafo paragrafoText={habilidade.name}/>

                    <span>{habilidade.conhecimento}%</span>
                    <Trace $value={habilidade.conhecimento}/>
                </BoxHabilidade>
            ))}
        </>
    )
}

export default ListarHabilidades;