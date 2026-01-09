import React, { useState } from 'react';
import { FilterBar } from '@/components/FilterBar/FilterBar'
import { useInfiniteQuery } from '@tanstack/react-query';
import { movieService } from '@/services/movieService';
import { MovieCard } from '@/components/MovieCard/MovieCard';
import { MovieCardSkeleton } from '@/components/MovieCard/MovieCardSkeleton'
import styles from './HomePage.module.css';

const HomePage: React.FC = () => {
    const [selectedGenre, setSelectedGenre] = useState<number | null>(null)

    const { data, isLoading, isError, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
        queryKey: ['popularMovies', selectedGenre],
        queryFn: ({ pageParam = 1 }) => movieService.getMoviesByGenre(pageParam, selectedGenre || undefined),
        initialPageParam: 1,

        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.total_pages) return lastPage.page + 1
            return undefined
        }
    })


    if (isLoading) return <div style={{color: 'white'}}>Загрузка первых фильмов...</div>
    if (isError) return <div style={{color: 'red'}}>Ошибка при загрузке данных</div>

    return (
        <main className={styles.container}>
            <h1 className={styles.pageTitle}>Популярные фильмы</h1>
            <FilterBar 
                selectedGenre={selectedGenre}
                onGenreSelect={(id) => setSelectedGenre(id)}
            />
            
            <div className={styles.grid}>
                {isLoading ? (
                    Array.from({ length: 10 }).map((_, index) => (
                        <MovieCardSkeleton key={index} />
                    ))
                ) : (
                    data?.pages.map((page, i) => (
                        <React.Fragment key={i}>
                            {page.results.map((movie) => (
                                <MovieCard key={movie.id} movie={movie} />
                            ))}
                        </React.Fragment>
                    ))
                )}

                {isFetchingNextPage && (
                    Array.from({ length: 5 }).map((_, index) => (
                        <MovieCardSkeleton key={`next-${index}`} />
                    ))
                )}
            </div>

            <div className={styles.controls}>
                {!isLoading && hasNextPage && (
                    <button
                        onClick={() => fetchNextPage()}
                        disabled={isFetchingNextPage}
                        className={styles.loadMoreBtn}
                    >
                        {isFetchingNextPage ? 'Загрузка...' : 'Загрузить еще'}
                    </button>
                )}
            </div>
        </main>
    )
}

export default HomePage;