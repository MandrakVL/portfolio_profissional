import styled from "styled-components";
import { TituloPrincipalInicio } from "../../components/Titulo/Titulo";
import { Container } from "../../GlobalStyle";

const HeaderStyled = styled.header`
    width: 100%;
    height: 90px;
    padding: 1rem;
    box-shadow: 4px 0px 10px #000000b6;
    background-color: ${({ theme }) => theme.colors.corPrincipal};
    display: flex;
    justify-content: space-between;
    align-items: center;
    

    ${Container} {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
`;

const NavUl = styled.ul`
    display: flex;
    list-style: none;
    display: flex;
    gap: 25px;
`;

const NavA = styled.a`
    color: #fff;
    padding: 0.6rem;
    text-decoration: none;
    cursor: pointer;
`;

const LogoPortifolio = styled.img`
    height: 50px;
`;

export const Header = () => {
    return (
        <>
            <HeaderStyled>
                <Container>
                <div className="header-portifolio-title">
                    {/* <TituloPrincipal fontSize={40} marginB={0} tituloName={"G"}/> */}
                    <LogoPortifolio src="src/img/logo/logo_portifolio.png" alt="" />
                </div>
                <nav>
                    <NavUl>
                        <li>
                            <NavA href="#">Início</NavA>
                        </li>
                        <li>
                            <NavA href="#">Sobre</NavA>
                        </li>
                        <li>
                            <NavA href="#">Habilidades</NavA>
                        </li>
                        <li>
                            <NavA href="#">Serviços</NavA>
                        </li>
                        <li>
                            <NavA href="#">Contato</NavA>
                        </li>
                    </NavUl>
                </nav>
                </Container>
            </HeaderStyled>
        </>
    )
}