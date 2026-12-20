const frogs = document.querySelectorAll(".frog");
const game_over = document.getElementById("game_over");
const game_start = document.getElementById("game_start");
const snake = document.getElementById("snake");

window.setTimeout(function() {
    game_start.style.display = "none";
    document.body.classList.remove("game-loading");
}, 4000);

frogs.forEach(function(frog) {
    frog.addEventListener("click", function() {
        if (frog.dataset.replaced === "true") {
            return;
        }

        const image = frog.querySelector("img");
        if (!image) {
            return;
        }

        image.src = "svg/leaf_6735071.svg";
        image.alt = "leaf";
        image.width = 50;
        image.height = 50;
        frog.dataset.replaced = "true";

        const allFrogsReplaced = Array.from(frogs).every(function(item) {
            return item.dataset.replaced === "true";
        });

        if (allFrogsReplaced) {
            game_over.classList.add("visible");
        }
    });
});

snake.addEventListener("animationend", function(event) {
    if (event.animationName === "snake-crawl") {
        game_over.querySelector("h1").textContent = "Well Done!!";

        window.setTimeout(function() {
            game_over.querySelector("h1").textContent = "Good Bye!!";

            window.setTimeout(function() {
                window.location.reload();
            }, 3000);
        }, 2000);
    }
});