import { BrowserRouter, Route, Routes } from "react-router"
import "./App.css"
import Menu from "./componentes/Menu/Menu"
import Inicio from "./paginas/Inicio/Inicio"
import Projetos from "./paginas/Projetos/Projetos"
import Contatos from "./paginas/Contatos/Contatos"
import Cabecalho from "./componentes/Cabecalho/Cabecalho"
import Rodape from "./componentes/Rodape/Rodape"


const App = () => {
  return(
    <BrowserRouter>
      <Menu />
      <Cabecalho />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/contatos" element={<Contatos />} />
        <Route path="*" element={<h1>Erro 404 - Página Não Encontrada</h1>} />
      </Routes>
      <Rodape />
    </BrowserRouter>
  )
}

export default App