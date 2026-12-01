//get the canvas 
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

//set the canvas size
canvas.width = cols * tileSize;
canvas.height = rows * tileSize;

//get the theme introduction elements
const themeIntro = document.getElementById("themeIntro");
const startThemeBtn = document.getElementById("startThemeBtn");

//get the choice box elements
const choiceTitle = document.getElementById("eventTitle");
const choiceText = document.getElementById("eventText");
const choiceBox = document.getElementById("choiceBox");
const choiceboxCharacter = document.getElementById("characterName");
const choiceContainer = document.getElementById("choiceContainer");

//get the characterBar 
const characterBar = document.getElementById("characterBar");
const characterStatusTemplate = document.getElementById("characterStatusTemplate");

//get the warningBox
const warningBox = document.getElementById("warningBox");
const warningTitle = document.getElementById("warningTitle");
const warningText = document.getElementById("warningText");

//get recovery tips elements
const tipsButton = document.getElementById("tipsButton");
const tipsBox = document.getElementById("tipsBox");
const closeTipsButton = document.getElementById("closeTipsButton");

//get the opening screen element
const enterButton = document.getElementById("enterButton");
const openingScreen = document.getElementById("openingScreen");
const gameScreen = document.getElementById("gameScreen");

//get the epilogue elements
const epilogueScreen = document.getElementById("epilogueScreen");
const epilogueContent = document.getElementById("epilogueContent");

//get the restart button
const playAgainButton = document.getElementById("playAgainButton");

//game start
let gameStarted = false;

//game timer properties
const gameTimer = document.getElementById("gameTimer");
const gameDuration = 3 * 60 * 1000;
let gameStartTime = 0;
let gameEnded = false;
let gamePaused = false;
let pauseStartTime = 0;
let totalPausedTime = 0;

//character interaction
let activeCollisions = new Set();
let selectedTwinkle = null;

//dragging properties
let draggedTwinkle = null;

let dragStartX = 0;
let dragStartY = 0;

let mouseStartX = 0;
let mouseStartY = 0;

let isDragging = false;

//open the recovery tips
tipsButton.addEventListener("click", function () {

    if (gamePaused === true) {
        return;
    }

    tipsBox.style.display = "block";
})

//close the recovery tips
closeTipsButton.addEventListener("click", function () {
    tipsBox.style.display = "none";
})

//5 Twinkle characters with different personalities and properties 
let twinkles = [
    {
        //basic information
        name: "Twinkle A",
        personality: "social",
        color: "orange",

        //emotion properties
        anxiety: 30,
        energy: 85,
        health: 100,

        //movement properties
        x: 100,
        y: 75,
        baseSpeed: 2,
        speedMultiplier: 1,

        //pathfinding properties
        currentCell: null,
        path: [],
        pathIndex: 0,

        //room behavior properties
        state: "walking",
        currentRoom: null,
        targetRoom: null,
        arrivalTime: 0,
        stayDuration: 15000,
        lastEnergyUpdate: 0,

        wanderStopsLeft: 0,

        //daily event properties
        lastDailyEventcheck: 0,
        dailyMessage: "",
        dailyMessageUntil: 0,
        dailyEventType: null,
        dailyAnxietyChange: 0,
        dailyEnergyChange: 0,

        majorEvent: null,

        //coping properties
        majorEventResolved: false,
        copingChoices: [],
        copingHistory: [],
        maladaptiveHistory: [],

        //bad habit feedback properties
        badHabitMessage: "",
        badHabitChanges: "",
        badHabitMessageUntil: 0,

        //avoidance properties 
        avoidanceReboundAt: 0,
        avoidanceStressUntil: 0,
        avoidanceMessage: "",
        avoidanceChanges: "",
        avoidancemessageUntil: 0,

        assistedRecovery: false,

        lastPanicHealthCheck: 0,
        behaviorPausedAt: 0,

        //collision reaction properties
        collisionMessage: "",
        collisionChanges: "",
        collisionmessageUntil: 0,
    },
    {
        //basic information
        name: "Twinkle B",
        personality: "sensitive",
        color: "pink",

        //emotion properties
        anxiety: 40,
        energy: 65,
        health: 100,

        //movement properties
        x: 200,
        y: 150,
        baseSpeed: 1.2,
        speedMultiplier: 1,

        //pathfinding properties
        currentCell: null,
        path: [],
        pathIndex: 0,

        //room behavior properties
        state: "walking",
        currentRoom: null,
        targetRoom: null,
        arrivalTime: 0,
        stayDuration: 15000,
        lastEnergyUpdate: 0,

        wanderStopsLeft: 0,

        //daily event properties
        lastDailyEventcheck: 0,
        dailyMessage: "",
        dailyMessageUntil: 0,
        dailyEventType: null,
        dailyAnxietyChange: 0,
        dailyEnergyChange: 0,

        majorEvent: null,

        //coping properties
        majorEventResolved: false,
        copingChoices: [],
        copingHistory: [],
        maladaptiveHistory: [],

        //bad habit feedback properties
        badHabitMessage: "",
        badHabitChanges: "",
        badHabitMessageUntil: 0,

        //avoidance properties 
        avoidanceReboundAt: 0,
        avoidanceStressUntil: 0,
        avoidanceMessage: "",
        avoidanceChanges: "",
        avoidancemessageUntil: 0,

        lastPanicHealthCheck: 0,
        behaviorPausedAt: 0,

        //collision reaction properties
        collisionMessage: "",
        collisionChanges: "",
        collisionmessageUntil: 0,
    },
    {
        //basic information
        name: "Twinkle C",
        personality: "independent",
        color: "blue",

        //emotion properties
        anxiety: 35,
        energy: 90,
        health: 100,

        //movement properties
        x: 240,
        y: 150,
        baseSpeed: 1.2,
        speedMultiplier: 1,

        //pathfinding properties
        currentCell: null,
        path: [],
        pathIndex: 0,

        //room behavior properties
        state: "walking",
        currentRoom: null,
        targetRoom: null,
        arrivalTime: 0,
        stayDuration: 15000,
        lastEnergyUpdate: 0,

        wanderStopsLeft: 0,

        //daily event properties
        lastDailyEventcheck: 0,
        dailyMessage: "",
        dailyMessageUntil: 0,
        dailyEventType: null,
        dailyAnxietyChange: 0,
        dailyEnergyChange: 0,

        majorEvent: null,

        //coping properties
        majorEventResolved: false,
        copingChoices: [],
        copingHistory: [],
        maladaptiveHistory: [],

        //bad habit feedback properties
        badHabitMessage: "",
        badHabitChanges: "",
        badHabitMessageUntil: 0,

        //avoidance properties 
        avoidanceReboundAt: 0,
        avoidanceStressUntil: 0,
        avoidanceMessage: "",
        avoidanceChanges: "",
        avoidancemessageUntil: 0,

        lastPanicHealthCheck: 0,
        behaviorPausedAt: 0,

        //collision reaction properties
        collisionMessage: "",
        collisionChanges: "",
        collisionmessageUntil: 0,

    },
    {
        //basic information
        name: "Twinkle D",
        personality: "perfectionist",
        color: "black",

        //emotion properties
        anxiety: 45,
        energy: 75,
        health: 100,

        //movement properties
        x: 400,
        y: 150,
        baseSpeed: 1.2,
        speedMultiplier: 1,

        //pathfinding properties
        currentCell: null,
        path: [],
        pathIndex: 0,

        //room behavior properties
        state: "walking",
        currentRoom: null,
        targetRoom: null,
        arrivalTime: 0,
        stayDuration: 15000,
        lastEnergyUpdate: 0,

        wanderStopsLeft: 0,

        //daily event properties
        lastDailyEventcheck: 0,
        dailyMessage: "",
        dailyMessageUntil: 0,
        dailyEventType: null,
        dailyAnxietyChange: 0,
        dailyEnergyChange: 0,

        majorEvent: null,

        //coping properties
        majorEventResolved: false,
        copingChoices: [],
        copingHistory: [],
        maladaptiveHistory: [],

        //bad habit feedback properties
        badHabitMessage: "",
        badHabitChanges: "",
        badHabitMessageUntil: 0,

        //avoidance properties 
        avoidanceReboundAt: 0,
        avoidanceStressUntil: 0,
        avoidanceMessage: "",
        avoidanceChanges: "",
        avoidancemessageUntil: 0,

        lastPanicHealthCheck: 0,
        behaviorPausedAt: 0,

        //collision reaction properties
        collisionMessage: "",
        collisionChanges: "",
        collisionmessageUntil: 0,

    },
    {
        //basic information
        name: "Twinkle E",
        personality: "needs_space",
        color: "red",

        //emotion properties
        anxiety: 20,
        energy: 80,
        health: 100,

        //movement properties
        x: 500,
        y: 150,
        baseSpeed: 1.2,
        speedMultiplier: 1,

        //pathfinding properties
        currentCell: null,
        path: [],
        pathIndex: 0,

        //room behavior properties
        state: "walking",
        currentRoom: null,
        targetRoom: null,
        arrivalTime: 0,
        stayDuration: 15000,
        lastEnergyUpdate: 0,

        wanderStopsLeft: 0,

        //daily event properties
        lastDailyEventcheck: 0,
        dailyMessage: "",
        dailyMessageUntil: 0,
        dailyEventType: null,
        dailyAnxietyChange: 0,
        dailyEnergyChange: 0,

        majorEvent: null,

        //coping properties
        majorEventResolved: false,
        copingChoices: [],
        copingHistory: [],
        maladaptiveHistory: [],

        //bad habit feedback properties
        badHabitMessage: "",
        badHabitChanges: "",
        badHabitMessageUntil: 0,

        //avoidance properties 
        avoidanceReboundAt: 0,
        avoidanceStressUntil: 0,
        avoidanceMessage: "",
        avoidanceChanges: "",
        avoidancemessageUntil: 0,

        lastPanicHealthCheck: 0,
        behaviorPausedAt: 0,

        //collision reaction properties
        collisionMessage: "",
        collisionChanges: "",
        collisionmessageUntil: 0,

    }];

//energy changes per second based on personality and room
const roomEnergyEffects = {
    social: {
        study: -1,
        work: -1,
        social: -1,
        rest: 2
    },
    sensitive: {
        study: -1,
        work: -2,
        social: -1,
        rest: 2
    },
    independent: {
        study: -1,
        work: -1,
        social: -1,
        rest: 2
    },
    perfectionist: {
        study: -2,
        work: -2,
        social: -1,
        rest: 2
    },
    needs_space: {
        study: -1,
        work: -1,
        social: -2,
        rest: 3
    },
}

//wandering probability based on personality
const wanderProbability = {
    social: 0.2,
    sensitive: 0.3,
    independent: 0.4,
    perfectionist: 0.15,
    needs_space: 0.5,
}

const copingEffects = {
    social: {
        problem_focused: { anxiety: -12, energy: -3 },
        emotion_focused: { anxiety: -15, energy: 5 },
        social_support: { anxiety: -20, energy: 10 },
        avoidance: { anxiety: -25, energy: 5 }
    },
    sensitive: {
        problem_focused: { anxiety: -10, energy: -4 },
        emotion_focused: { anxiety: -20, energy: 8 },
        social_support: { anxiety: -15, energy: 5 },
        avoidance: { anxiety: -25, energy: 5 }
    },
    independent: {
        problem_focused: { anxiety: -20, energy: -2 },
        emotion_focused: { anxiety: -15, energy: 5 },
        social_support: { anxiety: -10, energy: -3 },
        avoidance: { anxiety: -25, energy: 5 }
    },
    perfectionist: {
        problem_focused: { anxiety: -18, energy: -5 },
        emotion_focused: { anxiety: -15, energy: 5 },
        social_support: { anxiety: -12, energy: -2 },
        avoidance: { anxiety: -25, energy: 5 }
    },
    needs_space: {
        problem_focused: { anxiety: -15, energy: -3 },
        emotion_focused: { anxiety: -20, energy: 10 },
        social_support: { anxiety: -10, energy: -4 },
        avoidance: { anxiety: -25, energy: 5 }
    },
}

const badHabits = [
    {
        title: "smoking",
        message: "I smoked to cope.",
        energy: -5,
        health: -10
    },
    {
        title: "Excessive Drinking",
        message: "I drank too much",
        energy: -10,
        health: -15
    },
    {
        title: "Emotional Overeating",
        message: "I ate to cope with stress",
        energy: -5,
        health: -5
    }
];

//store the event icons
const eventIcons = {
    major: new Image(),
    hassles: new Image(),
    uplifts: new Image(),
    panic: new Image(),
    recovery: new Image()
};

//get the current game time
function gameNow() {
    if (gamePaused === true) {
        return pauseStartTime - totalPausedTime;
    }

    return Date.now() - totalPausedTime;
}

//pause the game
function pauseGame() {
    if (gamePaused === true) {
        return;
    }
    pauseStartTime = Date.now();
    gamePaused = true;
}

//resume the game
function resumeGame() {
    if (gamePaused === false) {
        return;
    }

    let pausedDuration = Date.now() - pauseStartTime;

    totalPausedTime += pausedDuration;

    //continune the staying timer in normal rooms
    for (let twinkle of twinkles) {
        if (twinkle.state === "staying" && twinkle.currentRoom !== null &&
            twinkle.currentRoom.type !== "rest" && twinkle.behaviorPausedAt === 0) {

            twinkle.arrivalTime -= pausedDuration;

        }
    }

    gamePaused = false;
    pauseStartTime = 0;
}

//load the event icon images
eventIcons.major.src = "./assets/images/icons/major_event.png";
eventIcons.hassles.src = "./assets/images/icons/daily_hassle.png";
eventIcons.uplifts.src = "./assets/images/icons/daily_uplift.png";
eventIcons.panic.src = "./assets/images/icons/panic.png";
eventIcons.recovery.src = "./assets/images/icons/health.png";

//load the speech bubble image
const speechBubble = new Image();
speechBubble.src = "./assets/images/icons/dialogue.png"

let characterImages = [
    "./assets/images/characters/twinkleBlue.png",
    "./assets/images/characters/twinkleGreen.png",
    "./assets/images/characters/twinklePink.png",
    "./assets/images/characters/twinklePurple.png",
    "./assets/images/characters/twinkleYellow.png",
]

for (let twinkle of twinkles) {

    //randomly select a character image
    let randomIndex = Math.floor(Math.random() * characterImages.length);

    //load the selected image
    twinkle.image = new Image();
    twinkle.image.src = characterImages[randomIndex];

    //remove the selected image to avoid duplicated
    characterImages.splice(randomIndex, 1);

    //create the character button
    let button = document.createElement("button");

    //create the character avatar
    let avatar = document.createElement("img");
    avatar.src = twinkle.image.src;
    avatar.className = "characterAvatar";

    //create the character name
    let name = document.createElement("span");
    name.textContent = twinkle.name;
    twinkle.nameLabel = name;

    //add the avatar and name to the button
    button.appendChild(avatar);
    button.appendChild(name);

    //clone the character status template
    let status = characterStatusTemplate.content.firstElementChild.cloneNode(true);

    //add the status to the button
    button.appendChild(status);

    //store the status element
    twinkle.status = status;

    button.addEventListener("click", function () {
        openChoiceBox(twinkle);
    });

    characterBar.appendChild(button);
}

//store the event data loaded from the JSON file
let eventsData = {};

//load the events and coping choices from JSON
fetch("./assets/json/twinkleEventsChoice.json")
    .then(response => response.json())
    .then(data => {
        eventsData = data;
        console.log(eventsData);
    });

let dailyEventsData = {};

fetch("./assets/json/dailyEvents.json")
    .then(response => response.json())
    .then(data => {
        dailyEventsData = data;
        console.log(dailyEventsData);
    });

let personalityReactions = {};

fetch("./asset/json/personalityReactions.json")
    .then(response => response.json())
    .then(data => {
        personalityReactions = data;
        console.log(personalityReactions);
    });

//get the mouse position inside the canvas
function getMousePosition(event) {
    let rect = canvas.getBoundingClientRect();

    let x = (event.clientX - rect.left) * canvas.width / rect.width;

    let y = (event.clientY - rect.top) * canvas.height / rect.height;

    return { x: x, y: y };
}

//select a twinkle
canvas.addEventListener("pointerdown", function (event) {

    if (gameStarted === false || gamePaused === true || event.button !== 0) {
        return;
    }

    if (draggedTwinkle !== null) {
        return;
    }

    let mouse = getMousePosition(event);

    //check each twinkle to see if it was clicked
    for (let twinkle of twinkles) {
        let dx = twinkle.x - mouse.x;
        let dy = twinkle.y - mouse.y;

        let distance = Math.sqrt(dx * dx + dy * dy);

        //select the Twinkle if the mouse is close enough
        if (distance < 50) {

            //store the selected twinkle
            draggedTwinkle = twinkle;

            //save the original character position
            dragStartX = twinkle.x;
            dragStartY = twinkle.y;

            mouseStartX = mouse.x;
            mouseStartY = mouse.y;

            isDragging = false;
            canvas.setPointerCapture(event.pointerId);
            break;
        }
    }

});

//move the select a twinkle
canvas.addEventListener("pointermove", function (event) {
    //stop if no twinkle is selected
    if (draggedTwinkle === null) {
        return;
    }

    //get the current mouse position
    let mouse = getMousePosition(event);

    //calculate how far the mouse has moved
    let dx = mouse.x - mouseStartX;
    let dy = mouse.y - mouseStartY;

    let distance = Math.sqrt(dx * dx + dy * dy);

    //distinguish a normal click from dragging
    if (distance > 15) {
        isDragging = true;
    }

    //update the twinkle's position while dragging
    if (isDragging === true) {

        draggedTwinkle.x = mouse.x;
        draggedTwinkle.y = mouse.y;
    }
});

//release the select a twinkle
canvas.addEventListener("pointerup", function (event) {

    //stop if no twinkle is selected
    if (draggedTwinkle === null) {
        return;
    }

    //get the selected twinkle
    let twinkle = draggedTwinkle;

    //check if the player was dragging
    if (isDragging === true) {

        //get the final mouse position
        let mouse = getMousePosition(event);

        //check if the twinkle was dropped in the rest room
        moveToRestRoom(twinkle, mouse.x, mouse.y);

    } else {
        //a normal click opens the choice box
        openChoiceBox(twinkle);
    }

    draggedTwinkle = null;
    isDragging = false;
});

//cancel dragging if the pointer interaction is interrupted
canvas.addEventListener("pointercancel", function () {

    //check if a twinkle is selected
    if (draggedTwinkle !== null) {

        //return the twinkle to its original position
        draggedTwinkle.x = dragStartX;
        draggedTwinkle.y = dragStartY;

    }

    //reset the dragging properties
    draggedTwinkle = null;
    isDragging = false;
});

//set the avoidance warning box
function showAvoidanceWarning(twinkle, anxietyChange) {

    twinkle.avoidanceMessage =
        " Temporary relief, but the stress returns.";
    twinkle.avoidanceChanges = "Anxiety :" + anxietyChange;

    //display the message for five seconds
    twinkle.avoidancemessageUntil = gameNow() + 5000;
}

//set random starting positions for all twinkles
function initializeTwinkles() {

    //store all possible starting cells
    let availableCells = [];

    //find all corridor cells
    for (let i = 0; i < grid.length; i++) {

        let isRoom = false;

        //check if the cell belongs to a room
        for (let room of mapRooms) {
            if (room.cells.includes(i)) {
                isRoom = true;
                break;
            }
        }

        //only use corridor cell
        if (isRoom === false) {
            availableCells.push(i);
        }
    }

    //assign a random starting cell to each twinkle
    for (let twinkle of twinkles) {

        let randomIndex = Math.floor(Math.random() * availableCells.length);

        let cellIndex = availableCells[randomIndex];

        //store the current cell index
        twinkle.currentCell = cellIndex;

        //get the center position of the cell
        let position = getCellCenter(cellIndex);

        //update the character position
        twinkle.x = position.x;
        twinkle.y = position.y;

        //remove the selected cell to avoid overlapping
        availableCells.splice(randomIndex, 1);
    }
}

//choose a new destination fro the twinkle
function chooseNextRoom(twinkle) {

    //store available rooms
    let availableRooms = [];

    //exclude the current room
    for (let room of mapRooms) {

        if (room !== twinkle.currentRoom) {
            availableRooms.push(room);
        }
    }

    //randomly select a room
    let randomIndex = Math.floor(
        Math.random() * availableRooms.length
    );

    let targetRoom = availableRooms[randomIndex];

    if (twinkle.energy < 10) {

        for (let room of availableRooms) {
            if (room.type === "rest") {
                targetRoom = room;
                break;
            }
        }
    }

    //store the target room
    twinkle.targetRoom = targetRoom;

    //store the occupied destination cells
    let occupiedCells = [];

    //check other twinkle going to or staying in this room
    for (let other of twinkles) {

        if (other !== twinkle && other.targetRoom === targetRoom) {
            let occupiedCell = other.path[other.path.length - 1];

            occupiedCells.push(occupiedCell);
        }
    }

    //store available cell inside the room
    let availableCells = [];

    for (let cell of targetRoom.cells) {

        if (!occupiedCells.includes(cell)) {
            availableCells.push(cell);
        }
    }

    //select a random available cell inside the room
    let cellIndex = Math.floor(
        Math.random() * availableCells.length
    );

    let targetCell = availableCells[cellIndex];

    //generate the shortest path
    twinkle.path = findPath(twinkle.currentCell, targetCell);

    //skip the starting cell
    twinkle.pathIndex = 1;

    //update the character state
    twinkle.state = "walking";
}

//set random corridor cell for wandering
function chooseWanderTarget(twinkle) {

    //store all possible corridor cells
    let availableCells = [];

    //find all corridor cells
    for (let i = 0; i < grid.length; i++) {

        let isRoom = false;

        //check if the cell belongs to a room
        for (let room of mapRooms) {
            if (room.cells.includes(i)) {
                isRoom = true;
                break;
            }
        }

        //only select corridor cell && exclude current cell
        if (isRoom === false && i !== twinkle.currentCell) {

            availableCells.push(i);
        }
    }

    //randomly select a corridor cell
    let randomIndex = Math.floor(Math.random() * availableCells.length);

    let targetCell = availableCells[randomIndex];

    //generate the BFS path
    twinkle.path = findPath(twinkle.currentCell, targetCell);

    //skip the starting cell
    twinkle.pathIndex = 1;

    //update the character state
    twinkle.state = "wandering";

    //clear the room information
    twinkle.currentRoom = null;
    twinkle.targetRoom = null;
}

//start a new wandering activity
function startWandering(twinkle) {

    //randomly choose two or three destinations
    twinkle.wanderStopsLeft = Math.floor(Math.random() * 2) + 2;

    //record the starting time for daily events
    twinkle.lastDailyEventcheck = gameNow();

    //choose the first wandering destination
    chooseWanderTarget(twinkle);

}

//choose the next activity based on energy and personality
function chooseNextActivity(twinkle) {

    //prioritize room navigation when energy is low
    if (twinkle.energy < 10) {
        chooseNextRoom(twinkle);
        return;
    }

    //get the wandering probability
    let probability = wanderProbability[twinkle.personality];

    //randomly choose an activity
    if (Math.random() < probability) {
        startWandering(twinkle);
    } else {
        chooseNextRoom(twinkle);
    }
}

//move a twinkle along its path
function moveTwinkle(twinkle) {

    //stop if there is no path or the destionation is reached
    if (twinkle.pathIndex >= twinkle.path.length) {
        return;
    }

    //get the next cell index from the path
    let targetCell = twinkle.path[twinkle.pathIndex];

    //get the center position of the target cell
    let target = getCellCenter(targetCell);

    //calculate the distanve between the Twinkle and the target
    let dx = target.x - twinkle.x;
    let dy = target.y - twinkle.y;

    let distance = Math.sqrt(dx * dx + dy * dy);

    //calculate movement speed based on anxiety and energy

    let energyMultiplier = 1;

    //reduce movement speed when energy is low
    if (twinkle.energy < 40) {
        energyMultiplier = twinkle.energy / 40;
    }

    let speed = twinkle.baseSpeed * twinkle.speedMultiplier * energyMultiplier * 0.2;

    //stop moving when energy reaches zero
    if (twinkle.energy <= 0) {
        return;
    }

    //check if the twinkle can reach the target in this frame
    if (distance <= speed) {

        //set the exact position of the target
        twinkle.x = target.x;
        twinkle.y = target.y;

        //update the current cell
        twinkle.currentCell = targetCell;

        //move to the next cell in the path
        twinkle.pathIndex++;
    } else {
        //move towards the target
        twinkle.x += (dx / distance) * speed;
        twinkle.y += (dy / distance) * speed;

    }
}

function updateRoomEnergy(twinkle) {

    //get the current time
    let currentTime = Math.min(
        gameNow(),
        twinkle.arrivalTime + twinkle.stayDuration
    );

    //calculate the elapsed seconds
    let elapsedSeconds = Math.floor(
        (currentTime - twinkle.lastEnergyUpdate) / 1000
    );

    //only update once per second
    if (elapsedSeconds < 1) {
        return;
    }

    //get the personality and room type
    let personality = twinkle.personality;
    let roomType = twinkle.currentRoom.type;

    //get the energy change
    let energyChange = roomEnergyEffects[personality][roomType];

    //update the energy value
    twinkle.energy += energyChange * elapsedSeconds;

    //reduce anxiety in the rest room
    if (roomType === "rest" && twinkle.anxiety > 30) {
        let recoveryRate = 0.5;

        //faster recovery with player assistance
        if (twinkle.assistedRecovery === true) {
            recoveryRate = 2;
        }

        //reduce anxiety to a minimum of 30
        twinkle.anxiety = Math.max(30, twinkle.anxiety - recoveryRate * elapsedSeconds);
    };

    if (roomType === "rest") {
        let healthRecoveryRate = 1;

        if (twinkle.assistedRecovery === true) {
            healthRecoveryRate = 2;
        }

        twinkle.health = Math.min(100, twinkle.health + healthRecoveryRate * elapsedSeconds);
    };

    //keep all values between 0 and 100
    twinkle.energy = Math.max(0, Math.min(100, twinkle.energy));
    twinkle.anxiety = Math.max(0, Math.min(100, twinkle.anxiety));

    //update the recorded time
    twinkle.lastEnergyUpdate += elapsedSeconds * 1000;
}

//update delayed avoidance effects
function updateAvoidanceEffects(twinkle) {
    let currentTime = gameNow();

    //check if the anxiety rebound is due 
    if (twinkle.avoidanceReboundAt > 0 && currentTime >= twinkle.avoidanceReboundAt) {

        // Record the previous anxiety
        let previousAnxiety = twinkle.anxiety;

        // Increase anxiety
        twinkle.anxiety = Math.min(100, twinkle.anxiety + 20);

        // Calculate the actual anxiety change
        let anxietyChange = twinkle.anxiety - previousAnxiety;

        // Display the warning
        showAvoidanceWarning(twinkle, anxietyChange);

        // Clear the rebound timer
        twinkle.avoidanceReboundAt = 0;
    }

    //clear expired stress vulnerability
    if (currentTime >= twinkle.avoidanceStressUntil) {
        twinkle.avoidanceStressUntil = 0;
    }


}

//apply stress based on the energy level
function applyStress(twinkle, amount) {

    let multiplier = 1;

    //energy-based stress multiplier
    if (twinkle.energy < 20) {
        multiplier = 1.5;
    } else if (twinkle.energy < 40) {
        multiplier = 1.3;
    } else if (twinkle.energy < 70) {
        multiplier = 1.1;
    }

    //check the delayed effect of avoidance
    if (gameNow() < twinkle.avoidanceStressUntil) {
        multiplier = 2;

        //only affect the next major stress event
        twinkle.avoidanceStressUntil = 0;
    }
    //calculate the actual stress
    let stress = Math.round(amount * multiplier) * 0.65;

    //update anxiety
    twinkle.anxiety = Math.min(
        100, twinkle.anxiety + stress
    );
}

//randomly trgger daily events during wandering
function updateDailyEvents(twinkle) {

    //make sure the JSON data is loaded
    if (!dailyEventsData.hassles || !dailyEventsData.uplifts) {
        return;
    }

    //get the current time
    let currentTime = gameNow();

    //check once every five seconds
    if (currentTime - twinkle.lastDailyEventcheck < 5000) {
        return;
    }

    //update the recorded time
    twinkle.lastDailyEventcheck = currentTime;

    //generate a random number
    let randomNumber = Math.random();

    let eventType;

    //20% = hassless 20% = uplifts 60% = no event
    if (randomNumber < 0.2) {

        eventType = "hassles";

    } else if (randomNumber < 0.4) {

        eventType = "uplifts";

    } else {

        return;
    }

    //get the event list
    let eventList = dailyEventsData[eventType];

    //randomly select an event
    let randomIndex = Math.floor(
        Math.random() * eventList.length
    );

    let dailyEvent = eventList[randomIndex];

    //record the previous values
    let previousAnxiety = twinkle.anxiety;
    let previousEnergy = twinkle.energy;

    //update anxiety and energy
    twinkle.anxiety += dailyEvent.anxietyChange;
    twinkle.energy += dailyEvent.energyChange;

    //keep all values between 0 and 100
    twinkle.energy = Math.max(0, Math.min(100, twinkle.energy));
    twinkle.anxiety = Math.max(0, Math.min(100, twinkle.anxiety));

    //revord the actual changes
    twinkle.dailyAnxietyChange = twinkle.anxiety - previousAnxiety;
    twinkle.dailyEnergyChange = twinkle.energy - previousEnergy;

    //store the event message
    twinkle.dailyMessage = dailyEvent.text;
    twinkle.dailyEventType = eventType;

    //display the message for three second
    twinkle.dailyMessageUntil = currentTime + 5000;

    //restart the event timer after the pause
    twinkle.lastDailyEventcheck = twinkle.dailyMessageUntil;


}

//trigger a major stress event
function triggerMajorEvent(twinkle) {

    //get the current room type
    let roomType = twinkle.currentRoom.type;

    //no major stress events in the rest room
    if (roomType === "rest") {
        return;
    }

    //prevent repeated everts during the same stay
    if (twinkle.majorEvent !== null) {
        return;
    }

    //get the event list from json
    let eventList = eventsData[roomType];

    //make sure the event data is avilable
    if (!eventList || eventList.length === 0) {
        return;
    }

    //randomly select an event
    let randomIndex = Math.floor(Math.random() * eventList.length);

    let event = eventList[randomIndex];

    //store the current event
    twinkle.majorEvent = event;

    //apply anxiety changes
    applyStress(twinkle, event.anxietyChange);

    //apply energy changes
    twinkle.energy = Math.max(0, Math.min(100, twinkle.energy + event.energyChange));
}

function checkBadHabits(twinkle) {

    //check if the major event is unresolved
    if (twinkle.majorEvent === null || twinkle.majorEventResolved === true) {
        return;
    }

    //check anxiety level
    if (twinkle.anxiety <= 50 || twinkle.anxiety >= 80) {
        return;
    }

    //set probaility based on anxiety
    let probability = 0.2;

    if (twinkle.anxiety >= 70) {
        probability = 0.6;
    } else if (twinkle.anxiety >= 50) {
        probability = 0.4;
    } else if (twinkle.anxiety >= 30) {
        probability = 0.2;
    }

    //randomly check if a bad habit occurs
    if (Math.random() >= probability) {
        return;
    }

    //random select a bad habit
    let randomIndex = Math.floor(Math.random() * badHabits.length);

    let habit = badHabits[randomIndex];

    //record the previous values
    let previousHealth = twinkle.health;
    let previousEnergy = twinkle.energy;

    //apply negative effects
    twinkle.energy = Math.max(0, twinkle.energy + habit.energy);
    twinkle.health = Math.max(0, twinkle.health + habit.health);

    //calculate the actual changes
    let healthChange = twinkle.health - previousHealth;
    let energyChange = twinkle.energy - previousEnergy;

    twinkle.badHabitMessage = habit.message;
    twinkle.badHabitChanges = "Energy " + energyChange + " | Health " + healthChange;

    //display the message for five seconds
    twinkle.badHabitMessageUntil = gameNow() + 5000;

    //record the bad habit
    twinkle.maladaptiveHistory.push({
        eventTitle: twinkle.majorEvent.title,
        behavior: habit.title,
        time: gameNow()
    });

    console.log(twinkle.name, habit.title);
}

//update health during panic
function updatePanic(twinkle) {

    //check if the twinkle is resting
    let isResting =
        twinkle.state === "staying" &&
        twinkle.currentRoom !== null &&
        twinkle.currentRoom.type === "rest";

    //stop health loos when anxiety -- or the twinkle rests
    if (twinkle.anxiety < 80 || isResting === true) {
        twinkle.lastPanicHealthCheck = 0;
        return;
    }

    //get the current time
    let currentTime = gameNow();

    //record the staring time of panic
    if (twinkle.lastPanicHealthCheck === 0) {
        twinkle.lastPanicHealthCheck = currentTime;
        return;
    }

    //reduce health every five seconds
    if (currentTime - twinkle.lastPanicHealthCheck >= 5000) {
        twinkle.health = Math.max(0, twinkle.health - 5);

        //update the recorded time
        twinkle.lastPanicHealthCheck = currentTime;

        console.log(twinkle.name + 'is panicking');
    }



}


//update the room behavior of each twinkle
function updateRoomBehavior(twinkle) {

    //pause autonomous behavior while selected
    if (twinkle === draggedTwinkle) {
        return;
    }
    //check if the twinkle is resting
    let isResting =
        twinkle.state === "staying" &&
        twinkle.currentRoom !== null &&
        twinkle.currentRoom.type === "rest";

    //stop acticites during panic or exhaustion
    if ((twinkle.energy <= 0 || twinkle.anxiety >= 80) && isResting === false) {

        //record when the activity is paused
        if (twinkle.behaviorPausedAt === 0) {
            twinkle.behaviorPausedAt = gameNow();
        }

        return;
    }

    //resume the previous activity
    if (twinkle.behaviorPausedAt > 0) {
        let pausedDuration = gameNow() - twinkle.behaviorPausedAt;

        //pause the room activity timer
        if (twinkle.state === "staying") {
            twinkle.arrivalTime += pausedDuration;
            twinkle.lastEnergyUpdate += pausedDuration;
        }

        //rest the pause time
        twinkle.behaviorPausedAt = 0;
    }

    //check if the twinkle is walking
    if (twinkle.state === "walking") {

        //move along the bfs path
        moveTwinkle(twinkle);

        //check if the destination is reached
        if (twinkle.path.length > 0 && twinkle.pathIndex >= twinkle.path.length) {
            //update the current room 
            twinkle.currentRoom = twinkle.targetRoom;
            //change the character state
            twinkle.state = "staying";
            //set the room staying duration
            if (twinkle.currentRoom.type === "rest") {
                twinkle.stayDuration = 15000;
            } else {
                twinkle.stayDuration = 12000;
            }
            //record the arrvial time
            twinkle.arrivalTime = gameNow();
            //initialize the energy update time
            twinkle.lastEnergyUpdate = twinkle.arrivalTime;
        }

    } else if (twinkle.state === "staying") {

        //trigger a major stress event
        triggerMajorEvent(twinkle);

        //update energy during the stay
        updateRoomEnergy(twinkle);

        //calculate how long the twinkle has stayed
        let elapsedTime = gameNow() - twinkle.arrivalTime;

        //check if the staying time is completed
        if (elapsedTime >= twinkle.stayDuration || twinkle.majorEventResolved === true) {

            //check bad habits befor leaving the room
            checkBadHabits(twinkle);

            //close the choice box if the event was not resolved
            if (selectedTwinkle === twinkle) {

                choiceBox.style.display = "none";
                selectedTwinkle = null;
            }

            //reset the major event
            twinkle.majorEvent = null;
            twinkle.majorEventResolved = false;
            twinkle.copingChoices = [];

            //reset player-assisted recovery
            twinkle.assistedRecovery = false;

            //choose the next destination
            chooseNextActivity(twinkle);
        }
    } else if (twinkle.state === "wandering") {

        //check for random daily events
        updateDailyEvents(twinkle);

        //pause movement while displaying the event
        if (gameNow() < twinkle.dailyMessageUntil) {
            return;
        }

        //continue moving after the event
        moveTwinkle(twinkle);


        //check if the wandering destination is reached
        if (twinkle.path.length > 0 && twinkle.pathIndex >= twinkle.path.length) {

            //complete one wandering destination
            twinkle.wanderStopsLeft--;

            //check if there are more destinations
            if (twinkle.wanderStopsLeft > 0) {
                chooseWanderTarget(twinkle);

            } else {
                //finish wandering and go to a room
                chooseNextRoom(twinkle);
            }
        }
    }

}

//update the character status card
function updateCharacterStatus(twinkle) {
    //update the diplayed character name
    twinkle.nameLabel.textContent = getTwinkleDisplayNmae(twinkle);

    // update the displayed values
    twinkle.status.querySelector(".anxietyValue").textContent = Math.round(twinkle.anxiety);
    twinkle.status.querySelector(".energyValue").textContent = twinkle.energy;
    twinkle.status.querySelector(".healthValue").textContent = twinkle.health;

    //update the bar width
    twinkle.status.querySelector(".anxietyBar").style.width = twinkle.anxiety + "%";
    twinkle.status.querySelector(".energyBar").style.width = twinkle.energy + "%";
    twinkle.status.querySelector(".healthBar").style.width = twinkle.health + "%";
}

//place the recovery tips book inside the rest room
function positionTipsBook() {
    for (let room of mapRooms) {
        if (room.type === "rest") {
            let x = room.col + room.width - 0.4;
            let y = room.row + room.height - 0.4;
            tipsButton.style.left = (x / cols * 100) + "%";
            tipsButton.style.top = (y / rows * 100) + "%";
        }
    }
}

//update the remaining game time
function updateGameTimer() {
    //only update the timer during the game
    if (gameStarted === false || gameEnded === true) {
        return;
    }

    //calculated the elapsed time
    let elapsedTime = gameNow() - gameStartTime;

    //calculated the remaining time
    let remainningTime = Math.max(0, gameDuration - elapsedTime);

    //convert millisec into sec
    let totalSecounds = Math.ceil(remainningTime / 1000);

    //calculate mimutes and sec
    let minutes = Math.floor(totalSecounds / 60);

    let seconds = totalSecounds % 60;

    //format the display time
    gameTimer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    //end the game when time runs out
    if (remainningTime <= 0) {
        endGame();
    }

}

//end the game
function endGame() {

    if (gameEnded === true) {
        return;
    }

    //stop all game activities
    gameStarted = false;
    gameEnded = true;

    //reset dragging properties
    if (draggedTwinkle !== null) {
        draggedTwinkle.x = dragStartX;
        draggedTwinkle.y = dragStartY;
    }

    draggedTwinkle = null;
    isDragging = false;

    //close all popup boxes
    choiceBox.style.display = "none";
    warningBox.style.display = "none";
    tipsBox.style.display = "none";

    selectedTwinkle = null;

    //display the final result
    showEpilogue();
}

//find the most frequently used coping strategy
function getMostUsedCoping(twinkle) {

    let copingCounts = {
        problem_focused: 0,
        emotion_focused: 0,
        social_support: 0,
        avoidance: 0
    };

    //count each coping strategy
    for (let record of twinkle.copingHistory) {

        copingCounts[record.copingType]++;
    }

    let mostUsed = null;
    let hightestCount = 0;

    //find the strategy with the highest count
    for (let type in copingCounts) {
        if (copingCounts[type] > hightestCount) {

            hightestCount = copingCounts[type];
            mostUsed = type;
        }

    }

    return mostUsed;

}

//generate the final story of each twinkle
function generateEpilogue(twinkle) {

    let story = "";

    //describe the character's personality
    if (twinkle.personality === "social") {

        story += "Connection with others is important to this Twinkle. ";

    } else if (twinkle.personality === "sensitive") {

        story += "This Twinkle is sensitive to the world around them. ";

    } else if (twinkle.personality === "independent") {

        story += "This Twinkle prefers to face challenges independently. ";

    } else if (twinkle.personality === "perfectionist") {

        story += "This Twinkle often sets high expectations for themselves. ";

    } else if (twinkle.personality === "needs_space") {

        story += "This Twinkle values personal space and quiet moments. ";

    }

    //get the most frequently used coping strategy
    let mostUsed = getMostUsedCoping(twinkle);

    //describe the coping experience
    if (mostUsed === "problem_focused") {

        story += "They often tried to solve their problems directly. ";

    } else if (mostUsed === "emotion_focused") {

        story += "They often tried to manage their emotions. ";

    } else if (mostUsed === "social_support") {

        story += "They often received support from others. ";

    } else if (mostUsed === "avoidance") {

        story += "They often avoided stressful situations, finding temporary relief but leaving problems unresolved. ";

    } else {

        story += "They faced the challenges of the day without guided coping support. ";

    }

    //describe unhealthy coping behaviors
    if (twinkle.maladaptiveHistory.length > 0) {

        story += "They sometimes turned to unhealthy habits, which affected their well-being. ";

    }

    //describe the final anxiety level
    if (twinkle.anxiety >= 80) {

        story += "At the end of the day, they still felt overwhelmed. ";

    } else if (twinkle.anxiety > 50) {

        story += "Some stress remained unresolved. ";

    } else {

        story += "They ended the day in a calmer emotional state. ";

    }

    //describe the final energy level
    if (twinkle.energy < 20) {

        story += "They needed more time to rest and recover. ";

    }

    //describe the final health level
    if (twinkle.health < 50) {

        story += "Their physical well-being also needed attention. ";

    }

    return story;

}

//display the epilogue screen
function showEpilogue() {

    //hide the game screen
    gameScreen.style.display = 'none';

    //show the epilogue screen
    epilogueScreen.style.display = "block";

    //clear the previous content
    epilogueContent.innerHTML = "";

    //create a final story for each twinkle
    for (let twinkle of twinkles) {

        //create the character card
        let card = document.createElement("div");
        card.className = "epilogueCard";

        //create the character image
        let image = document.createElement("img");
        image.src = twinkle.image.src;

        //create the character name
        let name = document.createElement("h2");
        name.textContent = twinkle.name;

        //display the personality
        let personality = document.createElement("p");
        personality.textContent = twinkle.personality.replace("_", " ");

        //generate the final story
        let story = document.createElement("p");
        story.textContent = generateEpilogue(twinkle);

        //display the final status
        let status = document.createElement("p");

        status.textContent = "Anxiety:" + Math.round(twinkle.anxiety) +
            "| Energy:" + Math.round(twinkle.energy) +
            "| Health:" + Math.round(twinkle.health);

        card.append(image);
        card.append(name);
        card.append(personality);
        card.append(story);
        card.append(status);

        //add the card to the epilogue screen
        epilogueContent.appendChild(card);
    }

}

//draw an icon above the twinkle
function drawTwinkleIcon(twinkle, image) {
    let iconSize = 45;

    //check if the image is loaded
    if (image.complete && image.naturalWidth > 0) {
        ctx.drawImage(image, twinkle.x + 25, twinkle.y - 65, iconSize, iconSize);

    }
};

//display a speech bubble
function drawSpeechBubble(twinkle, message, changes) {
    let width = 300;
    let height = 145;

    //position above the character
    let x = twinkle.x - width / 2;
    let y = twinkle.y - height - 40;

    //keep the bubble inside the canvas
    x = Math.max(0, Math.min(x, canvas.width - width));
    y = Math.max(0, y);

    //dtaw the bubble image
    if (speechBubble.complete && speechBubble.naturalWidth > 0) {
        ctx.drawImage(
            speechBubble,
            53, 240, 1340, 648,
            x, y, width, height
        )

        ctx.save();

        //display the message
        ctx.fillStyle = "#594637";
        ctx.font = "20px 'Geist Pixel' ";
        ctx.textAlign = "center";


        ctx.fillText(message, x + width / 2, y + 55, width - 40);

        //display anxiety and energy changes
        ctx.font = "18px 'Geist Pixel' ";
        ctx.fillText(changes, x + width / 2, y + 90, width - 40);

        ctx.restore();
    }
}

//get the display character name
function getTwinkleDisplayNmae(twinkle) {
    //calculate the remaining game time
    let remainningTime = gameDuration - (gameNow() - gameStartTime);

    //reveal personality in the last 90 seconds
    if (gameStarted === true && remainningTime <= 60000) {
        let personalityName = {
            social: "Social",
            sensitive: " Sensitive",
            independent: "Independent",
            perfectionist: "Perfectionist",
            needs_space: "Needs Space"
        }

        return personalityName[twinkle.personality];
    }

    //display the original name
    return twinkle.name;
}

function drawTwinkleNameTag(twinkle) {
    let name = getTwinkleDisplayNmae(twinkle);

    ctx.save();

    ctx.font = '16px "Geist Pixel"';

    let textWidth = ctx.measureText(name).width;
    let paddingX = 22;
    let boxWidth = textWidth + paddingX * 2;
    let boxHeight = 30;

    let boxX = twinkle.x - boxWidth / 2;
    let boxY = twinkle.y + 42;

    //draw the name label
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 6);
    ctx.fill();

    //draw the name
    ctx.fillStyle = "#fffaf0";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(name, twinkle.x, boxY + boxHeight / 2);

    ctx.restore();
}

//apply personality-based collision reactions
function applyCollisionReaction(twinkle) {
    let previousAnxiety = twinkle.anxiety;

    if (twinkle.personality === "needs_space") {
        twinkle.anxiety = Math.min(100, twinkle.anxiety + 5);

        twinkle.collisionMessage = "Oh no! I don't like being touched!";
    } else if (twinkle.personality === "social") {
        twinkle.anxiety = Math.max(0, twinkle.anxiety - 1);

        twinkle.collisionMessage = "Do you want to be friends";

    } else {
        return;
    }

    //revord the actual anxiety change
    let change = twinkle.anxiety - previousAnxiety;

    twinkle.collisionChanges = "Anxiety" + (change > 0 ? "+" : "") + change;

    //display the message for three sconds
    twinkle.collisionmessageUntil = gameNow() + 3000;
}

function animate() {


    // update the game timer
    updateGameTimer();

    //stop the animation when the game ends
    if (gameEnded === true) {
        return;
    }

    //clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // draw the rooms on top of the map
    drawMap(ctx);
    drawRooms(ctx);


    //loop through each Twinkle
    for (let twinkle of twinkles) {

        if (gameStarted === true && gamePaused === false) {
            //check delayed avoidance effects
            updateAvoidanceEffects(twinkle);

            //update paninc effects
            updatePanic(twinkle);

            // Change speed based on anxiety
            twinkle.speedMultiplier = 0.65 + twinkle.anxiety * 0.4

            //temporary spped boost after collision
            if (twinkle.personality === "need_space" && DataTransfer.now() < twinkle.collisionmessageUntil) {
                twinkle.speedMultiplier *= 1.6
            }

            //update the movement and room behavior
            updateRoomBehavior(twinkle);
        }


        //draw the character image
        let size = 90;

        if (twinkle.image.complete && twinkle.image.naturalWidth > 0) {
            ctx.drawImage(twinkle.image, twinkle.x - size / 2, twinkle.y - size / 2, size, size);
        }

        //display the character name
        drawTwinkleNameTag(twinkle);

        //check if the twinkle is resting
        let isResting =
            twinkle.state === "staying" &&
            twinkle.currentRoom !== null &&
            twinkle.currentRoom.type === "rest";


        //calculate the remaining daily event time
        let dailyTime = twinkle.dailyMessageUntil - gameNow();

        //always display exhaustin
        if (twinkle.energy < 20 && isResting === false) {
            drawSpeechBubble(twinkle, "I'm exhausted...",
                "Take me to the rest room."
            );
        }
        else if (gameNow() < twinkle.badHabitMessageUntil) {
            drawSpeechBubble(twinkle, twinkle.badHabitMessage, twinkle.badHabitChanges);
        }
        //display the avoidance rebound speech bubble
        else if (gameNow() < twinkle.avoidancemessageUntil) {

            drawSpeechBubble(twinkle, twinkle.avoidanceMessage, twinkle.avoidanceChanges);
        }

        //display the daily event icon for two seconds
        else if (dailyTime > 3000) {
            let icon = eventIcons[twinkle.dailyEventType];

            if (icon) {
                drawTwinkleIcon(twinkle, icon);
            }
        }

        //display the daily event speech bubble
        else if (dailyTime > 0) {
            let a = twinkle.dailyAnxietyChange;
            let b = twinkle.dailyEnergyChange;

            let changes = "Anxiety" + (a > 0 ? "+" : "") + a +
                "| Energy" + (b > 0 ? "+" : "") + b;

            drawSpeechBubble(twinkle, twinkle.dailyMessage, changes)
        }

        //display the collision speech bubble
        else if (dailyTime <= 0 && gameNow() < twinkle.collisionmessageUntil) {
            drawSpeechBubble(twinkle, twinkle.collisionMessage, twinkle.collisionChanges);
        }

        //display the recovery icon
        else if (isResting === true) {
            drawTwinkleIcon(twinkle, eventIcons.recovery);
        }

        //display the panic icon
        else if (twinkle.anxiety >= 80) {
            drawTwinkleIcon(twinkle, eventIcons.panic);
        }

        //display the exhausted message
        else if (twinkle.energy <= 20) {
            drawSpeechBubble(
                twinkle, "I'm exhausted...",
                "Take me to the rest room."
            )
        }

        //display the blinking major event icon
        else if (twinkle.majorEvent !== null && twinkle.majorEventResolved === false) {

            //make the icon blink every half second
            if (Math.floor(gameNow() / 500) % 2 === 0) {
                drawTwinkleIcon(twinkle, eventIcons.major);
            }
        }

        //update the character status card
        updateCharacterStatus(twinkle);
    }

    //only check collisions after the game starts
    if (gameStarted === true && gamePaused === false) {


        //compare every pair of Twinkles
        for (let i = 0; i < twinkles.length; i++) {

            for (let j = i + 1; j < twinkles.length; j++) {

                //get the two Twinkles being compared
                let twinkleX = twinkles[i]
                let twinkleY = twinkles[j]

                if (twinkleX === draggedTwinkle || twinkleY === draggedTwinkle) {
                    continue;
                }

                //Calculate the horizontal and vertical distance
                let dx = twinkleX.x - twinkleY.x
                let dy = twinkleX.y - twinkleY.y

                //calculate the distance between the two Twinkles
                let distance = Math.sqrt(dx * dx + dy * dy)

                // record collision pair 
                let collisionKey = i + "-" + j;

                //check if eighre character is inside a room
                let inRoomX = mapRooms.some(room => room.cells.includes(twinkleX.currentCell));
                let inRoomY = mapRooms.some(room => room.cells.includes(twinkleY.currentCell));

                if (inRoomX || inRoomY) {
                    activeCollisions.delete(collisionKey);
                    continue;
                }

                //if collision
                if (distance < 60) {

                    // if the two characters are not in the record
                    if (!activeCollisions.has(collisionKey)) {

                        //apply collision reactions
                        applyCollisionReaction(twinkleX);
                        applyCollisionReaction(twinkleY);

                        //adding the record
                        activeCollisions.add(collisionKey);
                    }

                } else {

                    // delete the record
                    activeCollisions.delete(collisionKey);
                }

            }
        }
        // console.log(twinkles[4].anxiety);
    }

    //call requestAnimationFrame
    requestAnimationFrame(animate)

}

//generate one choice from each coping strategy
function generateCopingChoices(event) {

    let choices = [];

    //go through each coping type
    for (let copingType in event.choices) {

        //get the list of choices
        let choiceList = event.choices[copingType];

        //randomly select one choice
        let randomIndex = Math.floor(Math.random() * choiceList.length);

        //store the choice text and its coping type
        choices.push({
            type: copingType,
            text: choiceList[randomIndex]
        });
    }

    //shuffle the order of the choices
    for (let i = choices.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        [choices[i], choices[j]] = [choices[j], choices[i]]
    }

    return choices;
}

function openChoiceBox(twinkle) {

    //stop the animation when the game ends
    if (gameStarted === false || gameEnded === true || gamePaused === true) {
        return;
    }

    //only select characters with an active event
    if (twinkle.majorEvent === null || twinkle.majorEventResolved === true) {
        return;
    }

    //make sure the reaction data is loaded
    if (!personalityReactions[twinkle.personality]) {
        return;
    }

    let currentEvent = twinkle.majorEvent


    //store the selected Twinkle and display itsname
    selectedTwinkle = twinkle;
    choiceboxCharacter.textContent = selectedTwinkle.name;

    //display the event tittle and description
    choiceTitle.textContent = currentEvent.title;
    choiceText.textContent = currentEvent.text;

    //generate choices only once per event
    if (twinkle.copingChoices.length === 0) {
        twinkle.copingChoices = generateCopingChoices(currentEvent);
    }

    //clear the previous choice buttons
    choiceContainer.innerHTML = "";

    //create a button for each coping choice
    for (let choice of twinkle.copingChoices) {

        let button = document.createElement("button");

        //display the choice text on the button
        button.textContent = choice.text;

        button.addEventListener("click", function () {

            applyCopingChoice(twinkle, choice);

        });

        //add button
        choiceContainer.appendChild(button);

    }

    choiceBox.style.display = "block";
    pauseGame();

}

//apply the selected coping strategy
function applyCopingChoice(twinkle, choice) {

    //prevent repeated choices
    if (twinkle.majorEvent === null || twinkle.majorEventResolved === true || selectedTwinkle !== twinkle) {
        return;
    }

    //get personality and coping type
    let personality = twinkle.personality;
    let copingType = choice.type;

    //get the matching effects
    let effect = copingEffects[personality][copingType];

    //record the previous values
    let previousAnxiety = twinkle.anxiety;
    let previousEnergy = twinkle.energy;

    //update anxiety and energy 
    twinkle.energy = Math.max(0, Math.min(100, twinkle.energy + effect.energy));
    twinkle.anxiety = Math.max(0, Math.min(100, twinkle.anxiety + effect.anxiety));

    //calculate the actual changes
    let anxietyChange = twinkle.anxiety - previousAnxiety;
    let energyChange = twinkle.energy - previousEnergy;

    //get the personlity reaction
    let reaction = personalityReactions[personality][copingType];

    //save the choice history 
    twinkle.copingHistory.push({
        eventId: twinkle.majorEvent.id,
        eventTitle: twinkle.majorEvent.title,
        copingType: copingType,
        choiceText: choice.text,
        anxietyChange: anxietyChange,
        energyChange: energyChange
    });

    //set delayed effects for avoidance
    if (copingType === "avoidance") {
        let currentTime = gameNow();

        //schedule.anxiety rebound after 30 seconds
        if (twinkle.avoidanceReboundAt === 0) {
            twinkle.avoidanceReboundAt = currentTime + 30000;
        }

        //increase vulnerability to the next major stress event
        if (twinkle.avoidanceStressUntil <= currentTime) {
            twinkle.avoidanceStressUntil = currentTime + 60000;
        }
    }

    //mark the event as resolved
    twinkle.majorEventResolved = true;

    //display the reaction 
    choiceTitle.textContent = "reaction";
    choiceText.textContent = reaction;

    //remove the coping buttons
    choiceContainer.innerHTML = "";

    //display the actual changes
    let result = document.createElement("p");

    result.textContent = "Anxiety:" + anxietyChange + "| Energy:" + (energyChange > 0 ? "+" : "") + energyChange;

    choiceContainer.appendChild(result);

    //createe a continue button
    let continueButton = document.createElement("button");

    continueButton.textContent = "Continue";

    continueButton.addEventListener("click", function () {

        choiceBox.style.display = "none";
        resumeGame();
    });

    //add button
    choiceContainer.appendChild(continueButton);

    // clear the selected character
    selectedTwinkle = null;
}

//move a twinkle into the rest room
function moveToRestRoom(twinkle, mouseX, mouseY) {

    if (twinkle.energy >= 20 && twinkle.anxiety < 80) {
        //return the twinkle to its original postion
        twinkle.x = dragStartX;
        twinkle.y = dragStartY;
        return;
    }
    //convert mouse position into grid coordinate
    let col = Math.floor(mouseX / tileSize);
    let row = Math.floor(mouseY / tileSize);

    let cellIndex = row * cols + col;

    let restRoom = mapRooms.find(room => room.type === "rest");

    //check if the drop position is valid
    if (col < 0 || col >= cols ||
        row < 0 || row >= rows ||
        !restRoom || !restRoom.cells.includes(cellIndex)) {
        twinkle.x = dragStartX;
        twinkle.y = dragStartY;
        return;
    }

    //do not restart an existing rest activty
    if (twinkle.state === "staying" && twinkle.currentRoom === restRoom) {
        twinkle.x = dragStartX;
        twinkle.y = dragStartY;
        return;
    }

    startAssistedRecovery(twinkle, restRoom, cellIndex);

}

//stay player-assisted recovery
function startAssistedRecovery(twinkle, room, cellIndex) {
    //find occupied cells and reserved destinations
    let occupiedCells = [];

    for (let other of twinkles) {
        if (other !== twinkle) {
            occupiedCells.push(other.currentCell);

            if (other.targetRoom === room) {
                occupiedCells.push(
                    other.path[other.path.length - 1]
                );
            }
        }
    }

    //find another cell if the selected cell is occupied
    if (occupiedCells.includes(cellIndex)) {
        cellIndex = room.cells.find(
            cell => !occupiedCells.includes(cell)
        );
    }

    //return to the original position if no cell is available
    if (cellIndex === undefined) {
        twinkle.x = dragStartX;
        twinkle.y = dragStartY;

        return;
    }

    //move to the center of the selected cell
    let position = getCellCenter(cellIndex);

    twinkle.x = position.x;
    twinkle.y = position.y;

    twinkle.currentCell = cellIndex;

    //rest the previous path
    twinkle.path = [cellIndex];
    twinkle.pathIndex = 1;

    //update room properties
    twinkle.currentRoom = room;
    twinkle.targetRoom = room;
    twinkle.state = "staying";

    //start assisted recovery
    twinkle.assistedRecovery = true;
    twinkle.stayDuration = 15000;

    //reset the previous panic and pause timers
    twinkle.lastPanicHealthCheck = 0;
    twinkle.behaviorPausedAt = 0;

    twinkle.arrivalTime = gameNow();
    twinkle.lastEnergyUpdate = twinkle.arrivalTime;

    //clear the previous major event;
    twinkle.majorEvent = null;
    twinkle.majorEventResolved = false;
    twinkle.copingChoices = [];

    //clear the previous daily event
    twinkle.dailyMessage = "";
    twinkle.dailyMessageUntil = 0;

    //close the previous choice box
    if (selectedTwinkle === twinkle) {
        choiceBox.style.display = "none";
        selectedTwinkle = null;
    }
};


//start the game
enterButton.addEventListener("click", function () {


    //initialize the character after the map is generated
    if (mapSuccess === true) {

        //hide the opeing screen
        openingScreen.style.display = "none";
        gameScreen.style.display = "block";

        //hide the temporary theme introduction
        themeIntro.style.display = "block";

        //initialize the character
        initializeTwinkles();

        positionTipsBook();

        animate();
    }
});

//start the game
startThemeBtn.addEventListener("click", function () {

    //hide the game instructions
    themeIntro.style.display = "none";

    //assign a temporary path to each twinkle
    for (let twinkle of twinkles) {
        chooseNextActivity(twinkle);
    }

    //record the game starting time
    gameStartTime = gameNow();

    gameStarted = true;
})

playAgainButton.addEventListener("click", function () {
    window.location.reload();
})