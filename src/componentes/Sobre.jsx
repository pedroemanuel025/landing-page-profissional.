import { perfil, textos } from "../dados";

function Sobre() {
    return (
        <section id="sobre" className="sobre">

            <h2>{textos.sobre}</h2>

            <p>{perfil.sobre}</p>

            <p>{perfil.cidade}</p>

        </section>
    );
}

export default Sobre;