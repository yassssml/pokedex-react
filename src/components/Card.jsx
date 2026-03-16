import styles from './Card.module.css'

function Card({
    nome = 'Não encontrado',
    imagem = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVwinkU_23d5O57vg24zL24nXuJ2F25q0SLw&s',
    tipo = 'Indefinido',
}) {
    return (
        <>
            <div className={styles.card}>
                <img className={styles['card-image']} src={imagem}></img>
                <h2 className={styles['card-title']}>{nome}</h2>
                <p className={styles['card-text']}>{tipo}</p>
            </div>
        </>
    );
}

export default Card;
