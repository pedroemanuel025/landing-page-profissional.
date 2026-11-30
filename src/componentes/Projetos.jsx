import { projetos, textos } from "../dados";
import CardProjeto from "./CardProjeto";

function Projetos() {
    return (
        <section id="projetos" className="projetos">

            <h2>{textos.projetos}</h2>

            <div className="lista-projetos">

                {projetos.map((projeto) => (
                    <CardProjeto
                        key={projeto.id}
                        projeto={projeto}
                    />
                ))}

            </div>

        </section>
    );
}

export default Projetos;