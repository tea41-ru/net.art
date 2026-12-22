const levelGrids = {
    1: document.getElementById("level_one_grid"),
    2: document.getElementById("level_two_grid"),
    3: document.getElementById("level_three_grid")
};
const levelFrogs = {
    1: levelGrids[1].querySelectorAll(".frog"),
    2: levelGrids[2].querySelectorAll(".frog"),
    3: levelGrids[3].querySelectorAll(".frog")
};
const levelInstructions = {
    1: document.getElementById("instructions_lv1"),
    2: document.getElementById("instructions_lv2"),
    3: document.getElementById("instructions_lv3")
};
const stagepass_one = document.getElementById("stagepass_one");
const stagepass_two = document.getElementById("stagepass_two");
const stagepass_three = document.getElementById("stagepass_three");
const game_start = document.getElementById("game_start");
const snake_forwards = document.getElementById("snake_forwards");
const snake_forwards_stage_three = document.getElementById("snake_forwards_stage_three");
const snake_backwards = document.getElementById("snake_backwards");
const countdown = document.getElementById("countdown");
const game_over = document.getElementById("game_over");
const game_pass = document.getElementById("game_pass");

let countdownInterval;
let gameOverSequenceStarted = false;
const sequenceTimeouts = [];

function cancelSequences() {
    sequenceTimeouts.forEach(function(timeoutId) {
        window.clearTimeout(timeoutId);
    });
    sequenceTimeouts.length = 0;
}

function runSequence(steps) {
    cancelSequences();
    let elapsed = 0;

    steps.forEach(function(step) {
        elapsed += step.delay;
        const timeoutId = window.setTimeout(function() {
            if (step.action) {
                step.action();
            }
        }, elapsed);
        sequenceTimeouts.push(timeoutId);
    });
}

game_over.classList.remove("visible", "show-frog_doomed", "show-active_snake", "show-dark_active_snake");
game_pass.classList.remove("visible");

function clearCountdown() {
    window.clearInterval(countdownInterval);
}

function showGameOver(frogCollection) {
    const allFrogsReplaced = Array.from(frogCollection).every(function(frog) {
        return frog.dataset.replaced === "true";
    });

    if (allFrogsReplaced || gameOverSequenceStarted) {
        return;
    }

    gameOverSequenceStarted = true;
    game_over.classList.add("visible");

    runSequence([
        {
            delay: 4000,
            action: function() {
                game_over.classList.add("show-frog_doomed");
            }
        },
        {
            delay: 4000,
            action: function() {
                game_over.classList.remove("show-frog_doomed");
                game_over.classList.add("show-active_snake");
            }
        },
        {
            delay: 4000,
            action: function() {
                game_over.classList.remove("show-active_snake");
                game_over.classList.add("show-dark_active_snake");
            }
        },
        {
            delay: 4000,
            action: function() {
                window.location.reload();
            }
        }
    ]);
}

function showStagePassOne() {
    if (stagepass_one.classList.contains("visible")) {
        return;
    }

    clearCountdown();
    stagepass_one.classList.add("visible");
}

function startCountdown(duration, frogCollection) {
    clearCountdown();
    const endTime = Date.now() + duration * 1000;
    countdown.textContent = "0:" + String(duration).padStart(2, "0");

    countdownInterval = window.setInterval(function() {
        const remainingSeconds = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
        countdown.textContent = "0:" + String(remainingSeconds).padStart(2, "0");

        if (remainingSeconds === 0) {
            clearCountdown();
            showGameOver(frogCollection);
        }
    }, 250);
}

function switchLevel(levelNumber, duration) {
    clearCountdown();
    gameOverSequenceStarted = false;

    Object.keys(levelGrids).forEach(function(number) {
        const isActive = Number(number) === levelNumber;
        levelGrids[number].hidden = !isActive;
        levelGrids[number].setAttribute("aria-hidden", String(!isActive));
        levelInstructions[number].hidden = !isActive;
        levelInstructions[number].setAttribute("aria-hidden", String(!isActive));
    });

    startCountdown(duration, levelFrogs[levelNumber]);
}

window.setTimeout(function() {
    game_start.style.display = "none";
    document.body.classList.remove("game-loading");
    switchLevel(1, 30);
}, 4000);

function replaceFrog(frog, frogCollection, onComplete) {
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

        if (Array.from(frogCollection).every(function(item) {
            return item.dataset.replaced === "true";
        })) {
            onComplete();
        }
    });
}

levelFrogs[1].forEach(function(frog) {
    replaceFrog(frog, levelFrogs[1], showStagePassOne);
});

levelFrogs[2].forEach(function(frog) {
    replaceFrog(frog, levelFrogs[2], function() {
        clearCountdown();
        if (!stagepass_two.classList.contains("visible")) {
            stagepass_two.classList.add("visible");
        }
    });
});

levelFrogs[3].forEach(function(frog) {
    replaceFrog(frog, levelFrogs[3], function() {
        clearCountdown();
        if (!stagepass_three.classList.contains("visible")) {
            stagepass_three.classList.add("visible");
        }
    });
});

snake_forwards.addEventListener("animationend", function(event) {
    if (event.animationName === "snake_forwards-crawl") {
        runSequence([
            { delay: 0, action: function() { stagepass_one.querySelector("h1").textContent = "Well Done!!"; } },
            { delay: 2000, action: function() { stagepass_one.querySelector("h1").textContent = "Level Two!!"; } },
            { delay: 2000, action: function() { stagepass_one.querySelector("h1").textContent = "Some frogs have gone for a dive!!"; } },
            {
                delay: 2000,
                action: function() {
                    stagepass_one.classList.remove("visible");
                    switchLevel(2, 20);
                }
            }
        ]);
    }
});

snake_backwards.addEventListener("animationend", function(event) {
    if (event.animationName === "snake_backwards-crawl") {
        runSequence([
            { delay: 0, action: function() { stagepass_two.querySelector("h1").textContent = "Well Done!!"; } },
            { delay: 2000, action: function() { stagepass_two.querySelector("h1").textContent = "Level Three!!"; } },
            { delay: 2000, action: function() { stagepass_two.querySelector("h1").textContent = "Some frogs have gone to make cuter frogs!! :0"; } },
            {
                delay: 2000,
                action: function() {
                    stagepass_two.classList.remove("visible");
                    switchLevel(3, 10);
                }
            }
        ]);
    }
});

snake_forwards_stage_three.addEventListener("animationend", function(event) {
    if (event.animationName === "snake_forwards-crawl") {
        runSequence([
            { delay: 0, action: function() { stagepass_three.querySelector("h1").textContent = "Well Done!!"; } },
            {
                delay: 2000,
                action: function() {
                    stagepass_three.classList.remove("visible");
                    game_pass.classList.add("visible");
                }
            },
            {
                delay: 12000,
                action: function() {
                    window.location.reload();
                }
            }
        ]);
    }
});
