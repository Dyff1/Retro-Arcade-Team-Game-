//brainstorm how to navigate games.js
//check games genre with if. if genre this return game

const returnGame = () => {
    Object.values(games).forEach((value) => {
        if (value.genre === "platformer"){
            console.log(value.genre)
        } else {
            return;
        }
    })
}

returnGame()