import { useState, useRef, useEffect} from 'react';
import { useSearchParams } from 'react-router-dom';
import useDebounce from '../hooks/useDebounce';
import styles from './SearchBar.module.scss';


export default function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const qParam = searchParams.get('q') ?? '';
  const [value, setValue] = useState<string>(qParam);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const debounced = useDebounce(value, 300);

  useEffect(() => {
    setValue(qParam);
  }, [qParam]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);

    if (debounced && debounced.trim().length > 0) {
      params.set('q', debounced.trim());
    } else {
      params.delete('q');
    }

    // Reset pagination when search changes
    params.delete('page');
    setSearchParams(params, { replace: true });
  }, [debounced, searchParams, setSearchParams]);

  function clear() {
    setValue('');
    const params = new URLSearchParams(searchParams);
    params.delete('q');
    params.delete('page');
    setSearchParams(params, { replace: true });
    // focus input after clearing
    inputRef.current?.focus();
  }

  // Escape key clears input
  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      e.preventDefault();
      clear();
    }
  }

  return (
    <div className={styles.searchbar_wrapper}>
      <div className={styles.searchbar_inner}>
        <input
          ref={inputRef}
          className={styles.search_input}
          placeholder="Find the items you're looking for"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Search content"
        />
        {value.length > 0 && (
          <button
            type="button"
            className={styles.search_clear}
            onClick={clear}
            aria-label="Clear search"
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
