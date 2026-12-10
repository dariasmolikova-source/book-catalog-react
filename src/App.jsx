import { useMemo, useState } from 'react';
import BookCard from './components/BookCard';
import BookFilters from './components/BookFilters';
import { BOOKS } from './data/books';
import styles from './App.module.css';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [availability, setAvailability] = useState('all');

  const years = useMemo(() => {
    return [...new Set(BOOKS.map((book) => book.year))].sort((a, b) => b - a);
  }, []);

  const filteredBooks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return BOOKS.filter((book) => {
      const matchesQuery =
        !normalizedQuery ||
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery);

      const matchesYear =
        selectedYear === 'all' || String(book.year) === selectedYear;

      const matchesAvailability =
        availability === 'all' ||
        (availability === 'available' && book.available) ||
        (availability === 'unavailable' && !book.available);

      return matchesQuery && matchesYear && matchesAvailability;
    });
  }, [searchQuery, selectedYear, availability]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedYear('all');
    setAvailability('all');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Каталог книг</h1>
        <p className={styles.subtitle}>
          Пошук книг за назвою, автором, роком видання та статусом наявності
        </p>
      </header>

      <main>
        <BookFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          years={years}
          availability={availability}
          onAvailabilityChange={setAvailability}
          onReset={handleReset}
        />

        <p className={styles.counter}>
          Знайдено книг: <strong>{filteredBooks.length}</strong> з {BOOKS.length}
        </p>

        {filteredBooks.length > 0 ? (
          <div className={styles.grid}>
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            За обраними критеріями книг не знайдено. Спробуйте змінити параметри пошуку або натисніть «Скинути».
          </div>
        )}
      </main>
    </div>
  );
}
