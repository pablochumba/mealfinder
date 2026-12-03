const params = new URLSearchParams(window.location.search);
const mealId = params.get('id');
const ingredient = params.get('ingredient');
const backLink = document.querySelector('#back-to-results');
const pendingMessage = document.querySelector('#recipe-pending');

if (ingredient?.trim()) {
  backLink.href = `./index.html?${new URLSearchParams({ ingredient })}`;
}

if (mealId === null) {
  document.querySelector('#recipe-title').textContent = 'Tomato shakshuka';
  pendingMessage.hidden = true;
  for (const element of document.querySelectorAll('[data-recipe-preview]')) {
    element.hidden = false;
  }
} else if (!/^\d+$/.test(mealId)) {
  pendingMessage.textContent =
    'This recipe link has an invalid meal ID. Return to Search and choose a recipe.';
}
