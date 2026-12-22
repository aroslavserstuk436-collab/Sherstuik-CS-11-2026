import "./Cast.css";
export default function Cast({ actors }) {
  if (!actors?.length) return null;
  return (
    <section>
      <h2>Top Billed Cast</h2>
      <div className="cast">
        {actors.slice(0, 8).map((actor) => (
          <div key={actor.id}>
            {actor.profile_path && (
              <img
                src={"https://image.tmdb.org/t/p/w185" + actor.profile_path}
                alt=""
              />
            )}
            <b>{actor.name}</b>
            <small>{actor.character}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
