import { useState } from "react";

const Contatos = () => {

    const [Nome, setNome] = useState("");
    const [Email, setEmail] = useState("");
    const mostrarDados = ()=> {
        alert(`Login enviado com sucesso:\n ${Nome}\n${Email}`);
    }

    return (
        <div>
            <h1 className="tituloFormulario">Formulário</h1>

            <p>Nome</p>
            <input 
            type="text" 
            onChange={(a)=> {setNome(a.target.value)}}/>

            <p>E-mail</p>
            <input 
            type="email" 
            onChange={(b)=> {setEmail(b.target.value)}}/>

            <button 
                className="btn-mudar"
                onClick={()=> mostrarDados()}
                >Mostrar dados
            </button>

        </div>
    )
}

export default Contatos;