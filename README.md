Eetu
Sydney
Fatima
Maximilian
Henric

Retro-Arcade-Team-Game-
Tech Stack

Use HTML,CSS and vanilla JS only. Using AI is STRICTLY forbidden for any coding for this assignment with the exception of using it in Figma.
Requirement

    All three genres must be used and all the games can't be hardcoded, they must be loaded from the object.

Page Work Strucure

    Every HTML page has its own corresponding .js file, as well as object file.

    Huge Global CSS file and a reference page for all the variables (README?)

How do we work?

    Onsite: Monday & Wednesday

    Remote: rest of the days

    Maximillian will work after work hours

Design

    game console/Gameboy layout

    side-bar will be inside of the "content screen" on left side of page

    Sidebar will pop open when top button is pressed/hovered

    buttons on the side will have filter options

    on page load, there will be a welcome message for each game

    when same page is clicked again, the welcome page should not be repeated

    one game can be active at the same time

    active page on each page

    If the active game is clicked again, it is no longer active and the welcome message is shown again.

Pages

    a home page

    a genre page

    a page about the platformers

    a page about the shooters

    a page about the puzzle games

    a page about your team

Each game consists of:

    a small image of the game (Fatima will create in Figma)

    the title of the game, the release year

    the first 150 characters of the description, followed by "..." (fill free to add a read more button)

    Multiplayer:Yes or Multiplayer:No (built from the Boolean isMultiplayer; do not print true/false)

    the genre the game belongs to, with a link to that genre page

Summary

    On page load, it shows a message about the genre.

    When a game title is clicked, it shows the short summary of the game.

    A "Read more" button is shown after the short summary. Clicking it shows the full summary of the game.

    Clicking the active game again goes back to the genre message. Only one game can be active at a time.

    platforms is shown as a list from top to bottom

    highscores, show only the highest.

    If a game has no high scores (empty array), show the text "No high scores yet".

    If sequel is null, show "No sequel". Otherwise show the sequel's name.

    maxPlayers is shown as e.g. "1 player"/"2 players" (note the singular and plural).

About us

    On bottom of side-bar, link to about us page.

    Cards for each group member, one card at a time

    Information about us into an array

Folder Structure
text

index.html
README.md

gitignore
- .gitignore
  
HTML FOLDER
- platformers.html
- shooters.html
- puzzle.html
- about.html

Styles (CSS)
- style.css

Scripts
- games.js(the data file,unchanged structure)
- home.js
- genre.js(or one file per genre page)
- about.js

Images
- (one imageper game,named like the `image` field,e.g.tetris.jpg)

Version Control
Branches

Branch name should always feature what the branches are made for. e.g. fix/footer, /feature/side-bar etc.
Commentary on commits

Make a short summary of what you've done. 1-3 sentences tops. Reviewers also have to comment with "constructive" feedback, not just "hey dude, nice code."
Merge

When merging, always comment
Merge conflicts (VG)

Merge conflicts are required for VG. We will most likely run into them, but in case we don't – we should create them ourselves at the end of the project.
Workflow

    Nobody commits directly to main!!! (PLEASE BRANCH OUT)

    Every branch goes into main through a Pull Request (PR).
    ... (12 lines left)
