import React from 'react'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import { MovieCard } from '@/components/MovieCard/MovieCard'
import styles from './HomePage.module.css'

const FavoritePage: React.FC = () => {
    const favorites = useFavoritesStore((state) => state.favorites)

    return (
        <div className={styles.container}>
            <h1 className={styles.pageTitle}>Моё избранное</h1>
            {favorites.length === 0 ? (
                <p style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>
                    Вы еще ничего не добавили в избранное.
                </p>
            ) : (
                <div className={styles.grid}>
                    {favorites.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default FavoritePage;