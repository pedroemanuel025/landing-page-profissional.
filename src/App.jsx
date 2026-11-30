import Cabecalho from "./componentes/Cabecalho.jsx";
import Inicio from "./componentes/Inicio.jsx";
import Sobre from "./componentes/Sobre.jsx";
import Servicos from "./componentes/Servicos.jsx";
import Habilidades from "./componentes/Habilidades.jsx";
import Projetos from "./componentes/Projetos.jsx";
import Trajetoria from "./componentes/Trajetoria.jsx";
import Contato from "./componentes/Contato.jsx";
import Rodape from "./componentes/Rodape.jsx";

import "./App.css";

function App() {
    return (
        <div>
            <Cabecalho />
            <Inicio />
            <Sobre />
            <Servicos />
            <Habilidades />
            <Projetos />
            <Trajetoria />
            <Contato />
            <Rodape />
        </div>
    );
}

export default App;