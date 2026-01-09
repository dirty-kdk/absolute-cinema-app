import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { movieService } from '@/services/movieService';
import { CastList } from './CastList';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { MovieCard } from '@/components/MovieCard/MovieCard';
import type { MovieDetailed, MovieResponse, CreditsResponse, Movie } from '@/types/movie';
import styles from './MovieDetailsPage.module.css';

const MovieDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();

  const formatRuntime = (mins: number) => `${Math.floor(mins / 60)}ч ${mins % 60}м`;
  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  // Запросы
  const { data: movie, isLoading: isMovieLoading, error: movieError } = useQuery<MovieDetailed>({
    queryKey: ['movie', id],
    queryFn: () => movieService.getMovieDetails(id!),
    enabled: !!id
  });

  const { data: credits } = useQuery<CreditsResponse>({
    queryKey: ['credits', id],
    queryFn: () => movieService.getMovieCredits(id!),
    enabled: !!id
  });

  const { data: recs } = useQuery<MovieResponse>({
    queryKey: ['recommendations', id],
    queryFn: () => movieService.getRecommendations(id!),
    enabled: !!id
  });

  if (isMovieLoading) return <div className={styles.loader}>Загрузка...</div>;
  if (movieError || !movie) return <div className={styles.error}>Ошибка загрузки фильма</div>;

  const isFav = isFavorite(movie.id);

  return (
    <div className={styles.detailsPage}>
      <div className={styles.backdrop} style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` }} />
      
      <div className={styles.content}>
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className={styles.poster} />
        
        <div className={styles.info}>
          <h1>{movie.title}</h1>
          <p className={styles.tagline}>{movie.release_date?.split('-')[0]}</p>
          <div className={styles.rating}>Рейтинг: <strong>{movie.vote_average.toFixed(1)}</strong></div>
          <h3>Обзор</h3>
          <p className={styles.overview}>{movie.overview}</p>

          <div className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <span>Длительность:</span>
              <p>{movie.runtime ? formatRuntime(movie.runtime) : '—'}</p> 
            </div>
            <div className={styles.metaItem}>
              <span>Бюджет:</span>
              <p>{movie.budget > 0 ? formatCurrency(movie.budget) : 'Нет данных'}</p>
            </div>
          </div>

          <button onClick={() => isFav ? removeFavorite(movie.id) : addFavorite(movie)} className={isFav ? styles.favBtnActive : styles.favBtn}>
            {isFav ? '❤️ В избранном' : '🤍 Добавить в избранное'}
          </button>
        </div>
      </div>

      {credits?.cast && <CastList cast={credits.cast} />}

      {recs?.results && recs.results.length > 0 && (
        <div className={styles.recommendations}>
          <h2>Похожие фильмы</h2>
          <div className={styles.recommendationGrid}>
            {recs.results.slice(0, 16).map((m: Movie) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetailsPage;