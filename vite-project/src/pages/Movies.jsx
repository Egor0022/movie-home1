import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { searchMovies } from '../services/api';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('query') ?? '';

  const handleSubmit = async e => {
    e.preventDefault();
    const value = e.target.elements.query.value.trim();
    if (!value) return;
    setSearchParams({ query: value });
    const data = await searchMovies(value);
    setMovies(data.results);
  };

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <input type="text" name="query" defaultValue={query} placeholder="Search movie..." />
        <button type="submit">Search</button>
      </form>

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
