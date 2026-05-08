let currentIndex = -1;
let direction = 1; 
let intervalId = null;
const audio = document.getElementById('scanner-sound');

function updateScanner() {
    const lights = $(".light");
    
    lights.removeClass("active fade1 fade2");

    currentIndex += direction;

    if (currentIndex >= lights.length - 1) {
        direction = -1;
    } else if (currentIndex <= 0) {
        direction = 1;
    }

    lights.eq(currentIndex).addClass("active");
    
    if (direction === 1) {
        lights.eq(currentIndex - 1).addClass("fade1");
        lights.eq(currentIndex - 2).addClass("fade2");
    } else {
        lights.eq(currentIndex + 1).addClass("fade1");
        lights.eq(currentIndex + 2).addClass("fade2");
    }
}

$("#btn-start").click(function() {
    if (!intervalId) {
        intervalId = setInterval(updateScanner, 100);
        audio.play(); // Play sound
    }
});

$("#btn-stop").click(function() {
    clearInterval(intervalId);
    intervalId = null;
    audio.pause(); 
    audio.currentTime = 0;
    $(".light").removeClass("active fade1 fade2");
    currentIndex = -1;
    direction = 1;
});
