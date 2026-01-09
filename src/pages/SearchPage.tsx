import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useInfiniteQuery } from '@tanstack/react-query';
import { movieService } from '@/services/movieService';
import { MovieCard } from '@/components/MovieCard/MovieCard';
import styles from './HomePage.module.css';

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  
  const query = searchParams.get('q') || '';

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['searchMovies', query],

    queryFn: ({ pageParam = 1 }) => movieService.searchMovies(query, pageParam as number),
    
    initialPageParam: 1,

    enabled: !!query,

    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) return lastPage.page + 1;
      return undefined;
    },
  });

  if (isLoading) return <div style={{color: 'white', padding: '100px'}}>Поиск...</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Результаты по запросу: {query}</h1>

      <div className={styles.grid}>
        {data?.pages.map((page, i) => (
          <React.Fragment key={i}>
            {page.results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </React.Fragment>
        ))}
      </div>
      
      {!isLoading && data?.pages[0].results.length === 0 && (
        <div style={{color: 'white'}}>Ничего не найдено по вашему запросу.</div>
      )}

      {hasNextPage && (
        <div className={styles.controls}>
          <button onClick={() => fetchNextPage()} className={styles.loadMoreBtn}>
            {isFetchingNextPage ? 'Загрузка...' : 'Загрузить еще'}
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchPage;