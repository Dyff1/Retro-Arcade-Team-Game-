//brainstorm how to navigate games.js
//check games genre with if. if genre this return game
let userChoice = "shooter"

const returnGame = () => {
    Object.values(games).forEach((value) => {
        if (value.genre === userChoice){
            console.log(value)
            returnTitle(value.title)
        } else {
            return;
        }
    })
}

const returnTitle = (title) => {
    console.log(title)
}

returnGame()