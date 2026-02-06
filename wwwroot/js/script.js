const movieInput = document.getElementById('movieInput');
const searchBtn = document.getElementById('searchBtn');
const movieResult = document.getElementById('movieResult');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const api_key = "473f2043";

async function loadMovie(movie) {
    loading.style.display = 'block';
    movieResult.style.display = 'none';
    errorMessage.style.display = 'none';

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${api_key}&t=${movie}`);
        const data = await response.json();

        loading.style.display = 'none';

        if (data.Response === "True") {
            displayMovie(data);
        } else {
            showError();
        }
    } catch (err) {
        loading.style.display = 'none';
        showError();
        console.log(err);
    }
}

function displayMovie(data) {
    const actors = data.Actors ? data.Actors.split(', ') : [];

    const imdbRating = data.imdbRating || 'N/A';
    const metascore = data.Metascore || 'N/A';

    movieResult.innerHTML = `
        <div class="movie-header">
            ${data.Poster !== 'N/A' ? `
                <div class="poster-container">
                    <img src="${data.Poster}" 
                         alt="${data.Title}" 
                         class="movie-poster">
                </div>
            ` : ''}
            <div class="movie-header-info">
                <h1 class="movie-title">${data.Title}</h1>
                <div class="movie-year">
                    <i class="fas fa-calendar-alt"></i> ${data.Released}
                </div>
                ${imdbRating !== 'N/A' || metascore !== 'N/A' ? `
                    <div class="movie-rating">
                        ${imdbRating !== 'N/A' ? `
                        <div class="rating-badge">
                            <i class="fas fa-star"></i> IMDb: ${imdbRating}/10
                        </div>
                        ` : ''}
                        ${metascore !== 'N/A' ? `
                        <div class="rating-badge">
                            <i class="fas fa-chart-line"></i> Metascore: ${metascore}/100
                        </div>
                        ` : ''}
                    </div>
                ` : ''}
                <div class="movie-genre">
                    <i class="fas fa-tags"></i> ${data.Genre}
                </div>
                <div class="movie-country">
                    <i class="fas fa-globe"></i> ${data.Country}
                </div>
                ${data.Awards !== 'N/A' ? `
                <div class="movie-awards">
                    <i class="fas fa-award"></i> ${data.Awards}
                </div>
                ` : ''}
            </div>
        </div>
        
        <div class="movie-info-grid">
            <div class="info-card">
                <h3><i class="fas fa-user-tie"></i> Режисер</h3>
                <p>${data.Director}</p>
            </div>
            
            <div class="info-card">
                <h3><i class="fas fa-users"></i> Акторський склад</h3>
                <div class="actors-list">
                    ${actors.map(actor => `
                        <span class="actor-tag">${actor}</span>
                    `).join('')}
                </div>
            </div>
            
            <div class="info-card">
                <h3><i class="fas fa-film"></i> Жанр</h3>
                <p>${data.Genre}</p>
            </div>
            
            <div class="info-card">
                <h3><i class="fas fa-calendar"></i> Реліз</h3>
                <p>${data.Released}</p>
            </div>
            
            <div class="info-card">
                <h3><i class="fas fa-language"></i> Мова</h3>
                <p>${data.Language}</p>
            </div>
            
            <div class="info-card">
                <h3><i class="fas fa-file-alt"></i> Сценаристи</h3>
                <p>${data.Writer}</p>
            </div>
        </div>
        
        <div class="movie-plot">
            <h3><i class="fas fa-book-open"></i> Короткий опис</h3>
            <p>${data.Plot}</p>
        </div>
    `;

    movieResult.style.display = 'block';
}

function showError() {
    errorMessage.style.display = 'block';
}

searchBtn.addEventListener('click', () => {
    const movie = movieInput.value.trim();
    if (movie) {
        loadMovie(encodeURIComponent(movie));
    } else {
        movieInput.focus();
    }
});

movieInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

window.addEventListener('DOMContentLoaded', () => {
    movieInput.focus();
});