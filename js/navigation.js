//brainstorm how to navigate games.js
//check games genre with if. if genre this return game

const returnGame = () => {
    Object.values(games).forEach((value) => {
        if (value.genre === "platformer"){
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