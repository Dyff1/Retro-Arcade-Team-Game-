//brainstorm how to navigate games.js
//check games genre with if. if genre this return game
let userChoice = "shooter"

const returnGame = () => {
    Object.values(games).forEach((value) => {
        if (value.genre === userChoice){
            returnTitle(value.title)
            returnGenre(value.genre)
            returnYear(value.year)
            returnDeveloper(value.developer)  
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

returnGame()