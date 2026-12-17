const userChoice = document.querySelector("title").textContent.toLowerCase()

const mainContent = document.querySelector("#main-content");

const buttonTargetA = document.querySelector("#button-a")
const buttonTargetC = document.querySelector("#button-c")

const sliderInput = document.querySelector("#slider-input")
const sliderOutput = document.querySelector("#slider-output-logic")

const pageTitle = document.createElement("h2");
pageTitle.id = "page-title";
pageTitle.classList.add("page__title", "center");
pageTitle.textContent = `${userChoice}`;

const pageContent = document.createElement("div");
pageContent.id = "page-content";
pageContent.classList.add("page__content");

mainContent.append(pageTitle, pageContent);

const welcomeMessage = document.createElement("p");
welcomeMessage.id = "welcome-message";
welcomeMessage.textContent = `Welcome! Pick a ${userChoice} game to read more about it.`;
pageTitle.after(welcomeMessage);

let activeCard = null;

const closeCard = (card) => {
    card.classList.remove("game-card--active");
    card.querySelector(".game-card__details").hidden = true;
    card.querySelector(".game-card__button").setAttribute("aria-expanded", "false");
};

const openCard = (card) => {
    card.classList.add("game-card--active");
    card.querySelector(".game-card__details").hidden = false;
    card.querySelector(".game-card__button").setAttribute("aria-expanded", "true");
};

const toggleCard = (card) => {
    if (activeCard === card) {
        closeCard(card);
        activeCard = null;
        welcomeMessage.hidden = false;
    } else {
        if (activeCard) {
            closeCard(activeCard);
        }
        openCard(card);
        activeCard = card;
        welcomeMessage.hidden = true;
    }
};

const createGameCard = (game) => {
    const card = document.createElement("article");
    card.classList.add("game-card");
    
    const image = document.createElement("img");
    image.classList.add("game-card__image");
    image.src = `../${game.image}`;
    image.alt = game.title;

    const title = document.createElement("h3");
    title.classList.add("game-card__title");

    const titleButton = document.createElement("button");
    titleButton.type = "button";
    titleButton.classList.add("game-card__button");
    titleButton.textContent = game.title;
    titleButton.setAttribute("aria-expanded", "false");
    titleButton.addEventListener("click", () => toggleCard(card));
    title.append(titleButton);

    const details = document.createElement("p");
    details.textContent = `${game.year} - ${game.developer} - ${game.platforms.join(", ")}`;

    const players = document.createElement("p");
    players.textContent = `Players: ${game.maxPlayers} - Multiplayer: ${game.isMultiplayer ? "Yes" : "No"}`;

    const description = document.createElement("p");
    description.textContent = game.description;

    const highscoreTitle = document.createElement("h4");
    highscoreTitle.textContent = "Highscores";

    const highscoreList = document.createElement("ol");
    const sortedScores = [...game.highscores].sort((a, b) => b.score - a.score);

    sortedScores.forEach((highscore) => {
        const item = document.createElement("li");
        item.textContent = `${highscore.player}: ${highscore.score}`;
        highscoreList.append(item);
    });

    if (sortedScores.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No highscores";
        highscoreList.append(item);
    }

    const sequel = document.createElement("p");
    sequel.textContent = `Sequel: ${game.sequel || "None"}`;

    const cardDetails = document.createElement("div");
    cardDetails.classList.add("game-card__details");
    cardDetails.hidden = true;
    cardDetails.append(details, players, description, highscoreTitle, highscoreList, sequel);

    card.append(image, title, cardDetails);
    return card;
};

const returnGame = () => {
    Object.values(games).forEach((value) => {
        if (value.genre === userChoice){
            pageContent.append(createGameCard(value));
            returnTitle(value.title)
            returnGenre(value.genre)
            returnYear(value.year)
            returnDeveloper(value.developer)
            returnPlatforms(value.platforms)
            returnMaxPlayers(value.maxPlayers)
            returnMultiplayer(value.isMultiplayer)
            returnDescription(value.description)
            returnHighscore(value.highscores)
            returnImage(value.image)
            returnSequel(value.sequel)
            console.log("-------------------------")          
        } else {
            return;
        }
    })
}

const returnTitle = (title) => {
    console.log(title)
}

const returnGenre = (genre) => {
    console.log(genre)
}

const returnYear = (year) => {
    console.log(`Release year is ${year}`)
}

const returnDeveloper = (developer) => {
    console.log(developer)
}

const returnPlatforms = (platform) => {
    let platformString = platform.toString()
    console.log(platformString)
}

const returnMaxPlayers = (maxplayer) => {
    console.log(`maxplayer is: ${maxplayer}`)
}

const returnMultiplayer = (multiplayer => {
    if (multiplayer === true) {
        console.log("Game is multiplayer:" + " " + multiplayer)
    } else {
        console.log("Game is not multiplayer:"  + " " + multiplayer)
    }
})

const returnDescription = (description) => {
    console.log(description)
}

const returnHighscore = (highscore) => {
    console.log("Highscores:")
    for(let i = 0; i < highscore.length; i++) {
        console.log(`PLAYER: ${highscore[i].player}, HIGHSCORE: ${highscore[i].score}`)
    }
}

const returnImage = (image) => {
    console.log("returns image in page load, from a file:")
    console.log(image)
}

const returnSequel = (sequel) => {
    console.log(`sequel is: ${sequel}`)
}

returnGame()

buttonTargetA.textContent = "Multiplayer?"
buttonTargetA.addEventListener("click", () => {
    Object.values(games).forEach((value) => {
            if (value.genre === userChoice){
                if (value.isMultiplayer === false) {
                    let articleTargetArray = Array.from(document.querySelectorAll(".game-card__image"))
                    let match = articleTargetArray.find((item) => value.title === item.alt)
                    if (match) {
                        match.parentElement.classList.toggle("hidden-element")
                        console.log(match.parentElement)
                    }
                }
            }
    })
})

sliderOutput.textContent = sliderInput.value;
sliderInput.addEventListener("input", (event) => {
  sliderOutput.textContent = event.target.value;
  Object.values(games).forEach((value) => {
    if (value.genre === userChoice) {
        console.log(`Type of value is: ${typeof(value.highscores[1].score)}`)
        for (let i = 0; i < (value.highscores.length); i++) {
            console.log(i)
            console.log(value.highscores[i].score)
            if (value.highscores[i].score < sliderInput.value) {
                console.log(`${value.highscores[i].score} is lower than ${sliderInput.value}`)
                let articleTargetArray = Array.from(document.querySelectorAll(".game-card__image"))
                let match = articleTargetArray.find((item) => value.title === item.alt)
                if (match) {
                    match.parentElement.classList.toggle("hidden-element")
                    console.log(match.parentElement)
                }
            }
        }
        /* sudo code
        if value under filtered score, do not output scores that are under filtered score
        */
    }
  })
});

buttonTargetC.addEventListener("click", (event) => {
    console.log("test")
})

//down below main conflict
let selectedIndex = -1;

const getGameButtons = () => [...pageContent.querySelectorAll(".game-card__button")];

const markSelected = (button) => {
    pageContent.querySelectorAll(".game-card--selected").forEach((card) => {
        card.classList.remove("game-card--selected");
    });
    button.closest(".game-card").classList.add("game-card--selected");
};

const selectGame = (step) => {
    const buttons = getGameButtons();
    if (buttons.length === 0) {
        return;
    }

    if (selectedIndex === -1) {
        selectedIndex = step > 0 ? 0 : buttons.length - 1;
    } else {
        selectedIndex = (selectedIndex + step + buttons.length) % buttons.length;
    }

    const button = buttons[selectedIndex];
    markSelected(button);
    button.focus({ preventScroll: true });
    button.closest(".game-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
};

const pressSelectedGame = () => {
    if (selectedIndex === -1) {
        selectGame(1);
        return;
    }
    getGameButtons()[selectedIndex].click();
};

pageContent.addEventListener("focusin", (event) => {
    const buttons = getGameButtons();
    const index = buttons.indexOf(event.target);
    if (index !== -1) {
        selectedIndex = index;
        markSelected(event.target);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) {
        return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        selectGame(1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        selectGame(-1);
    } else if (event.key === "Escape" && activeCard) {
        toggleCard(activeCard);
    }
});

const dPad = document.querySelector(".cross__button");

if (dPad) {
    dPad.classList.add("cross__button--on");
    dPad.alt = "D-pad: up and down move between games, the middle opens one";

    dPad.addEventListener("click", (event) => {
        const box = dPad.getBoundingClientRect();
        const x = event.clientX - box.left - box.width / 2;
        const y = event.clientY - box.top - box.height / 2;

        if (Math.abs(x) < box.width / 6 && Math.abs(y) < box.height / 6) {
            pressSelectedGame();
        } else if (Math.abs(y) > Math.abs(x)) {
            selectGame(y > 0 ? 1 : -1);
        } else {
            selectGame(x > 0 ? 1 : -1);
        }
    });
}

