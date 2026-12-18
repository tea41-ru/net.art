let girl = document.querySelector("#image");
let message = document.querySelector("#textbox");
const instructions = document.querySelector("#instructions");

function change_position() {
    if (girl.getAttribute("src") === "png/girl-character-holding-laptop_sitting.png") {
        girl.setAttribute("src", "png/girl-character-holding-laptop_standing.png");
        message.textContent = "Hi! I'm Jessica and here is why I'm really a good student.";
    } else if (girl.getAttribute("src") === "png/girl-character-holding-laptop_standing.png") {
        girl.setAttribute("src", "png/girl-character-with-browser-tab.png");
        message.textContent = "But before we get started, ask a question and I'll answer it for you! Ask it in your mind though.";
    } else if (girl.getAttribute("src") === "png/girl-character-with-browser-tab.png") {
        girl.setAttribute("src", "png/girl-character-with-thinking-bubble.png");
        message.textContent = "Done? Okay, let me think....thinking....thinking....";
    } else if (girl.getAttribute("src") === "png/girl-character-with-thinking-bubble.png") {
        girl.setAttribute("src", "png/girl-character-explaining-charts.png");
        message.textContent = "Okay, so this is why I'm really a good student. I had a lot to do this semester and my life got really hectic. School, work, extra work, family, all the things that keep a fella... I mean girl... distracted. Only a good student would keep that much on their plate and still persevere.";
    } else if (girl.getAttribute("src") === "png/girl-character-explaining-charts.png") {
        girl.setAttribute("src", "png/girl-character-with-empty-banner.png");
        message.textContent = "Aaaaand that's why I'm really a good student.";
    } else if (girl.getAttribute("src") === "png/girl-character-with-empty-banner.png") {
        girl.setAttribute("src", "png/girl-character-making-heart-shape.png");
        message.textContent = "Adding some peace and love to the world!";
    } else if (girl.getAttribute("src") === "png/girl-character-making-heart-shape.png") {
        girl.setAttribute("src", "png/girl-character-with-baggage-coffee-cup.png");
        message.textContent = "Phew, can't wait till the holidays.";
    } else if (girl.getAttribute("src") === "png/girl-character-with-baggage-coffee-cup.png") {
        girl.setAttribute("src", "png/girl-character-with-hand-up.png");
        message.textContent = "Byeeee! Stay positive.";
    } else if (girl.getAttribute("src") === "png/girl-character-with-hand-up.png") {
        girl.setAttribute("src", "png/girl-character-holding-laptop_sitting.png");
        message.textContent = "*typing noises*";
        instructions.style.display = "none";
    }
}

girl.addEventListener("pointerover", change_position);


 