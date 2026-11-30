import { trajetoria, textos } from "../dados";

function Trajetoria() {
    return (
        <section id="trajetoria" className="trajetoria">

            <h2>{textos.trajetoria}</h2>

            <div className="linha-tempo">

                {trajetoria.map((etapa) => (
                    <div className="etapa" key={etapa.id}>

                        <span>{etapa.periodo}</span>

                        <h3>{etapa.titulo}</h3>

                        <p>{etapa.descricao}</p>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Trajetoria;