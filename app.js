async function renderMovies() {
  const movies = await fetch("https://www.omdbapi.com/?apikey=d6b6a7e2&s=marvel");
  const moviesData = await movies.json();
  const moviesGridEl = document.querySelector(`.movies-grid`)
  moviesGridEl.innerHTML = moviesData.Search.map((movies) => movieHTML(movies)).join("")
}
  function movieHTML(movies) {
    return `<div class="movie-card">
        <img src="${movies.Poster}" class="movie-card__img">
        <h2 class="movie-card__title">${movies.Title}</h2>
        <p class="movie-card__year">${movies.Year}</p>
      </div>`
  }

renderMovies()
