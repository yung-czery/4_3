const categoriesBtn = document.getElementById('loadCategories');
const jokeBtn = document.getElementById('loadRandomJoke');

const API_URL = 'http://localhost:3000/jokebook';

const CATEGORY_LOCALE = {
  funnyJoke: 'Śmieszny żart',
  lameJoke: 'Słaby żart'
}

categoriesBtn.addEventListener('click', async () => {
  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) {
    alert('Nie udało się pobrać kategorii');
  }

  const categories = await response.json();

  const categoriesBox = document.getElementById('categoriesBox');
  categoriesBox.innerHTML = `
    <h3>Kategorie:</h3>
    <div class="categories-list">
      ${categories.map(cat => `<span class="category-tag">${CATEGORY_LOCALE[cat]}</span>`).join('')}
    </div>
  `;
  categoriesBox.style.display = 'block';
});

jokeBtn.addEventListener('click', async () => {
  const res = await fetch(`${API_URL}/categories`);
  if (!res.ok) {
    alert('Nie udało się pobrać kategorii');
  }

  const categories = await res.json();

  const randomCategory = categories[Math.floor(Math.random() * categories.length)];

  const response = await fetch(`${API_URL}/joke/${randomCategory}`);
  if (!response.ok) {
    alert('Nie udało się pobrać żartu');
  }

  const jokeJson = await response.json();
  const { category, joke } = jokeJson;

  const jokeBox = document.getElementById('jokeBox');
  jokeBox.innerHTML = `
    <h3>Kategoria: ${CATEGORY_LOCALE[category]}</h3>
    <p><strong>Żart:</strong> ${joke.joke}</p>
    <p><strong>Odpowiedź:</strong> ${joke.response}</p>
  `;
  jokeBox.style.display = 'block';
});