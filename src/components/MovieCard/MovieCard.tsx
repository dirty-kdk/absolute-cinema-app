import React from 'react';
import type { Movie } from '@/types/movie'
import styles from './MovieCard.module.css'
import { Link } from 'react-router-dom'

interface MovieCardProps {
    movie: Movie;
}

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL + 'w500';

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.id}`} className={styles.card}>
            <img src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'} 
            alt={movie.title}
            className={styles.poster} 
            />
            <div className={styles.info}>
                <h3 className={styles.title}>{movie.title}</h3>
                <span className={styles.rating}>{movie.vote_average.toFixed(1)}</span>
            </div>
        </Link>
    )
}