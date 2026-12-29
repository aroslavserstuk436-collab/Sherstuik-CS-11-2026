import "./Filters.css";
const ratingOptions = [
  ["", "All Ratings"],
  ["6", "6.0+ Good"],
  ["7", "7.0+ Great"],
  ["7.5", "7.5+ Acclaimed"],
  ["8", "8.0+ Masterpiece"]
];
const sortOptions = [
  ["popularity.desc", "Most Popular"],
  ["vote_average.desc", "Highest Rated"],
  ["primary_release_date.desc", "Newest Releases"]
];
const years = [];
for (let year = new Date().getFullYear() + 1; year >= 1875; year--) {
  years.push([year, year]);
}

const labels = {
  keyword: "Query",
  genre: "Genre",
  year: "Year",
  rating: "Rating",
  sort: "Sort By"
};

function Select({ label, name, value, options }) {
  return (
    <label>
      {label}
      <select
        name={name}
        defaultValue={value}
        onChange={(event) => event.currentTarget.form.requestSubmit()}
      >
        {options.map(([id, title]) => (
          <option key={id} value={id}>
            {title}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Filters({ params, genres, onChange }) {
  const active = [...params].filter(([name]) => name !== "page");
  function apply(event) {
    event.preventDefault();
    const next = new URLSearchParams();
    for (const [name, raw] of new FormData(event.currentTarget)) {
      const value = raw.trim();
      if (value && !(name === "sort" && value === "popularity.desc"))
        next.set(name, value);
    }
    onChange(next);
  }
  return (
    <form className="filters panel" onSubmit={apply}>
      <div className="keyword">
        <label htmlFor="keyword">Keyword Search</label>
        <button aria-label="Apply Filters">⚲</button>
        <input
          id="keyword"
          name="keyword"
          type="search"
          placeholder="Search title (e.g., Dune, Inception)..."
          defaultValue={params.get("keyword") || ""}
        />
      </div>
      <Select
        name="genre"
        label="Genre"
        value={params.get("genre") || ""}
        options={[["", "All Genres"], ...genres.map((g) => [g.id, g.name])]}
      />
      <Select
        name="year"
        label="Release Year"
        value={params.get("year") || ""}
        options={[["", "Any Year"], ...years]}
      />
      <Select
        name="rating"
        label="Min Rating"
        value={params.get("rating") || ""}
        options={ratingOptions}
      />
      <Select
        name="sort"
        label="Sort By"
        value={params.get("sort") || "popularity.desc"}
        options={sortOptions}
      />
      {active.length > 0 && (
        <div className="actions">
          <span>Active Filters:</span>
          {active.map(([name, value]) => (
            <span className="chip" key={name}>
              {labels[name]}:{" "}
              {name === "genre"
                ? genres.find((g) => String(g.id) === value)?.name || value
                : value}
            </span>
          ))}
          <button
            type="button"
            className="secondary"
            onClick={() => onChange({})}
          >
            Reset Filters
          </button>
        </div>
      )}
    </form>
  );
}
