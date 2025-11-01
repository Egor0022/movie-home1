import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTrending } from '../services/api';

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchTrending().then(data => setMovies(data.results));
  }, []);

  return (
    <main>
      <h1>Trending today</h1>
      <ul>
        {movies.map(movie => (
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
