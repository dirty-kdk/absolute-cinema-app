import React from 'react' 
import cardStyles from './MovieCard.module.css'
import '@/assets/skeletons.css'

export const MovieCardSkeleton: React.FC = () => {
    return (
        <div className={cardStyles.card}>
            <div
                className="skeleton"
                style={{ width: '100%', aspectRatio: '2/3' }}
            />

            <div className={cardStyles.info}>
                <div
                    className="skeleton"
                    style={{ height: '1rem', width: '80%', marginBottom: '10px' }}
                />
                <div
                    className="skeleton"
                    style={{ height: '1.2rem', width: '30px'}} 
                />
            </div>
        </div>
    )
}