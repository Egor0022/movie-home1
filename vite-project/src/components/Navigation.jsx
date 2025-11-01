import { NavLink } from 'react-router-dom';
import './Navigation.css';

export default function Navigation() {
  return (
    <nav>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/movies">Movies</NavLink>
    </nav>
  );
}
