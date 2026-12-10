import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Каталог книг</h1>
        <p className={styles.subtitle}>
          Пошук книг за назвою, автором, роком видання та наявністю
        </p>
      </header>
      <main className={styles.placeholder}>
        Проєкт ініціалізовано. Наступний етап — реалізація списку книг та фільтрації.
      </main>
    </div>
  );
}
