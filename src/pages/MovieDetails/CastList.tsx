import React from 'react'
import styles from './CastList.module.css'
import type { Cast } from '@/types/movie'

interface CastListProps {
    cast: Cast[];
}

export const CastList: React.FC<CastListProps> = ({ cast }) => {
    const IMAGE_BASE = "https://image.tmdb.org/t/p/w200";

    return (
        <div>
            <h2>Актерский состав</h2>
            <div className={styles.castList}>
                {cast.slice(0, 10).map((actor) =>(
                    <div key={actor.id} className={styles.actorCard}>
                        <img 
                            src={actor.profile_path ? `${IMAGE_BASE}${actor.profile_path}` : 'https://via.placeholder.com/200x300?text=No+Photo'} 
                            alt={actor.name} 
                            className={styles.photo}
                        />
                        <span className={styles.name}>{actor.name}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}