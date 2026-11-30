import { perfil, textos } from "../dados";

function Rodape() {
    return (
        <footer className="rodape">

            <p>
                © {perfil.ano} - {perfil.nome}
            </p>

            <p>{perfil.cidade}</p>

            <p>{textos.direitos}</p>

        </footer>
    );
}

export default Rodape;