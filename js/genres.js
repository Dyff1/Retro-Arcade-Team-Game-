/* 
check what page in currently because genres js call into all genres
userchoice is then the genre
*/

const userChoice = document.querySelector("title").textContent.toLowerCase()

const mainContent = document.querySelector("#main-content");

const pageTitle = document.createElement("h2");
pageTitle.id = "page-title";
pageTitle.classList.add("page__title", "center");
pageTitle.textContent = `${userChoice}`;

const pageContent = document.createElement("div");
pageContent.id = "page-content";
pageContent.classList.add("page__content");

mainContent.append(pageTitle, pageContent);

const returnGame = () => {
    Object.values(games).forEach((value) => {
        if (value.genre === userChoice){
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