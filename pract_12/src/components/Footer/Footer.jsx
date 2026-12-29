import "./Footer.css";
export default function Footer({ loggedIn }) {
  if (!loggedIn)
    return (
      <footer>
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    );
  return (
    <footer className="catalog-footer">
      <span>TMDB Overview • Movie Discovery Dashboard</span>
      <span>
        Data &amp; imagery provided by The Movie Database (TMDB) API v3.
      </span>
    </footer>
  );
}
