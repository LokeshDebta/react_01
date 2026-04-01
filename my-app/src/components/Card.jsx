import styles from "./Card.module.css";

function Card() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>React Card
        <p>{styles.container}</p>
           <p> {styles.title}</p>
      </h2>
      <p>This is a card using CSS Modules.</p>
    </div>
  );
}

export default Card;