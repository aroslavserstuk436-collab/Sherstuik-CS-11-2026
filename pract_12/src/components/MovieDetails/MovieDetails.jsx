import "./MovieDetails.css";
import Poster from "../Poster/Poster";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export default function MovieDetails({ movie }) {
  const trailer = movie.trailer;
  return (
    <article className="detail panel">
      {movie.backdrop_path && (
        <img
          className="backdrop"
          src={"https://image.tmdb.org/t/p/w1280" + movie.backdrop_path}
          alt=""
        />
      )}
      <Poster movie={movie} />
      <div>
        <h1>
          {movie.title} <small>({movie.release_date?.slice(0, 4)})</small>
        </h1>
        <i>{movie.tagline}</i>
        <p>
          {movie.release_date} · {Math.floor(movie.runtime / 60)}h{" "}
          {movie.runtime % 60}m · ★ {movie.vote_average?.toFixed(1)}
        </p>
        <p>{movie.genres.map((g) => g.name).join(" · ")}</p>

        {trailer ? (
          <a
            className="button"
            target="_blank"
            rel="noreferrer"
            href={
              (trailer.site === "Vimeo"
                ? "https://vimeo.com/"
                : "https://www.youtube.com/watch?v=") +
              encodeURIComponent(trailer.key)
            }
          >
            Watch Official Trailer
          </a>
        ) : (
          <p>No trailer available.</p>
        )}
      </div>
      <section className="synopsis">
        <div>
          <h2>Synopsis</h2>
          <p>{movie.overview}</p>
        </div>
        <aside>
          <h3>Box Office &amp; Metrics</h3>
          <p>
            Budget　
            {currency.format(movie.budget)}
          </p>
          <p>
            Revenue　
            {currency.format(movie.revenue)}
          </p>
          <p>TMDB ID　#{movie.id}</p>
        </aside>
      </section>
    </article>
  );
}
