import "./Card.module.css";

function Card({titulo, descricao}){
    return(
        <div className="card">
            <h2 className="titulo">{titulo}</h2>
            <p>{descricao}</p>
        </div>
    )
}

export default Card;