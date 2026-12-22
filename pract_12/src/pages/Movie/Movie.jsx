import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getMovie } from "../../api";
import MovieDetails from "../../components/MovieDetails/MovieDetails";
import MovieCard from "../../components/MovieCard/MovieCard";
import Cast from "../../components/Cast/Cast";
import NotFound from "../NotFound/NotFound";

export default function Movie({ token, onExpired }) {
  const { movieId } = useParams();
  const location = useLocation();
  const [missingId, setMissingId] = useState(null);
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    setMovie(null);
    setMissingId(null);
    setError("");
    if (!/^\d+$/.test(movieId)) {
      setMissingId(movieId);
      return;
    }
    getMovie(movieId, token, controller.signal)
      .then((item) => {
        if (!controller.signal.aborted) setMovie(item);
      })
      .catch((e) => {
        if (controller.signal.aborted) return;
        if (e.status === 401) onExpired();
        else if (e.status === 404) setMissingId(movieId);
        else setError(e.message);
      });
    return () => controller.abort();
  }, [movieId, token, onExpired]);
  const from = location.state?.from || "/dashboard";
  if (missingId === movieId) return <NotFound />;
  return (
    <main className="wrap">
      <Link to={from}>← Back to Dashboard</Link>
      {error ? (
        <p role="alert">{error}</p>
      ) : !movie ? (
        <p role="status">Loading movie…</p>
      ) : (
        <>
          <MovieDetails movie={movie} />
          <Cast actors={movie.credits?.cast} />
          {movie.similar?.results?.length > 0 && (
            <section>
              <h2>Similar Movies</h2>
              <div className="grid">
                {movie.similar.results.slice(0, 4).map((item) => (
                  <MovieCard key={item.id} movie={item} from={from} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
