import styles from './Cabecalho.module.css';
import amigurumi from '../../assets/amigurumi.jpg';

const Cabecalho = () => {
    return (
        <div className={styles.cabecalho}>
            <div className={styles.container}>
                <h1 className={styles.titulo}>Seja bem-vindo(a) à MY Crochê!</h1>
                <p className={styles.paragrafo} >
                     Aqui, cada peça é criada à mão com carinho, dedicação e atenção aos mínimos detalhes, transformando linhas em produtos únicos e cheios de personalidade. Nosso objetivo é levar aconchego, delicadeza e beleza para o seu dia a dia através da arte do crochê artesanal. 
                </p>
                <p className={styles.paragrafo}>
                    Sinta-se em casa e aproveite para conhecer nossas criações feitas especialmente para você!
                </p>
            </div>
            <img src={amigurumi} alt="Foto de amigurumi" className={styles.imagem}/>
        </div>
    )
}

export default Cabecalho;

