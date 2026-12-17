function filterMovies(event) {
  renderMovies(event.target.value);
}

async function renderMovies(sortSelect) {
  const movies = await fetch(
    "https://www.omdbapi.com/?apikey=d6b6a7e2&s=marvel",
  );
  const moviesData = await movies.json();
  const moviesList = moviesData.Search;
  

  if (sortSelect === "a-z") {
    moviesList.sort(
      (a, b) => a.Title.localeCompare(b.Title)
    );
  } else if (sortSelect === "z-a") {
    moviesList.sort(
      (a, b) => b.Title.localeCompare(a.Title)
    );
  } else if (sortSelect === "newest") {
    moviesList.sort(
      (a, b) => parseInt(b.Year) - parseInt(a.Year)
    )
  } else if (sortSelect === "oldest") {
    moviesList.sort(
      (a, b) => parseInt(a.Year) - parseInt(b.Year)
    )
  }

  const moviesGridEl = document.querySelector(`.movies-grid`);
  moviesGridEl.innerHTML = moviesData.Search.map((movies) =>
    movieHTML(movies),
  ).join("");
}

  function movieHTML(movies) {
    return `<div class="movie-card">
    <img src="${(movies.Poster)}" class="movie-card__img">
    <h2 class="movie-card__title">${movies.Title}</h2>
    <p class="movie-card__year">${movies.Year}</p>
    </div>`;
  }

renderMovies();