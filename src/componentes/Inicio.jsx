import { perfil, textos } from "../dados";

function Inicio() {
    return (
        <section id="inicio" className="inicio">

            <p>{textos.saudacao}</p>

            <h1>{perfil.nome}</h1>

            <h2>{perfil.titulo}</h2>

            <p>{perfil.descricao}</p>

            <div className="botoes">

                <a href="#projetos">
                    {textos.botaoProjetos}
                </a>

                <a href="#contato">
                    {textos.botaoContato}
                </a>

            </div>

        </section>
    );
}

export default Inicio;