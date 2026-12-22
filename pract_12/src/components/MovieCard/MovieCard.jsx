import "./MovieCard.css";
import { Link } from "react-router-dom";
import Poster from "../Poster/Poster";

export default function MovieCard({ movie, from, genres = [] }) {
  return (
    <Link className="card" to={"/movie/" + movie.id} state={{ from }}>
      <Poster movie={movie} />
      <span className="rating">⭐ {movie.vote_average?.toFixed(1)}</span>
      <div>
        <h3>{movie.title}</h3>
        <p>
          {movie.release_date?.slice(0, 4)}　•　{movie.vote_count ?? 0} votes
        </p>
        <p className="excerpt">{movie.overview}</p>
        <div className="tags">
          {genres
            .filter((g) => movie.genre_ids?.includes(g.id))
            .map((g) => (
              <span key={g.id}>{g.name}</span>
            ))}
        </div>
      </div>
    </Link>
  );
}
