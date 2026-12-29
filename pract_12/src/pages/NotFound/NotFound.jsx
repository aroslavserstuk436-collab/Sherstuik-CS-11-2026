import "./NotFound.css";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="missing">
      <div className="panel">
        <span className="icon error-icon" aria-hidden="true">
          ▦
        </span>
        <strong>ERROR 404 • PAGE NOT FOUND</strong>
        <h1>404</h1>
        <h2>This page doesn’t exist</h2>
        <p>
          The route or movie entry you requested could not be found or the URL
          was mistyped.
        </p>
        <Link className="button" to="/dashboard">
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}
