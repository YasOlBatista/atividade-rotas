import Card from "../../componentes/Card/Card";
import cardAmigurumi from "../../assets/card_amigurumi.jpg";
import cardRoupas from "../../assets/card_roupas.jpg";
import cardItensCasa from "../../assets/card_itens.jpg";

const Projetos = () => {
    return(
        <div>
            <h1>Projetos</h1>
            <div className="cards">
                <Card titulo="Amigurumis" descricao="Feitos à mão com carinho, nossos amigurumis transformam linhas em companhias cheias de personalidade e afeto." />
                <img src={cardAmigurumi} alt="Amigurumis" />
            </div>
            <div className="cards">
                <Card titulo="Roupas" descricao="Peças únicas em crochê que unem conforto, delicadeza e estilo para todas as ocasiões." />
                <img src={cardRoupas} alt="Roupas" />
            </div>
            <div className="cards">
                <Card titulo="Itens de Casa" descricao="Detalhes artesanais que deixam cada cantinho da sua casa mais aconchegante, bonito e cheio de charme." />
                <img src={cardItensCasa} alt="Itens de Casa" />
            </div>
        </div>
    )
}

export default Projetos;