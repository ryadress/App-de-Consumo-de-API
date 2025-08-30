
// Configurações da API
const API_KEY = 'YOUR_OMDB_API_KEY'; // substitua pela sua chave OMDb
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=`;

// Elementos
const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const resultsContainer = document.getElementById('results');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');

// Função para buscar filmes
async function searchMovies(query){
  loadingEl.style.display='block';
  errorEl.style.display='none';
  resultsContainer.innerHTML='';
  try{
    const res = await fetch(API_URL + encodeURIComponent(query));
    const data = await res.json();
    loadingEl.style.display='none';
    if(data.Response==='True'){
      displayResults(data.Search);
    } else {
      errorEl.textContent = 'Nenhum resultado encontrado.';
      errorEl.style.display='block';
    }
  } catch(err){
    loadingEl.style.display='none';
    errorEl.textContent = 'Erro ao buscar dados.';
    errorEl.style.display='block';
  }
}

// Função para exibir resultados
function displayResults(movies){
  resultsContainer.innerHTML='';
  movies.forEach(movie=>{
    const card = document.createElement('div');
    card.className='card';
    card.innerHTML=`
      <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200x300'}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>Ano: ${movie.Year}</p>
      <p>Tipo: ${movie.Type}</p>
    `;
    resultsContainer.appendChild(card);
  });
}

// Evento do formulário
form.addEventListener('submit', e=>{
  e.preventDefault();
  const query = input.value.trim();
  if(query) searchMovies(query);
});
