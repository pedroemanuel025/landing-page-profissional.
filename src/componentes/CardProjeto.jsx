import { textos } from "../dados";

function CardProjeto({ projeto }) {
    return (
        <div className="card-projeto">

            <img
                src={projeto.imagem}
                alt={projeto.nome}
            />

            <h3>{projeto.nome}</h3>

            <p>{projeto.descricao}</p>

            <p>{projeto.tecnologias}</p>

            <div className="links-projeto">

                {projeto.github && (
                    <a
                        href={projeto.github}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {textos.github}
                    </a>
                )}

                {projeto.online && (
                    <a
                        href={projeto.online}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {textos.online}
                    </a>
                )}

            </div>

        </div>
    );
}

export default CardProjeto;