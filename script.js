let currentIndex = -1;
let direction = 1; // 1 for Right, -1 for Left
let intervalId = null;
const audio = document.getElementById('scanner-sound');

function updateScanner() {
    const lights = $(".light");
    
    // Clear all classes first
    lights.removeClass("active fade1 fade2");

    // Move the index
    currentIndex += direction;

    // Logic to bounce back
    if (currentIndex >= lights.length - 1) {
        direction = -1;
    } else if (currentIndex <= 0) {
        direction = 1;
    }

    // Apply classes for the "trail" effect
    lights.eq(currentIndex).addClass("active");
    
    // Trail logic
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
        // Speed is 100ms per light jump
        intervalId = setInterval(updateScanner, 100);
        audio.play(); // Play sound
    }
});

$("#btn-stop").click(function() {
    clearInterval(intervalId);
    intervalId = null;
    audio.pause(); // Pause sound
    audio.currentTime = 0; // Reset sound to beginning
    $(".light").removeClass("active fade1 fade2");
    currentIndex = -1;
    direction = 1;
});