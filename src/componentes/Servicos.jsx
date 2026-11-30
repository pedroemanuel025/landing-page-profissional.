import { servicos } from "../dados";

function Servicos() {
    return (
        <section id="servicos">

            <h2>Meus serviços</h2>

            <div className="lista-servicos">

                {servicos.map((servico) => (
                    <div className="card-servico" key={servico.id}>

                        <h3>{servico.nome}</h3>

                        <p>{servico.descricao}</p>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Servicos;