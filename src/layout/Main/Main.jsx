import styled, { keyframes } from "styled-components"
import { Container } from "../../GlobalStyle";
import { Paragrafo, ParagrafoSobre } from "../../components/Paragrafo/Paragrafo";
import { TituloPrincipalInicio, TituloSegundarioInicio, TituloPrincipalGeral } from "../../components/Titulo/Titulo";
import { Botao } from "../../components/Botao/Botao";
import ListarHabilidades from "../../utils/ListarHabilidades";
import { Habilidades } from "../../data/Habilidades";

// Main - Início

const MainWrapper = styled.main`
    width: 100%;
    height: auto;
`;

const MainInicio = styled.div`
    width: 100%;
    height: 685px;
    background: linear-gradient(${({theme}) => theme.colors.corPrincipal}, ${({theme}) => theme.colors.corTerciaria});
    padding: 0 1rem;
`;

const MainInicioFlex = styled.div`
    height: 610px;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

const MainInicioInf = styled.div`
    flex: 50%;
`;

const MainInicioImage = styled.div`
    flex: 50%;
    text-align: end;
`;

const ImageStyle = styled.img`
    border-radius: 50%;
    height: 400px;
    position: relative;
    z-index: 3;
`;

// Main Sobre

const MainSobre = styled.div`
    width: 100%;
    height: 700px;
    background-color: ${({theme}) => theme.colors.corMainSobrePrincipal};
    padding: 6rem 0;
`;

const MainSobreWrapper = styled.div`
    display: flex;
    gap: 2.5rem;

    p {
        font-size: 18px;
        line-height: 28px;
    }
`;

const MainSobreImage = styled.div`
    img {
        width: 450px;
        height: 525px;
        border-radius: 4px;
        object-fit: cover;
        padding: 0.6rem;
        box-shadow: 0px 0px 15px rgba(0, 0, 0, 0.15);
    }
`;

const MainSobreContent = styled.div`

`;

const MainSobreTitle = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 2.5rem;
`;

const Trace = styled.div`
    width: 60px;
    height: 3px;
    background-color: ${({theme}) => theme.colors.corTextoSegundaria};
`;

const PessoalInfo = styled.div`
    width: 100%;
    border: 1px solid ${({theme}) => theme.colors.corTextoSegundaria};
    border-radius: 4px;
    padding: 1.5rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-top: 3rem;
    margin-bottom: 2rem;

    p {
        font-size: 16px;
    }
`;

const BotaoGrupo = styled.div`
    display: flex;
    gap: 20px;
    margin-top: 2.5rem;
`;

// Habilidades

const SectionHabilidades = styled.section`
    background-color: ${({theme}) => theme.colors.corPrincipal};
    padding: 6rem 0;

    h1 {
        margin-bottom: 2rem;
    }
`;

const SectionHabilidadesWrapperUl = styled.ul`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 25px;
`;

export const Main = () => {
    return (
        <>
            <MainWrapper>

                <MainInicio>

                        <Container>

                            <MainInicioFlex>

                                <MainInicioInf>

                                    <TituloSegundarioInicio fontSize={30} tituloText={"Olá, meu nome é "}/>
                                    <TituloPrincipalInicio fontSize={58} tituloName={"Guilherme Souza"}/>
                                    <Paragrafo paragrafoText={"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nulla repudiandae praesentium dolores consequuntur vitae nihil non, molestiae, quas deleniti "}/>

                                    <BotaoGrupo>
                                        <Botao name={"Entrar em contato"}/>
                                        {/* <Botao name={"Download CV"}/> */}
                                    </BotaoGrupo>

                                </MainInicioInf>

                                <MainInicioImage>

                                    <ImageStyle src="src/img/logo/perfil.jpg" alt="./" />

                                </MainInicioImage>

                            </MainInicioFlex>

                        </Container>
                </MainInicio>

                <MainSobre>

                    <Container>

                        <MainSobreWrapper>

                            <MainSobreImage>

                                <img src="src/img/logo/perfil.jpg" alt="" />

                            </MainSobreImage>

                            <MainSobreContent>

                                <MainSobreTitle>

                                    <TituloPrincipalGeral tituloName={"Sobre mim"} fontSize={35}/>

                                    <Trace/>

                                </MainSobreTitle>

                                <Paragrafo paragrafoText={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio dolor porro, labore dignissimos ducimus doloremque necessitatibus corporis beatae velit dicta accusamus sint voluptatum eum officiis natus ex iste maiores rerum."}/>

                                <PessoalInfo>

                                    <ParagrafoSobre text={"Nome: Guilherme Souza"}/>
                                    <ParagrafoSobre text={"Idade: 19"}/>
                                    <ParagrafoSobre text={"Telefone: (11) 98460-3173"}/>
                                    <ParagrafoSobre text={"Endereço: Itapecerica da Serra, SP"}/>
                                    <ParagrafoSobre text={"GitHub: Guilherme Souza"}/>
                                    <ParagrafoSobre text={"Experiência: Iniciante"}/>
                                    <ParagrafoSobre text={"Disponibilidade: Aberto a oportunidades na área de tecnologia"}/>

                                </PessoalInfo>

                                <Botao name={"Download CV"}/>

                            </MainSobreContent>

                        </MainSobreWrapper>


                    </Container>

                </MainSobre>

                <SectionHabilidades>

                    <Container>

                        <TituloPrincipalGeral tituloName={"Habilidades"} fontSize={40}/>

                        <SectionHabilidadesWrapperUl>


                            <ListarHabilidades HabilidadeData={Habilidades}/>
                            
                        </SectionHabilidadesWrapperUl>

                    </Container>

                </SectionHabilidades>
                
            </MainWrapper>
        </>
    )
}