const apiRoot = "https://api.themoviedb.org/3";
export const tokenKey = "tmdb.readToken";

export async function request(path, token, params = {}, signal) {
  const url = new URL(apiRoot + path);
  for (const [name, value] of Object.entries(params)) {
    if (value !== "" && value != null) url.searchParams.set(name, value);
  }
  const response = await fetch(url, {
    signal,
    headers: { Authorization: "Bearer " + token }
  });
  if (!response.ok) {
    const messages = {
      401:
        "Unauthorized (401): Invalid API Read Access Token. " +
        "Make sure you pasted the long v4 JWT Bearer token, " +
        "not the short v3 API Key.",
      403: "Access denied.",
      404: "Movie not found.",
      429: "Too many requests. Please try again later."
    };
    const error = new Error(
      messages[response.status] || "Unable to load TMDB data."
    );
    error.status = response.status;
    throw error;
  }
  return response.json();
}

let genres;

export async function getGenres(token, signal) {
  if (!genres) {
    const data = await request(
      "/genre/movie/list",
      token,
      { language: "en-US" },
      signal
    );
    genres = data.genres;
  }
  return genres;
}

export async function discover(token, filters, signal) {
  const query = {
    page: filters.get("page") || 1,
    sort_by: filters.get("sort") || "popularity.desc",
    with_genres: filters.get("genre"),
    primary_release_year: filters.get("year"),
    "vote_average.gte": filters.get("rating"),
    language: "en-US"
  };
  const keyword = filters.get("keyword")?.trim();
  if (keyword) {
    const matches = await request(
      "/search/keyword",
      token,
      { query: keyword },
      signal
    );
    const exact = matches.results.find(
      (item) => item.name.toLowerCase() === keyword.toLowerCase()
    );
    const matchingIds = exact
      ? [exact.id]
      : matches.results.map((item) => item.id);
    if (!matchingIds.length)
      return { results: [], total_pages: 0, total_results: 0 };
    query.with_keywords = matchingIds.join("|");
  }
  return request("/discover/movie", token, query, signal);
}

export async function getMovie(id, token, signal) {
  const movie = await request(
    "/movie/" + id,
    token,
    { language: "en-US", append_to_response: "videos,credits,similar" },
    signal
  );

  const trailer = movie.videos?.results?.find(
    (video) =>
      video.type === "Trailer" &&
      (video.site === "YouTube" || video.site === "Vimeo")
  );

  return { ...movie, trailer };
}
