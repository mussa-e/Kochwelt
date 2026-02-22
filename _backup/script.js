function sendMail(event){
    event.preventDefault();
    const data = new FormData(event.target);

    fetch("https://formspree.io/f/meoalpjg", {
        method: "POST",
        body: new FormData(event.target),
        headers: {
            'Accept': 'application/json'
        }
    }).then(() => {
        window.location.href = "./send_mail.html";
    }).catch((error) => {
        console.log(error);
    });
}


//slide-show-function
document.addEventListener("DOMContentLoaded", function () {
    const recipes = [
        {
            img: "img/bun.jpg",
            title: "Eiweiss Brötchen",
            text: "Bringe mit diesen leckeren Eiweiss Brötchen deine Gains auf das nächste Level!",
            link: "brotchen.html"
        },
        {
            img: "img/croissant.jpg",
            title: "croissant",
            text: "Perfekt für dein Frühstück – fluffige Protein Pancakes!",
            link: "detlef.html"
        },
        {
            img: "img/wok.jpg",
            title: "Grüner Smoothie",
            text: "Starte deinen Tag mit einem gesunden grünen Smoothie!",
            link: "rico.html"
        },
        {
            img: "img/salad.jpg",
            title: "Grüner Smoothie",
            text: "Starte deinen Tag mit einem gesunden grünen Smoothie!",
            link: "ferhat.html"
        }
    ];
    
    let currentIndex = 0;
    const imgElement = document.querySelector(".dia-img");
    const titleElement = document.querySelector(".recipe-div h2");
    const textElement = document.querySelector(".recipe-text");
    const linkElement = document.querySelector(".btn-recipe").parentElement;
    const recipeDiv = document.querySelector(".recipe-dia");

    function updateRecipe() {
        currentIndex = (currentIndex + 1) % recipes.length;
        const recipe = recipes[currentIndex];
        
        recipeDiv.style.opacity = 0;
        setTimeout(() => {
            imgElement.src = recipe.img;
            titleElement.textContent = recipe.title;
            textElement.textContent = recipe.text;
            linkElement.href = recipe.link;
            recipeDiv.style.opacity = 1;
        }, 500);
    }

    
    

    recipeDiv.style.transition = "opacity 0.8s ease-in-out";
    setInterval(updateRecipe, 4000); // Wechselt alle 5 Sekunden mit sanftem Übergang
});