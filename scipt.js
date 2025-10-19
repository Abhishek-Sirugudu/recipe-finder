// 1. Select the necessary DOM elements
const searchBtn = document.querySelector("#search-btn");
const ingredientInput = document.querySelector("#ingredient-input");
const recipeResults = document.querySelector("#recipe-results");

// 2. Add an event listener to the search button
searchBtn.addEventListener("click", searchRecipes);

// 3. Create the main async function to fetch data from the API
async function searchRecipes() {
    // Get the user's input and remove any extra whitespace
    const ingredient = ingredientInput.value.trim();

    // Basic validation: check if the input is empty
    if (ingredient === "") {
        alert("Please enter an ingredient.");
        return; // Stop the function if the input is empty
    }

    // Provide immediate user feedback
    recipeResults.innerHTML = "<p>Loading recipes...</p>";

    // Use a try...catch block for robust error handling
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
        const data = await response.json();
        
        // Pass the array of meals to the display function
        displayRecipes(data.meals);

    } catch (error) {
        console.error("Error fetching recipes:", error);
        recipeResults.innerHTML = "<p>Could not fetch recipes. Please try again later.</p>";
    }
}

// 4. Create a separate function to display the recipes on the page
function displayRecipes(recipes) {
    // Clear any previous results or the "Loading..." message
    recipeResults.innerHTML = "";

    // Handle the case where the API returns no results
    if (recipes === null) {
        recipeResults.innerHTML = "<p>No recipes found for that ingredient. Try another!</p>";
        return;
    }

    // Loop through the array of recipes
    recipes.forEach(recipe => {
        // Create a div for each recipe card
        const recipeItem = document.createElement("div");
        recipeItem.classList.add("recipe-item");

        // Create the HTML content for the recipe card using a template literal
        recipeItem.innerHTML = `
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
            <h3>${recipe.strMeal}</h3>
        `;

        // Append the new recipe card to the results container
        recipeResults.appendChild(recipeItem);
    });
}