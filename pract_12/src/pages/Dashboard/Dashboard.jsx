import "./Dashboard.css";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { discover, getGenres } from "../../api";
import Filters from "../../components/Filters/Filters";
import MovieCard from "../../components/MovieCard/MovieCard";
import Pagination from "../../components/Pagination/Pagination";

export default function Dashboard({ token, onExpired }) {
  const [params, setParams] = useSearchParams();
  const key = params.toString();
  const [genres, setGenres] = useState([]);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setData(null);
    setError("");
    Promise.all([
      getGenres(token, controller.signal),
      discover(token, params, controller.signal)
    ])
      .then(([list, movies]) => {
        if (controller.signal.aborted) return;
        setGenres(list);
        setData({ ...movies, query: params });
      })
      .catch((e) => {
        if (controller.signal.aborted) return;
        if (e.status === 401) onExpired();
        else setError(e.message);
      });
    return () => controller.abort();
  }, [token, params, attempt, onExpired]);

  const page = Number(params.get("page")) || 1;
  const loaded = data?.query === params;
  const totalPages = Math.min(500, data?.total_pages || 1);

  function goPage(number) {
    const next = new URLSearchParams(params);
    if (number === 1) next.delete("page");
    else next.set("page", number);
    setParams(next);
  }

  return (
    <main className="wrap">
      <div className="dashboard-heading">
        <div>
          <h1>Movie Discovery Dashboard</h1>
          <p>
            Explore, search, and filter titles powered by real-time TMDB catalog
            attributes.
          </p>
        </div>
        {loaded && (
          <span>
            {data.total_results} titles found • Page {page} of {totalPages}
          </span>
        )}
      </div>
      <Filters
        key={key + ":" + genres.length}
        params={params}
        genres={genres}
        onChange={setParams}
      />
      {error ? (
        <div className="panel" role="alert">
          {error}{" "}
          <button onClick={() => setAttempt((n) => n + 1)}>Retry</button>
        </div>
      ) : !loaded ? (
        <p role="status">Loading movies…</p>
      ) : (
        <>
          {data.results.length ? (
            <div className="grid">
              {data.results.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  genres={genres}
                  from={"/dashboard" + (key ? "?" + key : "")}
                />
              ))}
            </div>
          ) : (
            <div className="panel empty">
              <h2>No matching movies found</h2>
              <p>
                Try adjusting your keyword search or clear your genre or minimum
                rating filters.
              </p>
              <button onClick={() => setParams({})}>Clear All Filters</button>
            </div>
          )}
          <Pagination page={page} totalPages={totalPages} onChange={goPage} />
        </>
      )}
    </main>
  );
}
