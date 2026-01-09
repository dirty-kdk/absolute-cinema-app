import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import styles from './Header.module.css'
import { useDebounce } from '@/hooks/useDebounce'
import { useLocalStorage } from '@/hooks/useLocalStorage'

export const Header: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    
    const debouncedQuery = useDebounce(searchQuery, 500);
    const [history, setHistory] = useLocalStorage<string[]>('recentSearches', []);

    useEffect(() => {
        const query = debouncedQuery.trim();
        if (query.length < 3) return;

        const currentParams = new URLSearchParams(location.search);
        if (location.pathname === '/search' && currentParams.get('q') === query) return;

        setHistory((prev) => {
            const filtered = prev.filter(item => item !== query);
            return [query, ...filtered].slice(0, 5);
        });

        navigate(`/search?q=${encodeURIComponent(query)}`);
    }, [debouncedQuery, navigate, location.pathname, location.search, setHistory]);

    useEffect(() => {
        if (!location.pathname.includes('search')) {
            setSearchQuery('');
        }
    }, [location.pathname]);

    return (
         <header className={styles.header}>
      <Link to="/" className={styles.logo}>ABSOLUTE</Link>
      
      <div className={styles.searchContainer}>
        <form className={styles.searchForm} onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Поиск фильмов..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          />
        </form>

        {isFocused && searchQuery.length === 0 && history.length > 0 && (
          <div className={styles.historyDropdown}>
            <div className={styles.historyHeader}>
              <span>Недавние</span>
              <button onClick={() => setHistory([])}>Очистить</button>
            </div>
            {history.map((item, index) => (
              <button 
                key={index} 
                className={styles.historyItem}
                onClick={() => setSearchQuery(item)}
              >
                <span className={styles.clockIcon}>🕒</span>
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      <nav className={styles.nav}>
        <Link to="/favorites" className={styles.navLink}>Избранное</Link>
      </nav>
    </header>
    )
}