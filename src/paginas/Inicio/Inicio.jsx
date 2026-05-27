import fotoCroche from '../../assets/foto_croche.jpg';
import styles from './Inicio.module.css';

const Inicio = () => {
  return(
    <div className={styles.container}>
        <div className={styles.flex}>
          <img src={fotoCroche} alt="Foto de crochê" className={styles.imagemInicio}/>
          <div className={styles.textoInicio}>
            <h1>Conheça a nossa loja de crochê artesanal!</h1>
            <p>
              Na MY Crochê, cada peça é feita à mão com amor e dedicação, trazendo a beleza e a delicadeza do crochê para o seu dia a dia. Explore nossa coleção de produtos exclusivos e descubra o encanto do artesanato em cada ponto. Seja para presentear alguém especial ou para adicionar um toque único à sua decoração, nossos produtos de crochê artesanal são a escolha perfeita.🧶♥️
            </p>
          </div>
        </div>
    </div>
  )
}

export default Inicio;
