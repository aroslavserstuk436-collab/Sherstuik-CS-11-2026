import "./Poster.css";
export default function Poster({ movie }) {
  return movie.poster_path ? (
    <img
      className="poster"
      src={"https://image.tmdb.org/t/p/w342" + movie.poster_path}
      alt={movie.title}
    />
  ) : (
    <div className="poster placeholder">No poster available</div>
  );
}
