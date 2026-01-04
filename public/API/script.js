const searchbox = document.querySelector('.searchbox');
const searchbtn = document.querySelector('.searchbtn');
const recipecontainer = document.querySelector('.recipecontainer');
const recipeclosebtn = document.querySelector('.recipeclosebtn');
const recipedetailscontent = document.querySelector('.recipedetailscontent');

const fetchRecipe = async (query) => {
    recipecontainer.innerHTML = "<h2>Fetching Recipes...</h2>";

    try {
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const response = await data.json();

        if (response.meals) {
            recipecontainer.innerHTML = "";
            response.meals.forEach(meal => {
                const recipeDiv = document.createElement('div');
                recipeDiv.classList.add('recipe');
                recipeDiv.innerHTML = `
                    <img src="${meal.strMealThumb}" alt="Recipe Image">
                    <h3>${meal.strMeal}</h3>
                    <p><span>${meal.strArea}</span> Dish</p>
                    <p>Belongs to <span>${meal.strCategory}</span> Category</p>
                    <button>View Recipe</button>
                    <div class="additional-buttons">
                        <button>Favourite</button>
                        <button>Rating</button>
                    </div>
                `;
                recipeDiv.querySelector('button').addEventListener('click', () => showRecipeDetails(meal));
                recipecontainer.appendChild(recipeDiv);
            });
        } else {
            recipecontainer.innerHTML = "<h2>No Recipes Found</h2>";
        }
    } catch (error) {
        console.log('Error fetching recipes:', error);
    }
};

const showRecipeDetails = (meal) => {
    // Collect the ingredients dynamically
    let ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient) {
            ingredients.push(`<li>${measure} ${ingredient}</li>`);
        }
    }

    // Create a string for the ingredients list
    const ingredientsList = ingredients.join('');

    // Display recipe details without the image
    recipedetailscontent.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <h3>Ingredients:</h3>
        <ul>${ingredientsList}</ul>
        <h3>Instructions:</h3>
        <p>${meal.strInstructions}</p>
    `;
    document.querySelector('.recipe-details').style.display = 'block';
};

recipeclosebtn.addEventListener('click', () => {
    document.querySelector('.recipe-details').style.display = 'none';
});

searchbtn.addEventListener('click', (e) => {
    e.preventDefault();
    const query = searchbox.value;
    fetchRecipe(query);
});
