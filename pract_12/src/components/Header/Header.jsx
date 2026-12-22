import "./Header.css";
import { Link } from "react-router-dom";

export default function Header({ onLogout }) {
  return (
    <header>
      <div className="wrap bar">
        <Link className="brand" to="/dashboard">
          <span aria-hidden="true">▦</span> TMDB Overview
        </Link>
        {onLogout && (
          <button className="secondary" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
