import styles from  "./Card.module.css";

function Card({titulo, descricao, imagem}){
    return(
        <div>
            <div className={styles.card} >
                <h2 className={styles.tituloCard}>{titulo}</h2>
                <p className={styles.descricaoCard}>{descricao}</p>
                <img src={imagem} className={styles.imagemCard}/>
            </div>
        </div>
    )
}

export default Card;