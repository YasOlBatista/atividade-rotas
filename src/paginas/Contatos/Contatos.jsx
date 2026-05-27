import { useState } from "react";
import styles from "./Contato.module.css"

const Contatos = () => {

    const [Nome, setNome] = useState("");
    const [Email, setEmail] = useState("");
    const mostrarDados = ()=> {
        alert(`Login enviado com sucesso:\n ${Nome}\n${Email}`);
    }

    return (
        <div className={styles.containerForm}>
            <h1 className={styles.tituloForm}>Formulário</h1>

            <p className={styles.textoForm}>Nome</p>
            <input 
            type="text" 
            onChange={(a)=> {setNome(a.target.value)}}
            className={styles.inputForm}
            placeholder="Digite seu nome..."
            />

            <p className={styles.textoForm}>E-mail</p>
            <input 
            type="email" 
            onChange={(b)=> {setEmail(b.target.value)}}
            className={styles.inputForm}
            placeholder="Digite seu e-mail..."
            />

            <button 
                className={styles.botaoForm}
                onClick={()=> mostrarDados()}
                >Mostrar dados
            </button>

        </div>
    )
}

export default Contatos;