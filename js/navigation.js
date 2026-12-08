//brainstorm how to navigate games.js
//userchoice could be filter later. if this filter active show these etc.
let userChoice = "platformer"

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
            console.log("NEXT GAME:")          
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
    console.log(year)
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

returnGame()