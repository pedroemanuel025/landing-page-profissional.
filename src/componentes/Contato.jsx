import { contatos, textos } from "../dados";

function Contato() {
    return (
        <section id="contato" className="contato">

            <h2>{textos.contato}</h2>

            <div className="lista-contatos">

                {contatos.map((contato) => (
                    <div key={contato.id}>

                        {contato.link ? (
                            <a
                                href={contato.link}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {contato.nome}
                            </a>
                        ) : (
                            <span>{contato.nome}</span>
                        )}

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Contato;