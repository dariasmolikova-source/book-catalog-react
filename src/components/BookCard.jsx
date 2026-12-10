import styles from './BookCard.module.css';

export default function BookCard({ book }) {
  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <span className={styles.genre}>{book.genre}</span>
        <span
          className={`${styles.badge} ${
            book.available ? styles.available : styles.unavailable
          }`}
        >
          {book.available ? 'В наявності' : 'Немає в наявності'}
        </span>
      </div>

      <h2 className={styles.title}>{book.title}</h2>
      <p className={styles.author}>Автор: {book.author}</p>
      <p className={styles.year}>Рік видання: {book.year}</p>
    </article>
  );
}
