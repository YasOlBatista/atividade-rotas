import Card from "../../componentes/Card/Card";
import cardAmigurumi from "../../assets/card_amigurumi.jpg";
import cardRoupas from "../../assets/card_roupas.jpg";
import cardItensCasa from "../../assets/card_itens.jpg";
import styles from "./Projetos.module.css";

const Projetos = () => {
    return(
        <div>
            <h1 className={styles.textoProjetos} >Projetos</h1>
            <div className={styles.containerCards} >
                <Card 
                titulo="Amigurumis" 
                descricao="Feitos à mão com carinho, nossos amigurumis transformam linhas em companhias cheias de personalidade e afeto."
                imagem={cardAmigurumi}
                />
                
                <Card 
                titulo="Roupas" 
                descricao="Peças únicas em crochê que unem conforto, delicadeza e estilo para todas as ocasiões." 
                imagem={cardRoupas}
                />

                <Card 
                titulo="Itens de Casa" 
                descricao="Detalhes artesanais que deixam cada cantinho da sua casa mais aconchegante, bonito e cheio de charme." 
                imagem={cardItensCasa}
                />
            </div>
        </div>
    )
}

export default Projetos;