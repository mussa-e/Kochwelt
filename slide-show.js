


document.addEventListener("DOMContentLoaded", function () {
    const recipes = [
        {
            img: "img/bun.jpg",
            title: "Eiweiss Brötchen",
            text: "Bringe mit diesen leckeren Eiweiss Brötchen deine Gains auf das nächste Level!",
            link: "brotchen.html"
        },
        {
            img: "img/spagetti.png",
            title: "Spaghetti Bolognese",
            text: "Perfekt für alle Anlässe – Spaghetti Bolognese!",
            link: "detlef.html"
        },
        {
            img: "img/lamb.jpg",
            title: "Geschmorrte Lammhaxe",
            text: "Etwas Kräftiges? Dann probiere diese leckere geschmorrte Lammhaxe!",
            link: "rico.html"
        },
        {
            img: "img/menemen_foto.jpg",
            title: "Menemen",
            text: "Der Klassiker für dein Frühstück oder Brunch!",
            link: "ferhat.html"
        }
    ];
    
    let currentIndex = 0;
    const imgElement = document.querySelector(".dia-img");
    const titleElement = document.querySelector(".recipe-div h2");
    const textElement = document.querySelector(".recipe-text");
    const button = document.querySelector(".btn-recipe");
    const linkElement = button ? button.parentElement : null;
    const recipeDiv = document.querySelector(".recipe-dia");

    function updateRecipe() {
        currentIndex = (currentIndex + 1) % recipes.length;
        const recipe = recipes[currentIndex];

        recipeDiv.style.opacity = 0;
        setTimeout(() => {
            imgElement.src = recipe.img;
            titleElement.textContent = recipe.title;
            textElement.textContent = recipe.text;
            if (linkElement) {
                linkElement.href = recipe.link;
            }
            recipeDiv.style.opacity = 1;
        }, 500);
    }

    recipeDiv.style.transition = "opacity 0.8s ease-in-out";
    setInterval(updateRecipe, 4000);
});



