import { useEffect, useState } from 'react';
import { useParams, Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { fetchMovieDetails } from '../services/api';

export default function MovieDetails() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const backLink = location.state?.from ?? '/';

  useEffect(() => {
    fetchMovieDetails(movieId).then(setMovie);
  }, [movieId]);

  if (!movie) return <p>Loading...</p>;

  return (
    <main>
      <button onClick={() => navigate(backLink)}>← Go back</button>

      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
              : 'https://via.placeholder.com/300x450'
          }
          alt={movie.title}
          width="300"
        />

        <div>
          <h2>{movie.title} ({new Date(movie.release_date).getFullYear()})</h2>
          <p>User Score: {Math.round(movie.vote_average * 10)}%</p>
          <p><b>Overview:</b> {movie.overview}</p>
          <p><b>Genres:</b> {movie.genres.map(g => g.name).join(', ')}</p>
        </div>
      </div>

      <hr />
      <h3>Additional information</h3>
      <ul>
        <li><Link to="cast" state={{ from: backLink }}>Cast</Link></li>
        <li><Link to="reviews" state={{ from: backLink }}>Reviews</Link></li>
      </ul>
      <hr />

      <Outlet />
    </main>
  );
}
