import { habilidades, textos } from "../dados";

function Habilidades() {
    return (
        <section id="habilidades" className="habilidades">

            <h2>{textos.habilidades}</h2>

            <div className="lista-habilidades">

                {habilidades.map((habilidade) => (
                    <div className="card-habilidade" key={habilidade.id}>

                        <h3>{habilidade.grupo}</h3>

                        <p>{habilidade.itens}</p>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Habilidades;