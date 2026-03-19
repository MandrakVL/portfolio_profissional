import { GlobalStyle } from "./GlobalStyle.jsx";
import { Header } from "./layout/Header/Header.jsx";
import { Main } from "./layout/Main/Main.jsx";

function App() {
  return (
    <>
      <GlobalStyle/>
      <Header/>
      <Main></Main>
    </>
  )
}

export default App
