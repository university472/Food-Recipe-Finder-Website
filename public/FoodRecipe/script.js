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
                recipeDiv.querySelector('.additional-buttons button:nth-of-type(1)').addEventListener('click', () => addToFavorites(meal));
                recipeDiv.querySelector('.additional-buttons button:nth-of-type(2)').addEventListener('click', () => rateRecipe(meal));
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
    let ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient) {
            ingredients.push(`<li>${measure} ${ingredient}</li>`);
        }
    }
    const ingredientsList = ingredients.join('');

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

const addToFavorites = async (meal) => {
    // Function to add the recipe to favorites
    const recipe = {
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
        strCategory: meal.strCategory,
        strArea: meal.strArea,
        strIngredients: meal.strIngredients || [],
        strInstructions: meal.strInstructions,
        idMeal: meal.idMeal,
        userEmail: 'userEmail' // Replace with the logged-in user's email
    };
 
    try {
        const response = await fetch("/addFavorite", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ recipe })
        });
        const result = await response.json();
        alert(result.message);
    } catch (error) {
        console.error('Error adding to favorites:', error);
    }
 };
 
 const rateRecipe = async (meal) => {
    // Function to rate a recipe
    const rating = prompt("Rate this recipe (1-5):");
    if (rating >= 1 && rating <= 5) {
        try {
            const response = await fetch("/addRating", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    recipeId: meal.idMeal, // Send recipeId for rating
                    rating,
                })
            });
            const result = await response.json();
            alert(result.message);
        } catch (error) {
            console.error("Error adding rating:", error);
            alert("An error occurred while adding the rating.");
        }
    } else {
        alert("Invalid rating. Please provide a value between 1 and 5.");
    }
 };
