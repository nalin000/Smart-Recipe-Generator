/*
 * Smart Recipe Generator JavaScript
 *
 * This script powers the interactive behaviour of the Smart Recipe Generator
 * web application. It includes a small recipe database, logic for matching
 * recipes to user‑supplied ingredients and dietary preferences, filter
 * controls, modal detail views, ratings, favourites and local storage.
 */

// Recipe database: 20 diverse recipes with ingredients, instructions,
// nutrition, difficulty, cooking time and diet tags.
const recipes = [
  {
    id: 1,
    name: 'Grilled Cheese Sandwich',
    // Illustration for grilled cheese sandwich
    image: 'assets/grilled_cheese.png',
    ingredients: [
      { name: 'bread', quantity: 2, unit: 'slices' },
      { name: 'cheese', quantity: 2, unit: 'slices' },
      { name: 'butter', quantity: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Butter one side of each bread slice.',
      'Place cheese between unbuttered sides of bread.',
      'Cook in a skillet over medium heat until golden brown on both sides.'
    ],
    nutrition: { calories: 300, protein: 12 },
    difficulty: 'Easy',
    time: 10,
    diet: ['Vegetarian']
  },
  {
    id: 2,
    name: 'Veggie Stir Fry',
    // Colourful stir‑fry illustration
    image: 'assets/veggie_stir_fry.png',
    ingredients: [
      { name: 'mixed vegetables', quantity: 2, unit: 'cups' },
      { name: 'soy sauce', quantity: 2, unit: 'tbsp' },
      { name: 'garlic', quantity: 2, unit: 'cloves' },
      { name: 'oil', quantity: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Heat oil in a wok over high heat.',
      'Add garlic and sauté until fragrant.',
      'Add mixed vegetables and stir‑fry for 5–7 minutes.',
      'Pour in soy sauce and cook another minute.'
    ],
    nutrition: { calories: 250, protein: 10 },
    difficulty: 'Easy',
    time: 15,
    diet: ['Vegan', 'Vegetarian']
  },
  {
    id: 3,
    name: 'Chicken Curry',
    // Abstract chicken curry with drumsticks
    image: 'assets/chicken_curry.png',
    ingredients: [
      { name: 'chicken', quantity: 500, unit: 'g' },
      { name: 'onion', quantity: 1, unit: 'pc' },
      { name: 'tomato', quantity: 2, unit: 'pcs' },
      { name: 'garlic', quantity: 3, unit: 'cloves' },
      { name: 'ginger', quantity: 1, unit: 'inch' },
      { name: 'spices', quantity: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Sauté onions, garlic and ginger until golden.',
      'Add chicken pieces and brown on all sides.',
      'Stir in tomatoes and spices and simmer until chicken is cooked through.'
    ],
    nutrition: { calories: 400, protein: 35 },
    difficulty: 'Medium',
    time: 45,
    diet: ['Non-Vegetarian', 'Gluten-Free']
  },
  {
    id: 4,
    name: 'Spaghetti Bolognese',
    // Spaghetti with rich bolognese sauce
    image: 'assets/spaghetti_bolognese.png',
    ingredients: [
      { name: 'spaghetti', quantity: 200, unit: 'g' },
      { name: 'ground beef', quantity: 250, unit: 'g' },
      { name: 'tomato sauce', quantity: 1, unit: 'cup' },
      { name: 'onion', quantity: 1, unit: 'pc' },
      { name: 'garlic', quantity: 2, unit: 'cloves' }
    ],
    instructions: [
      'Cook spaghetti according to package instructions.',
      'Sauté onions and garlic, then add ground beef until browned.',
      'Pour in tomato sauce and simmer for 15 minutes.',
      'Serve sauce over spaghetti.'
    ],
    nutrition: { calories: 550, protein: 28 },
    difficulty: 'Medium',
    time: 30,
    diet: ['Non-Vegetarian']
  },
  {
    id: 5,
    name: 'Tomato Soup',
    // Warm soup pot with tomato and vegetables
    image: 'assets/tomato_soup.png',
    ingredients: [
      { name: 'tomato', quantity: 4, unit: 'pcs' },
      { name: 'vegetable broth', quantity: 2, unit: 'cups' },
      { name: 'onion', quantity: 1, unit: 'pc' },
      { name: 'garlic', quantity: 2, unit: 'cloves' },
      { name: 'cream', quantity: 0.5, unit: 'cup' }
    ],
    instructions: [
      'Sauté onions and garlic until translucent.',
      'Add chopped tomatoes and broth; simmer until tomatoes are soft.',
      'Blend until smooth, then stir in cream and heat gently.'
    ],
    nutrition: { calories: 200, protein: 5 },
    difficulty: 'Easy',
    time: 20,
    diet: ['Vegetarian', 'Gluten-Free']
  },
  {
    id: 6,
    name: 'Pancakes',
    // Fluffy pancakes inspired by eggs and butter
    image: 'assets/pancakes.png',
    ingredients: [
      { name: 'flour', quantity: 1, unit: 'cup' },
      { name: 'milk', quantity: 1, unit: 'cup' },
      { name: 'eggs', quantity: 2, unit: 'pcs' },
      { name: 'sugar', quantity: 2, unit: 'tbsp' },
      { name: 'butter', quantity: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Whisk together flour, milk, eggs and sugar to form a batter.',
      'Heat butter in a pan and pour batter to form pancakes.',
      'Cook until bubbles form, flip and cook until golden.'
    ],
    nutrition: { calories: 350, protein: 10 },
    difficulty: 'Easy',
    time: 25,
    diet: ['Vegetarian']
  },
  {
    id: 7,
    name: 'Fresh Salad',
    // Vibrant fresh salad bowl
    image: 'assets/fresh_salad.png',
    ingredients: [
      { name: 'lettuce', quantity: 2, unit: 'cups' },
      { name: 'tomato', quantity: 1, unit: 'pc' },
      { name: 'cucumber', quantity: 1, unit: 'pc' },
      { name: 'olive oil', quantity: 2, unit: 'tbsp' },
      { name: 'lemon', quantity: 1, unit: 'pc' }
    ],
    instructions: [
      'Chop lettuce, tomato and cucumber.',
      'Drizzle with olive oil and squeeze lemon juice.',
      'Toss gently and serve fresh.'
    ],
    nutrition: { calories: 150, protein: 3 },
    difficulty: 'Easy',
    time: 10,
    diet: ['Vegan', 'Vegetarian', 'Gluten-Free']
  },
  {
    id: 8,
    name: 'Quinoa Chickpea Salad',
    // Hearty quinoa and chickpea salad
    image: 'assets/quinoa_chickpea_salad.png',
    ingredients: [
      { name: 'quinoa', quantity: 1, unit: 'cup' },
      { name: 'chickpeas', quantity: 1, unit: 'cup' },
      { name: 'bell pepper', quantity: 1, unit: 'pc' },
      { name: 'cucumber', quantity: 1, unit: 'pc' },
      { name: 'olive oil', quantity: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Cook quinoa according to package directions.',
      'Chop vegetables and combine with cooked quinoa and chickpeas.',
      'Drizzle olive oil and toss to combine.'
    ],
    nutrition: { calories: 300, protein: 12 },
    difficulty: 'Easy',
    time: 25,
    diet: ['Vegan', 'Vegetarian', 'Gluten-Free']
  },
  {
    id: 9,
    name: 'Oatmeal Porridge',
    // Comforting oatmeal porridge bowl
    image: 'assets/oatmeal_porridge.png',
    ingredients: [
      { name: 'rolled oats', quantity: 1, unit: 'cup' },
      { name: 'milk', quantity: 2, unit: 'cups' },
      { name: 'honey', quantity: 1, unit: 'tbsp' },
      { name: 'fruits', quantity: 0.5, unit: 'cup' }
    ],
    instructions: [
      'Cook oats with milk in a saucepan until creamy.',
      'Sweeten with honey and top with fresh fruits.'
    ],
    nutrition: { calories: 220, protein: 8 },
    difficulty: 'Easy',
    time: 15,
    diet: ['Vegetarian']
  },
  {
    id: 10,
    name: 'Egg Fried Rice',
    // Egg fried rice swirling grains
    image: 'assets/egg_fried_rice.png',
    ingredients: [
      { name: 'cooked rice', quantity: 2, unit: 'cups' },
      { name: 'eggs', quantity: 2, unit: 'pcs' },
      { name: 'soy sauce', quantity: 2, unit: 'tbsp' },
      { name: 'peas', quantity: 0.5, unit: 'cup' },
      { name: 'carrot', quantity: 1, unit: 'pc' }
    ],
    instructions: [
      'Scramble eggs in a wok and set aside.',
      'Sauté vegetables, add rice and soy sauce.',
      'Mix in scrambled eggs and cook until heated through.'
    ],
    nutrition: { calories: 400, protein: 14 },
    difficulty: 'Medium',
    time: 20,
    diet: ['Non-Vegetarian']
  },
  {
    id: 11,
    name: 'Mushroom Risotto',
    // Creamy mushroom risotto with rice and mushrooms
    image: 'assets/mushroom_risotto.png',
    ingredients: [
      { name: 'rice', quantity: 1, unit: 'cup' },
      { name: 'mushrooms', quantity: 2, unit: 'cups' },
      { name: 'onion', quantity: 1, unit: 'pc' },
      { name: 'garlic', quantity: 2, unit: 'cloves' },
      { name: 'vegetable broth', quantity: 4, unit: 'cups' }
    ],
    instructions: [
      'Sauté onions and garlic in olive oil.',
      'Add mushrooms and cook until tender.',
      'Stir in rice and gradually add broth, stirring continuously until creamy.'
    ],
    nutrition: { calories: 350, protein: 9 },
    difficulty: 'Hard',
    time: 40,
    diet: ['Vegetarian']
  },
  {
    id: 12,
    name: 'Tofu Stir Fry',
    // Stir‑fried tofu cubes with vegetables
    image: 'assets/tofu_stir_fry.png',
    ingredients: [
      { name: 'tofu', quantity: 200, unit: 'g' },
      { name: 'soy sauce', quantity: 2, unit: 'tbsp' },
      { name: 'vegetables', quantity: 2, unit: 'cups' },
      { name: 'garlic', quantity: 2, unit: 'cloves' }
    ],
    instructions: [
      'Press tofu to remove excess moisture and cut into cubes.',
      'Sauté garlic and vegetables, then add tofu and soy sauce.',
      'Cook until tofu is golden and vegetables are tender.'
    ],
    nutrition: { calories: 300, protein: 14 },
    difficulty: 'Medium',
    time: 20,
    diet: ['Vegan', 'Vegetarian']
  },
  {
    id: 13,
    name: 'Smoothie Bowl',
    // Smoothie bowl with berries and banana
    image: 'assets/smoothie_bowl.png',
    ingredients: [
      { name: 'banana', quantity: 1, unit: 'pc' },
      { name: 'berries', quantity: 1, unit: 'cup' },
      { name: 'yogurt', quantity: 0.5, unit: 'cup' },
      { name: 'oats', quantity: 0.25, unit: 'cup' },
      { name: 'honey', quantity: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Blend banana, berries and yogurt until smooth.',
      'Pour into a bowl and top with oats and a drizzle of honey.'
    ],
    nutrition: { calories: 280, protein: 9 },
    difficulty: 'Easy',
    time: 10,
    diet: ['Vegetarian']
  },
  {
    id: 14,
    name: 'Fish Tacos',
    // Crispy fish tacos illustration
    image: 'assets/fish_tacos.png',
    ingredients: [
      { name: 'fish fillets', quantity: 300, unit: 'g' },
      { name: 'tortillas', quantity: 4, unit: 'pcs' },
      { name: 'cabbage', quantity: 1, unit: 'cup' },
      { name: 'lime', quantity: 1, unit: 'pc' },
      { name: 'sour cream', quantity: 0.5, unit: 'cup' }
    ],
    instructions: [
      'Season and grill fish until cooked through.',
      'Warm tortillas and fill with fish and shredded cabbage.',
      'Top with sour cream and a squeeze of lime.'
    ],
    nutrition: { calories: 380, protein: 25 },
    difficulty: 'Medium',
    time: 25,
    diet: ['Non-Vegetarian']
  },
  {
    id: 15,
    name: 'Veggie Burger',
    // Stack of veggie burger with lettuce and bun
    image: 'assets/veggie_burger.png',
    ingredients: [
      { name: 'veggie patty', quantity: 2, unit: 'pcs' },
      { name: 'burger bun', quantity: 2, unit: 'pcs' },
      { name: 'lettuce', quantity: 2, unit: 'leaves' },
      { name: 'tomato', quantity: 1, unit: 'pc' },
      { name: 'cheese', quantity: 2, unit: 'slices' }
    ],
    instructions: [
      'Cook veggie patties in a pan until heated through.',
      'Assemble burgers with bun, lettuce, tomato and cheese.',
      'Serve with your favourite condiments.'
    ],
    nutrition: { calories: 450, protein: 18 },
    difficulty: 'Medium',
    time: 30,
    diet: ['Vegetarian']
  },
  {
    id: 16,
    name: 'Pesto Pasta',
    // Green pesto pasta swirl
    image: 'assets/pesto_pasta.png',
    ingredients: [
      { name: 'pasta', quantity: 200, unit: 'g' },
      { name: 'basil', quantity: 1, unit: 'cup' },
      { name: 'garlic', quantity: 2, unit: 'cloves' },
      { name: 'pine nuts', quantity: 2, unit: 'tbsp' },
      { name: 'olive oil', quantity: 0.25, unit: 'cup' },
      { name: 'parmesan', quantity: 0.25, unit: 'cup' }
    ],
    instructions: [
      'Blend basil, garlic, pine nuts and olive oil to make pesto.',
      'Cook pasta until al dente and toss with pesto.',
      'Top with grated parmesan before serving.'
    ],
    nutrition: { calories: 520, protein: 15 },
    difficulty: 'Medium',
    time: 25,
    diet: ['Vegetarian']
  },
  {
    id: 17,
    name: 'Falafel Wrap',
    // Falafel wrap with vegetables and tahini
    image: 'assets/falafel_wrap.png',
    ingredients: [
      { name: 'falafel', quantity: 4, unit: 'pcs' },
      { name: 'pita bread', quantity: 2, unit: 'pcs' },
      { name: 'lettuce', quantity: 2, unit: 'leaves' },
      { name: 'tomato', quantity: 1, unit: 'pc' },
      { name: 'tahini', quantity: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Warm the pita bread.',
      'Place falafel, lettuce and tomato on the bread.',
      'Drizzle tahini and wrap tightly.'
    ],
    nutrition: { calories: 360, protein: 14 },
    difficulty: 'Easy',
    time: 20,
    diet: ['Vegan', 'Vegetarian']
  },
  {
    id: 18,
    name: 'Lentil Soup',
    // Lentil soup bowl
    image: 'assets/lentil_soup.png',
    ingredients: [
      { name: 'lentils', quantity: 1, unit: 'cup' },
      { name: 'onion', quantity: 1, unit: 'pc' },
      { name: 'carrot', quantity: 1, unit: 'pc' },
      { name: 'celery', quantity: 1, unit: 'stalk' },
      { name: 'garlic', quantity: 2, unit: 'cloves' }
    ],
    instructions: [
      'Sauté onion, carrot, celery and garlic.',
      'Add lentils and water; simmer until lentils are tender.',
      'Season to taste and serve hot.'
    ],
    nutrition: { calories: 250, protein: 13 },
    difficulty: 'Easy',
    time: 35,
    diet: ['Vegan', 'Vegetarian', 'Gluten-Free']
  },
  {
    id: 19,
    name: 'Sushi Rolls',
    // Sushi rolls cross‑section
    image: 'assets/sushi_rolls.png',
    ingredients: [
      { name: 'sushi rice', quantity: 2, unit: 'cups' },
      { name: 'nori sheets', quantity: 4, unit: 'pcs' },
      { name: 'cucumber', quantity: 1, unit: 'pc' },
      { name: 'avocado', quantity: 1, unit: 'pc' },
      { name: 'salmon', quantity: 200, unit: 'g' }
    ],
    instructions: [
      'Cook sushi rice and season with vinegar.',
      'Place nori on a mat, spread rice and add fillings.',
      'Roll tightly and slice into pieces.'
    ],
    nutrition: { calories: 450, protein: 20 },
    difficulty: 'Hard',
    time: 50,
    diet: ['Non-Vegetarian', 'Gluten-Free']
  },
  {
    id: 20,
    name: 'Caprese Salad',
    // Classic caprese salad of tomato, mozzarella and basil
    image: 'assets/caprese_salad.png',
    ingredients: [
      { name: 'tomato', quantity: 2, unit: 'pcs' },
      { name: 'mozzarella', quantity: 150, unit: 'g' },
      { name: 'basil', quantity: 0.5, unit: 'cup' },
      { name: 'olive oil', quantity: 2, unit: 'tbsp' },
      { name: 'balsamic vinegar', quantity: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Slice tomatoes and mozzarella.',
      'Arrange on a plate, alternating slices.',
      'Top with basil leaves and drizzle with olive oil and balsamic vinegar.'
    ],
    nutrition: { calories: 320, protein: 14 },
    difficulty: 'Easy',
    time: 10,
    diet: ['Vegetarian', 'Gluten-Free']
  }
];

// Substitution suggestions for common ingredients
const substitutionMap = {
  eggs: ['chia seeds', 'flaxseed meal'],
  milk: ['almond milk', 'soy milk'],
  butter: ['olive oil', 'coconut oil'],
  sugar: ['honey', 'maple syrup'],
  flour: ['gluten-free flour blend'],
  cheese: ['vegan cheese']
};

// Globals to track state
let selectedIngredients = [];
let selectedDietaryPrefs = [];
let currentRecipes = [];

// Utility: remove duplicates and normalise ingredient names
function normalise(str) {
  return str.trim().toLowerCase();
}

// Load ratings and favourites from local storage
function loadLocalStorage() {
  const ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
  const favourites = JSON.parse(localStorage.getItem('favourites') || '[]');
  return { ratings, favourites };
}

// Save ratings or favourites
function saveLocalStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Populate list of all possible ingredients from the recipe database
function populateAllIngredients() {
  const allIngredients = new Set();
  recipes.forEach(r => {
    r.ingredients.forEach(ing => allIngredients.add(normalise(ing.name)));
  });
  const allIngredientsDiv = document.getElementById('allIngredients');
  allIngredientsDiv.innerHTML = '';
  Array.from(allIngredients).sort().forEach(ing => {
    const btn = document.createElement('button');
    btn.textContent = ing;
    btn.addEventListener('click', () => {
      addIngredient(ing);
    });
    allIngredientsDiv.appendChild(btn);
  });
}

// Render selected ingredients chips
function renderSelectedIngredients() {
  const container = document.getElementById('selectedIngredients');
  container.innerHTML = '';
  selectedIngredients.forEach(ing => {
    const chip = document.createElement('div');
    chip.className = 'ingredient-chip';
    chip.textContent = ing;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = '×';
    removeBtn.setAttribute('aria-label', `Remove ${ing}`);
    removeBtn.addEventListener('click', () => {
      selectedIngredients = selectedIngredients.filter(i => i !== ing);
      renderSelectedIngredients();
    });
    chip.appendChild(removeBtn);
    container.appendChild(chip);
  });
}

// Add ingredient to selected list
function addIngredient(rawIng) {
  const ing = normalise(rawIng);
  if (ing && !selectedIngredients.includes(ing)) {
    selectedIngredients.push(ing);
    renderSelectedIngredients();
  }
  document.getElementById('ingredientInput').value = '';
}

// Handle manual ingredient input
function handleIngredientInput() {
  const input = document.getElementById('ingredientInput');
  const value = input.value;
  addIngredient(value);
}

// Handle dietary preference changes
function handleDietaryPrefs() {
  const checkboxes = document.querySelectorAll('.pref-options input[type="checkbox"]');
  selectedDietaryPrefs = [];
  checkboxes.forEach(cb => {
    if (cb.checked) selectedDietaryPrefs.push(cb.value);
  });
}

// Preview uploaded image and attempt recognition (stubbed)
function handleImageUpload(event) {
  const file = event.target.files[0];
  const previewContainer = document.getElementById('previewContainer');
  previewContainer.innerHTML = '';
  if (!file) return;
  const img = document.createElement('img');
  img.alt = 'Uploaded ingredients photo';
  img.src = URL.createObjectURL(file);
  previewContainer.appendChild(img);
  // Simulate recognition by checking filename keywords
  recogniseIngredientsFromFilename(file.name);
}

// Simple recognition based on filename keywords (mock implementation)
function recogniseIngredientsFromFilename(filename) {
  const keywords = ['tomato', 'cheese', 'lettuce', 'banana', 'chicken', 'pasta', 'rice', 'egg', 'fish'];
  const lower = filename.toLowerCase();
  const suggestions = keywords.filter(k => lower.includes(k));
  if (suggestions.length > 0) {
    suggestions.forEach(s => addIngredient(s));
    alert('Detected ingredients from file name: ' + suggestions.join(', '));
  } else {
    alert('Could not recognise ingredients from the photo. Please add them manually.');
  }
}

// Generate recipes based on selected ingredients and dietary prefs
function generateRecipes() {
  handleDietaryPrefs();
  if (selectedIngredients.length === 0 && !document.getElementById('imageUpload').files.length) {
    alert('Please select ingredients or upload a photo.');
    return;
  }
  const spinner = document.getElementById('loadingSpinner');
  spinner.classList.remove('hidden');
  // Simulate loading
  setTimeout(() => {
    // Compute match scores
    const matches = recipes.map(recipe => {
      // Check diet compatibility
      const dietMatch = selectedDietaryPrefs.every(pref => recipe.diet.includes(pref));
      if (!dietMatch) return null;
      const recipeIngs = recipe.ingredients.map(i => normalise(i.name));
      const intersection = selectedIngredients.filter(ing => recipeIngs.includes(ing));
      const score = intersection.length / recipeIngs.length;
      return { recipe, score, missing: recipeIngs.filter(i => !selectedIngredients.includes(i)) };
    }).filter(Boolean);
    // Sort by score descending
    matches.sort((a, b) => b.score - a.score);
    currentRecipes = matches;
    renderRecipeResults();
    spinner.classList.add('hidden');
    // Show results section
    document.getElementById('resultsSection').classList.remove('hidden');
    // Scroll to results on smaller screens for better UX
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
  }, 600);
}

// Render recipe result cards
function renderRecipeResults() {
  const container = document.getElementById('recipeResults');
  container.innerHTML = '';
  const { ratings, favourites } = loadLocalStorage();
  // Apply filters
  const difficultyFilter = document.getElementById('difficultyFilter').value;
  const timeFilterValue = parseInt(document.getElementById('timeFilter').value);
  currentRecipes.forEach(match => {
    const { recipe, score, missing } = match;
    if (difficultyFilter && recipe.difficulty !== difficultyFilter) return;
    if (!isNaN(timeFilterValue) && recipe.time > timeFilterValue) return;
    const card = document.createElement('div');
    card.className = 'recipe-card';
    const img = document.createElement('img');
    img.src = recipe.image;
    img.alt = `${recipe.name} image`;
    card.appendChild(img);
    const content = document.createElement('div');
    content.className = 'recipe-content';
    const title = document.createElement('h4');
    title.textContent = recipe.name;
    content.appendChild(title);
    const info = document.createElement('div');
    info.className = 'recipe-info';
    info.innerHTML = `<span>Difficulty: ${recipe.difficulty}</span><span>Time: ${recipe.time} min</span><span>Match: ${Math.round(score * 100)}%</span>`;
    content.appendChild(info);
    // Rating display
    const ratingStars = document.createElement('div');
    ratingStars.className = 'stars';
    const currentRating = ratings[recipe.id] || 0;
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement('span');
      star.innerHTML = i <= currentRating ? '★' : '☆';
      star.addEventListener('click', () => {
        setRating(recipe.id, i);
        renderRecipeResults();
      });
      ratingStars.appendChild(star);
    }
    content.appendChild(ratingStars);
    // Action buttons
    const actions = document.createElement('div');
    actions.className = 'recipe-actions';
    const detailsBtn = document.createElement('button');
    detailsBtn.className = 'secondary-btn';
    detailsBtn.textContent = 'View Details';
    detailsBtn.addEventListener('click', () => openModal(recipe, missing));
    actions.appendChild(detailsBtn);
    const favBtn = document.createElement('button');
    favBtn.className = favourites.includes(recipe.id) ? 'primary-btn' : 'secondary-btn';
    favBtn.textContent = favourites.includes(recipe.id) ? 'Saved' : 'Save';
    favBtn.addEventListener('click', () => {
      toggleFavourite(recipe.id);
      renderRecipeResults();
    });
    actions.appendChild(favBtn);
    content.appendChild(actions);
    card.appendChild(content);
    container.appendChild(card);
  });
  if (container.innerHTML === '') {
    container.innerHTML = '<p>No recipes match your filters.</p>';
  }
}

// Set rating in local storage
function setRating(recipeId, rating) {
  const { ratings } = loadLocalStorage();
  ratings[recipeId] = rating;
  saveLocalStorage('ratings', ratings);
}

// Add or remove favourite
function toggleFavourite(recipeId) {
  const { favourites } = loadLocalStorage();
  const idx = favourites.indexOf(recipeId);
  if (idx === -1) favourites.push(recipeId);
  else favourites.splice(idx, 1);
  saveLocalStorage('favourites', favourites);
  renderFavorites();
}

// Render favourites section
function renderFavorites() {
  const { favourites, ratings } = loadLocalStorage();
  const listDiv = document.getElementById('favoriteList');
  const noMsg = document.getElementById('noFavoritesMsg');
  listDiv.innerHTML = '';
  if (favourites.length === 0) {
    noMsg.style.display = 'block';
    return;
  }
  noMsg.style.display = 'none';
  favourites.forEach(id => {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;
    const card = document.createElement('div');
    card.className = 'recipe-card';
    const img = document.createElement('img');
    img.src = recipe.image;
    img.alt = `${recipe.name} image`;
    card.appendChild(img);
    const content = document.createElement('div');
    content.className = 'recipe-content';
    const title = document.createElement('h4');
    title.textContent = recipe.name;
    content.appendChild(title);
    const info = document.createElement('div');
    info.className = 'recipe-info';
    info.innerHTML = `<span>Difficulty: ${recipe.difficulty}</span><span>Time: ${recipe.time} min</span>`;
    content.appendChild(info);
    const ratingStars = document.createElement('div');
    ratingStars.className = 'stars';
    const currentRating = ratings[recipe.id] || 0;
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement('span');
      star.innerHTML = i <= currentRating ? '★' : '☆';
      star.addEventListener('click', () => {
        setRating(recipe.id, i);
        renderFavorites();
      });
      ratingStars.appendChild(star);
    }
    content.appendChild(ratingStars);
    const actions = document.createElement('div');
    actions.className = 'recipe-actions';
    const detailsBtn = document.createElement('button');
    detailsBtn.className = 'secondary-btn';
    detailsBtn.textContent = 'View Details';
    detailsBtn.addEventListener('click', () => openModal(recipe, []));
    actions.appendChild(detailsBtn);
    const favBtn = document.createElement('button');
    favBtn.className = 'primary-btn';
    favBtn.textContent = 'Remove';
    favBtn.addEventListener('click', () => {
      toggleFavourite(recipe.id);
      renderFavorites();
      renderRecipeResults();
    });
    actions.appendChild(favBtn);
    content.appendChild(actions);
    card.appendChild(content);
    listDiv.appendChild(card);
  });
}

// Open modal with recipe details
function openModal(recipe, missingIngredients) {
  // Create modal overlay
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal(modal);
  });
  const content = document.createElement('div');
  content.className = 'modal-content';
  // Close button
  const closeBtn = document.createElement('button');
  closeBtn.className = 'close-btn';
  closeBtn.innerHTML = '×';
  closeBtn.addEventListener('click', () => closeModal(modal));
  content.appendChild(closeBtn);
  // Title
  const title = document.createElement('h3');
  title.textContent = recipe.name;
  content.appendChild(title);
  // Image
  const img = document.createElement('img');
  img.src = recipe.image;
  img.alt = `${recipe.name} image`;
  img.style.width = '100%';
  img.style.borderRadius = 'var(--border-radius)';
  content.appendChild(img);
  // Serving control
  let currentServing = 1;
  const servingControl = document.createElement('div');
  servingControl.className = 'serving-control';
  const servingLabel = document.createElement('span');
  servingLabel.textContent = 'Servings:';
  const servingInput = document.createElement('input');
  servingInput.type = 'number';
  servingInput.min = 1;
  servingInput.value = 1;
  servingInput.addEventListener('input', () => {
    const val = parseInt(servingInput.value);
    if (val >= 1) {
      currentServing = val;
      renderIngredientsList();
      renderNutritionInfo();
    }
  });
  servingControl.appendChild(servingLabel);
  servingControl.appendChild(servingInput);
  content.appendChild(servingControl);
  // Ingredients list
  const ingredientsTitle = document.createElement('h4');
  ingredientsTitle.textContent = 'Ingredients';
  content.appendChild(ingredientsTitle);
  const ingredientsList = document.createElement('ul');
  ingredientsList.className = 'ingredients-list';
  content.appendChild(ingredientsList);
  function renderIngredientsList() {
    ingredientsList.innerHTML = '';
    recipe.ingredients.forEach(item => {
      const li = document.createElement('li');
      const qty = item.quantity * currentServing;
      li.textContent = `${qty} ${item.unit} ${item.name}`;
      // Highlight missing ingredient
      if (missingIngredients.includes(normalise(item.name))) {
        li.style.color = 'var(--accent-color)';
      }
      ingredientsList.appendChild(li);
    });
  }
  renderIngredientsList();
  // Substitution suggestions for missing ingredients
  if (missingIngredients.length > 0) {
    const subHeading = document.createElement('h4');
    subHeading.textContent = 'Substitution Suggestions';
    content.appendChild(subHeading);
    const subList = document.createElement('ul');
    subList.className = 'ingredients-list';
    missingIngredients.forEach(missing => {
      const li = document.createElement('li');
      const subs = substitutionMap[missing] || [];
      li.textContent = `${missing}: ${subs.length ? subs.join(' or ') : 'No substitute available'}`;
      subList.appendChild(li);
    });
    content.appendChild(subList);
  }
  // Instructions
  const instrTitle = document.createElement('h4');
  instrTitle.textContent = 'Instructions';
  content.appendChild(instrTitle);
  const instructionsList = document.createElement('ol');
  instructionsList.className = 'instructions-list';
  recipe.instructions.forEach(step => {
    const li = document.createElement('li');
    li.textContent = step;
    instructionsList.appendChild(li);
  });
  content.appendChild(instructionsList);
  // Nutrition information
  const nutritionTitle = document.createElement('h4');
  nutritionTitle.textContent = 'Nutritional Information (per serving)';
  content.appendChild(nutritionTitle);
  const nutritionDiv = document.createElement('div');
  nutritionDiv.className = 'nutrition-info';
  function renderNutritionInfo() {
    const { calories, protein } = recipe.nutrition;
    nutritionDiv.textContent = `Calories: ${calories * currentServing}, Protein: ${protein * currentServing}g`;
  }
  renderNutritionInfo();
  content.appendChild(nutritionDiv);
  // Rating inside modal
  const ratingTitle = document.createElement('h4');
  ratingTitle.textContent = 'Rate this recipe';
  content.appendChild(ratingTitle);
  const ratingDiv = document.createElement('div');
  ratingDiv.className = 'stars';
  const { ratings } = loadLocalStorage();
  const currentRating = ratings[recipe.id] || 0;
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('span');
    star.innerHTML = i <= currentRating ? '★' : '☆';
    star.addEventListener('click', () => {
      setRating(recipe.id, i);
      // Re-render stars
      openModal(recipe, missingIngredients);
    });
    ratingDiv.appendChild(star);
  }
  content.appendChild(ratingDiv);
  // Favourite toggle
  const favBtn = document.createElement('button');
  favBtn.className = 'secondary-btn';
  const { favourites } = loadLocalStorage();
  const isFav = favourites.includes(recipe.id);
  favBtn.textContent = isFav ? 'Remove from Favorites' : 'Save to Favorites';
  favBtn.addEventListener('click', () => {
    toggleFavourite(recipe.id);
    closeModal(modal);
  });
  content.appendChild(favBtn);
  modal.appendChild(content);
  document.body.appendChild(modal);
}

// Close modal helper
function closeModal(modal) {
  if (modal && modal.parentNode) {
    modal.parentNode.removeChild(modal);
  }
}

// Switch between Home and Favorites views
function switchView(view) {
  const homeBtn = document.getElementById('homeBtn');
  const favBtn = document.getElementById('favoritesBtn');
  const inputSection = document.getElementById('inputSection');
  const resultsSection = document.getElementById('resultsSection');
  const favoritesSection = document.getElementById('favoritesSection');
  if (view === 'home') {
    homeBtn.classList.add('active');
    favBtn.classList.remove('active');
    document.getElementById('heroSection').classList.remove('hidden');
    inputSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    favoritesSection.classList.add('hidden');
  } else if (view === 'input') {
    document.getElementById('heroSection').classList.add('hidden');
    inputSection.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    favoritesSection.classList.add('hidden');
  } else if (view === 'favorites') {
    homeBtn.classList.remove('active');
    favBtn.classList.add('active');
    document.getElementById('heroSection').classList.add('hidden');
    inputSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    favoritesSection.classList.remove('hidden');
    renderFavorites();
  }
}

// Initialise the app on load
function init() {
  // Populate ingredients list
  populateAllIngredients();
  // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();
  // Event listeners
  document.getElementById('addIngredientBtn').addEventListener('click', handleIngredientInput);
  document.getElementById('ingredientInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleIngredientInput();
    }
  });
  document.getElementById('generateBtn').addEventListener('click', generateRecipes);
  document.getElementById('imageUpload').addEventListener('change', handleImageUpload);
  document.getElementById('difficultyFilter').addEventListener('change', renderRecipeResults);
  document.getElementById('timeFilter').addEventListener('input', renderRecipeResults);
  document.getElementById('homeBtn').addEventListener('click', () => switchView('home'));
  document.getElementById('favoritesBtn').addEventListener('click', () => switchView('favorites'));
  document.getElementById('getStartedBtn').addEventListener('click', () => switchView('input'));
  // Default view
  switchView('home');
}

// Execute init when DOM is ready
document.addEventListener('DOMContentLoaded', init);