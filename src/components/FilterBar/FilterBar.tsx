import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { movieService } from '@/services/movieService';
import styles from './FilterBar.module.css';

 interface FilterBarProps {
    selectedGenre: number | null
    onGenreSelect: (genreId: number | null) => void
}

export const FilterBar: React.FC<FilterBarProps> = ({ selectedGenre, onGenreSelect }) => {
    const { data } = useQuery({
        queryKey: ['genres'],
        queryFn: movieService.getGenres,
    })

    return (
        <div>
            <button 
            className={`${styles.genreBtn} ${selectedGenre ? styles.active : ''}`}
            onClick={() => onGenreSelect(null)}
            >
                Все
            </button>

            {data?.genres.map((genre) => (
                <button
                    key={genre.id}
                    className={`${styles.genreBtn} ${selectedGenre === genre.id ? styles.active : ''}`}
                    onClick={() => onGenreSelect(genre.id)}
                >
                    {genre.name}
                </button>
            ))}
        </div>
    )
}