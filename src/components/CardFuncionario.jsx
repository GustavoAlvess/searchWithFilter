import styles from "./CardFuncionario.module.css";

// Recebemos a prop "dados" que enviamos lá no .map() do App.jsx
const CardFuncionario = ({ dados }) => {
return (
    <div className={styles.card}>
<img
        src={dados.foto} // usando props
        alt={dados.nome}
        className={styles.foto}
/>
<div className={styles.info}>
        <h3>{dados.nome}</h3>
        <p>{dados.cargo}</p>
</div>
    </div>
);
};

export default CardFuncionario;