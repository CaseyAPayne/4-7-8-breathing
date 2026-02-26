let breathInterval;
let holdTimeout;
let exhaleTimeout;
let startTimeout;

const instruction = document.getElementById('instruction');
const circle = document.getElementById('circle');

function startBreathing() {
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('breathing-screen').classList.remove('hidden');
    
    instruction.innerText = 'Ready...';
    circle.style.transition = 'none'; 
    circle.style.transform = 'scale(1)';
    
    // Give a 2-second buffer before the animation starts
    startTimeout = setTimeout(() => {
        breathAnimation(); 
        breathInterval = setInterval(breathAnimation, 19000); 
    }, 2000);
}

function stopBreathing() {
    // Kill all running timers to prevent bugs
    clearInterval(breathInterval);
    clearTimeout(holdTimeout);
    clearTimeout(exhaleTimeout);
    clearTimeout(startTimeout);
    
    // Reset orb
    circle.style.transition = 'transform 1s ease';
    circle.style.transform = 'scale(1)';
    
    // Swap screens back
    document.getElementById('breathing-screen').classList.add('hidden');
    document.getElementById('intro-screen').classList.remove('hidden');

    // Make sure instructions panel is tucked away neatly
    document.getElementById('instructions-panel').classList.add('hidden');
}

function toggleInstructions() {
    const panel = document.getElementById('instructions-panel');
    panel.classList.toggle('hidden');
}

function breathAnimation() {
    instruction.innerText = 'Inhale';
    circle.style.transition = 'transform 4s ease-in-out';
    circle.style.transform = 'scale(3)';

    holdTimeout = setTimeout(() => {
        instruction.innerText = 'Hold';

        exhaleTimeout = setTimeout(() => {
            instruction.innerText = 'Exhale';
            circle.style.transition = 'transform 8s ease-in-out';
            circle.style.transform = 'scale(1)';
            
        }, 7000); 

    }, 4000); 
}
