import { perfil } from "../dados";

function Cabecalho() {
    return (
        <header>
            <h2>{perfil.nome}</h2>

            <nav>
                <a href="#inicio">Início</a>
                <a href="#sobre">Sobre</a>
                <a href="#servicos">Serviços</a>
                <a href="#habilidades">Habilidades</a>
                <a href="#projetos">Projetos</a>
                <a href="#trajetoria">Trajetória</a>
                <a href="#contato">Contato</a>
            </nav>
        </header>
    );
}

export default Cabecalho;