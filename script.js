const mealContainer =
document.getElementById("mealDetails");

let allMeals = [];

// LOAD ALL MEALS

window.onload = async () => {

    mealContainer.innerHTML =
    "<h2 class='text-center'>Loading Meal Database...</h2>";

    await loadAllMeals();

    mealContainer.innerHTML = `
    <div class="welcome-card">

        <h2>Welcome to Meal Explorer 🍽</h2>

        <p>
            Search meals, explore categories,
            cuisines and discover recipes.
        </p>

    </div>
    `;
};

async function loadAllMeals(){

    const letters =
    "abcdefghijklmnopqrstuvwxyz";

    for(const letter of letters){

        try{

            const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
            );

            const data =
            await response.json();

            if(data.meals){

                allMeals.push(...data.meals);
            }

        }catch(error){

            console.log(error);
        }
    }

    console.log(
    "Loaded meals:",
    allMeals.length
    );
}


// SEARCH SUGGESTIONS

function showSuggestions(){

    const keyword =
    document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    const suggestionBox =
    document.getElementById("suggestions");

    if(keyword.length === 0){

        suggestionBox.innerHTML = "";
        return;
    }

    const results =
    allMeals.filter(meal =>

        meal.strMeal
        .toLowerCase()
        .includes(keyword)

    ).slice(0,10);

    let html = "";

    results.forEach(meal => {

        html += `
        <div
        class="suggestion-item"
        onclick="selectMeal('${meal.idMeal}')">

        ${meal.strMeal}

        </div>
        `;
    });

    suggestionBox.innerHTML = html;
}




    function selectMeal(id) {
    const meal = allMeals.find(m => m.idMeal === id);

    if (meal) {
        document.getElementById("searchInput").value = meal.strMeal;
    }

    document.getElementById("suggestions").innerHTML = "";

    getMealDetails(id);
}


// SEARCH BUTTON
function searchMeal(){

    const keyword =
    document.getElementById("searchInput")
    .value
    .trim()
    .toLowerCase();

    document.getElementById("suggestions").innerHTML = "";

    if(keyword === ""){

        mealContainer.innerHTML =
        "<h2 class='text-center'>Please enter a meal name</h2>";

        return;
    }

    const results = allMeals.filter(meal =>

        meal.strMeal
        .toLowerCase()
        .includes(keyword)

    );

    if(results.length === 0){

        mealContainer.innerHTML =
        "<h2 class='text-center'>No Meals Found</h2>";

        return;
    }

    showMealCards(results);

    window.scrollTo({
        top: mealContainer.offsetTop - 50,
        behavior: "smooth"
    });
}

// RANDOM

async function randomMeal(){

    const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/random.php"
    );

    const data =
    await response.json();

    displayMeal(data.meals[0]);
}


// ========================
// CATEGORIES
// ========================

async function toggleCategories() {

    document.getElementById("areasContainer").style.display = "none";

    const container =
    document.getElementById("categoriesContainer");

    if(container.style.display === "grid"){

        container.style.display = "none";
        return;
    }

    container.style.display = "grid";

    try{

        if(container.innerHTML.trim() === ""){

            const response = await fetch(
                "https://www.themealdb.com/api/json/v1/1/categories.php"
            );

            const data = await response.json();

            let html = "";

            data.categories.forEach(category => {

                html += `
                <button
                    class="filter-btn"
                    onclick="getMealsByCategory('${category.strCategory}')">

                    ${category.strCategory}

                </button>
                `;
            });

            container.innerHTML = html;
        }

    }catch(error){

        console.error("Category Error:", error);

        container.innerHTML =
        "<p>Failed to load categories</p>";
    }
}
// ========================
// AREAS
// ========================
async function toggleAreas() {

    document.getElementById("categoriesContainer").style.display = "none";

    const container =
    document.getElementById("areasContainer");

    if(container.style.display === "grid"){

        container.style.display = "none";
        return;
    }

    container.style.display = "grid";

    try{

        if(container.innerHTML.trim() === ""){

            const response = await fetch(
                "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
            );

            const data = await response.json();

            let html = "";

            data.meals.forEach(area => {

                html += `
                <button
                    class="filter-btn"
                    onclick="getMealsByArea('${area.strArea}')">

                    ${area.strArea}

                </button>
                `;
            });

            container.innerHTML = html;
        }

    }catch(error){

        console.error("Area Error:", error);

        container.innerHTML =
        "<p>Failed to load areas</p>";
    }
}

// CATEGORY

async function getMealsByCategory(category){

    document.getElementById("categoriesContainer").style.display = "none";

    const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );

    const data = await response.json();

    if(!data.meals){

        mealContainer.innerHTML =
        "<h2 class='text-center'>No meals found</h2>";

        return;
    }

    showMealCards(data.meals);

    window.scrollTo({
        top: document.getElementById("mealDetails").offsetTop - 50,
        behavior: "smooth"
    });
}

// AREA

async function getMealsByArea(area){

    document.getElementById("areasContainer").style.display = "none";

    const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
    );

    const data = await response.json();

    if(!data.meals){

        mealContainer.innerHTML =
        "<h2 class='text-center'>No meals found</h2>";

        return;
    }

    showMealCards(data.meals);

    window.scrollTo({
        top: document.getElementById("mealDetails").offsetTop - 50,
        behavior: "smooth"
    });
}

async function searchByLetter() {

    const letter =
    document.getElementById("searchInput")
    .value
    .trim()
    .charAt(0)
    .toLowerCase();

    if(letter === ""){

        alert("Enter a letter");
        return;
    }

    mealContainer.innerHTML =
    "<h2 class='text-center'>Loading Meals...</h2>";

    try{

        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
        );

        const data = await response.json();

        document.getElementById("suggestions").innerHTML = "";

        if(!data.meals){

            mealContainer.innerHTML = `
                <h2 class="text-center">
                    No meals found starting with "${letter.toUpperCase()}"
                </h2>
            `;
            return;
        }

        showMealCards(data.meals);

        window.scrollTo({
            top: document.getElementById("mealDetails").offsetTop - 50,
            behavior: "smooth"
        });

    }catch(error){

        console.error(error);

        mealContainer.innerHTML = `
            <h2 class="text-center">
                Error loading meals
            </h2>
        `;
    }
}

// CARDS

function showMealCards(meals){

    let html = `<div class="row">`;

    meals.forEach(meal => {

        html += `
        <div class="col-md-4 mb-4">

            <div class="card shadow h-100">

                <img
                    src="${meal.strMealThumb}"
                    class="card-img-top"
                    alt="${meal.strMeal}">

                <div class="card-body text-center">

                    <h5 class="mb-3">
                        ${meal.strMeal}
                    </h5>

                    <div class="d-flex gap-2 justify-content-center">

                        <button
                            class="btn btn-primary"
                            onclick="getMealDetails('${meal.idMeal}')">

                            View Recipe

                        </button>

                        <button
                            class="btn btn-danger"
                            onclick="addToFavorites('${meal.idMeal}')">

                            ❤️

                        </button>

                    </div>

                </div>

            </div>

        </div>
        `;
    });

    html += `</div>`;

    mealContainer.innerHTML = html;
}
// DETAILS
async function getMealDetails(id){

    const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    const data = await response.json();

    displayMeal(data.meals[0]);

    window.scrollTo({
        top: document.getElementById("mealDetails").offsetTop - 50,
        behavior: "smooth"
    });
}

// FAVORITES


function addToFavorites(id) {

    let favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(id)) {

        alert("Already added to Favorites ❤️");
        return;
    }

    favorites.push(id);

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    alert("Added to Favorites ❤️");
}

async function showFavorites() {

    let favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.length === 0) {

        mealContainer.innerHTML = `
        <div class="welcome-card">
            <h2>❤️ No Favorite Meals Yet</h2>
            <p>Add meals to your favorites and they'll appear here.</p>
        </div>
        `;

        return;
    }

    let meals = [];

    for (let id of favorites) {

        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        const data = await response.json();

        if (data.meals) {
            meals.push(data.meals[0]);
        }
    }

    showFavoriteCards(meals);
}

function showFavoriteCards(meals) {

    let html = `<div class="row">`;

    meals.forEach(meal => {

        html += `
        <div class="col-md-4 mb-4">

            <div class="card shadow h-100">

                <img
                    src="${meal.strMealThumb}"
                    class="card-img-top">

                <div class="card-body">

                    <h5>${meal.strMeal}</h5>

                    <div class="d-flex gap-2 justify-content-center">

                        <button
                            class="btn btn-primary"
                            onclick="getMealDetails('${meal.idMeal}')">

                            View
                        </button>

                        <button
                            class="btn btn-danger"
                            onclick="removeFavorite('${meal.idMeal}')">

                            Remove
                        </button>

                    </div>

                </div>

            </div>

        </div>
        `;
    });

    html += `</div>`;

    mealContainer.innerHTML = html;
}

function removeFavorite(id) {

    let favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    favorites = favorites.filter(
        fav => fav !== id
    );

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    showFavorites();
}

// RECIPE

function displayMeal(meal){

    let ingredients = "";

    for(let i = 1; i <= 20; i++){

        const ingredient =
        meal[`strIngredient${i}`];

        const measure =
        meal[`strMeasure${i}`];

        if(
            ingredient &&
            ingredient.trim() !== ""
        ){

            ingredients += `
            <li>
                ${ingredient} - ${measure}
            </li>
            `;
        }
    }

    let video = "";

    if(meal.strYoutube){

        let videoId = "";

        if(meal.strYoutube.includes("v=")){

            videoId =
            meal.strYoutube.split("v=")[1];

            if(videoId.includes("&")){

                videoId =
                videoId.split("&")[0];
            }
        }

        video = `
        <hr>

        <h3>🎥 Cooking Video</h3>

        <iframe
            src="https://www.youtube.com/embed/${videoId}"
            allowfullscreen>
        </iframe>
        `;
    }

    mealContainer.innerHTML = `

    <div class="meal-card">

        <img
            src="${meal.strMealThumb}"
            alt="${meal.strMeal}">

        <div class="content">

            <h1>${meal.strMeal}</h1>

            <button
                class="btn btn-danger my-3"
                onclick="addToFavorites('${meal.idMeal}')">

                ❤️ Add To Favorites

            </button>

            <br>

            <span class="badge bg-success me-2">
                📍 ${meal.strArea}
            </span>

            <span class="badge bg-primary">
                🍽 ${meal.strCategory}
            </span>

            <hr>

            <h3>🧂 Ingredients</h3>

            <ul class="ingredients">
                ${ingredients}
            </ul>

            <hr>

            <h3>👨‍🍳 Preparation Steps</h3>

            <p>
                ${meal.strInstructions}
            </p>

            ${video}

        </div>

    </div>
    `;
}
function clearSuggestions(){

    document.getElementById(
        "suggestions"
    ).innerHTML = "";
}