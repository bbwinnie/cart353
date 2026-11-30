//get the star background canvas
const starCanvas = document.getElementById("starCanvas");
const starCtx = starCanvas.getContext("2d");

//set the canvas size
starCanvas.width = window.innerWidth;
starCanvas.height = window.innerHeight;

//store all stars
let stars = [];

//generate random stars
for (let i = 0; i < 150; i++) {
    stars.push({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 0.3 + 0.1,
        phase: Math.random() * Math.PI * 2
    });
}

//animate the star background
function animateStars() {

    // //stop the animation after entering the game
    // if (document.getElementById("openingScreen").style.display === "none") {
    //     return;
    // }

    //draw the night sky
    starCtx.fillStyle = "#080e20";

    starCtx.fillRect(
        0, 0,
        starCanvas.width,
        starCanvas.height
    );

    //update each star
    for (let star of stars) {
        //move the star to the left
        star.x -= star.speed;

        //return to the right side
        if (star.x < 0) {
            star.x = starCanvas.width;
        }

        //update the twinkle effect
        star.phase += 0.02;

        starCtx.globalAlpha = 0.6 + Math.sin(star.phase) * 0.4;

        //draw the star
        starCtx.fillStyle = "#fff4d6";

        starCtx.fillRect(
            Math.round(star.x),
            Math.round(star.y),
            star.size,
            star.size
        );
    }

    //reset opacity
    starCtx.globalAlpha = 1;

    //update the shooting star
    updateShootingStar();

    requestAnimationFrame(animateStars);
}

let shootingStar = null;
let lastShootingStar = Date.now();

//update the shopting star
function updateShootingStar() {
    //generate a shooting star every 5 seconds
    if (shootingStar === null && Date.now() - lastShootingStar >= 5000) {
        shootingStar = {
            x: Math.random() * starCanvas.width,
            y: Math.random() * starCanvas.height / 3
        };

        lastShootingStar = Date.now();
    }

    if (shootingStar !== null) {
        //move diagonally
        shootingStar.x -= 7;
        shootingStar.y += 4;

        //create the fading tail
        let gradient = starCtx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            shootingStar.x + 70,
            shootingStar.y - 40
        );

        gradient.addColorStop(0, "#fff4d6");
        gradient.addColorStop(1, "transparent");

        //draw the shooting star
        starCtx.strokeStyle = gradient;
        starCtx.lineWidth = 2;

        starCtx.beginPath();

        starCtx.moveTo(
            shootingStar.x,
            shootingStar.y
        );

        starCtx.lineTo(
            shootingStar.x + 70,
            shootingStar.y - 40
        );

        starCtx.stroke();

        //remove the shooting star outside the canvas
        if (shootingStar.x < -70 || shootingStar.y > starCanvas.height + 40) {
            shootingStar = null;
        }
    }
}

animateStars();