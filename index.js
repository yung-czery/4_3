const categoriesBtn = document.getElementById('loadCategories');
const jokeBtn = document.getElementById('loadRandomJoke');

const categoriesContainer = document.getElementById('categoriesBox');
const jokeContainer = document.getElementById('jokeBox');

const apiUrl = 'http://localhost:3000/';

categoriesBtn.addEventListener('click', async () => {
  const response = await fetch(`${apiUrl}/categories`)

  if (response.ok) {
    const data = await response.json();

    console.log(data);
  }
})