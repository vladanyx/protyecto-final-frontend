import { Link } from "react-router-dom"

const Header = () => {
  return (
    <header className="site-header">
      <nav className="site-nav">
        <ul className="nav-list">
          <li>
            <Link to="/">Elixirs</Link>
          </li>
          <li>
            <Link to="/about-us">About us</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export { Header };