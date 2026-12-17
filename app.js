let currentSearch = "";
let currentSort = "default";

function searchMovies(event) {
  event.preventDefault();
  const inputVal = document.getElementById("searchInput").value.trim();
  if (inputVal) {
    currentSearch = inputVal;
    renderMovies();
  }
}

function filterMovies(event) {
  currentSort = event.target.value;

  if (currentSearch) {
    renderMovies();
  }
}

async function renderMovies(currentSort) {
  if(!currentSearch) return;

  const moviesGridEl = document.querySelector(`.movies-grid`);
  const resultsInfoEl = document.getElementById("resultsInfo");

  resultsInfoEl.innerHTML = `<span>Showing:</span> ${currentSearch}`

  const movies = await fetch(
    `https://www.omdbapi.com/?apikey=d6b6a7e2&s=${currentSearch}`
  );
  const moviesData = await movies.json();
  if (moviesData.movies === "False" || !moviesData.Search) {
    moviesGridEl.innerHTML = `<p>${moviesData.Error || `No movies found for "${currentSearch}".`}</p>`
    return;
  }


  const moviesList = moviesData.Search;
  

  if (currentSort === "a-z") {
    moviesList.sort(
      (a, b) => a.Title.localeCompare(b.Title)
    );
  } else if (currentSort === "z-a") {
    moviesList.sort(
      (a, b) => b.Title.localeCompare(a.Title)
    );
  } else if (currentSort === "newest") {
    moviesList.sort(
      (a, b) => parseInt(b.Year) - parseInt(a.Year)
    )
  } else if (currentSort === "oldest") {
    moviesList.sort(
      (a, b) => parseInt(a.Year) - parseInt(b.Year)
    )
  }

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