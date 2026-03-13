// DOM Elements
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const restartBtn = document.getElementById('restartBtn');
const messageArea = document.getElementById('messageArea');
const attemptsCountDisplay = document.getElementById('attemptsCount');

// Game State
let targetNumber;
let attempts;
let isGameOver;

// Initialize the game on load
function initGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    isGameOver = false;
    
    // Reset UI
    attemptsCountDisplay.textContent = attempts;
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.disabled = false;
    messageArea.innerHTML = '';
    
    // Focus input for better UX
    guessInput.focus();
}

// Display messages with animations and colors
function showMessage(text, type) {
    messageArea.innerHTML = `<span class="msg-text ${type}">${text}</span>`;
}

// Handle the user's guess
function handleGuess() {
    if (isGameOver) return;
    
    const inputValue = guessInput.value.trim();
    
    // Validation
    if (inputValue === '') {
        showMessage("⚠ Please enter a number", "error");
        guessInput.focus();
        return;
    }
    
    const guess = Number(inputValue);
    
    if (isNaN(guess)) {
        showMessage("⚠ Invalid input", "error");
        guessInput.value = '';
        guessInput.focus();
        return;
    }
    
    if (guess < 1 || guess > 100) {
        showMessage("⚠ Enter a number between 1 and 100", "error");
        guessInput.value = '';
        guessInput.focus();
        return;
    }
    
    // Valid guess made
    attempts++;
    attemptsCountDisplay.textContent = attempts;
    
    // Check against target
    if (guess === targetNumber) {
        showMessage("🎉 Correct Guess!", "success");
        isGameOver = true; // Set game over state
        guessInput.disabled = true; // Disable until restart
        submitBtn.disabled = true; // Disable until restart
        
        // Add a nice scaling effect to the winner card
        document.querySelector('.glass-card').style.transform = 'scale(1.05)';
        setTimeout(() => {
            document.querySelector('.glass-card').style.transform = '';
        }, 500);
        
    } else if (guess > targetNumber) {
        showMessage("📉 Too High", "high");
        guessInput.value = ''; // Clear for next guess
        guessInput.focus();
    } else {
        showMessage("📈 Too Low", "low");
        guessInput.value = ''; // Clear for next guess
        guessInput.focus();
    }
}

// Event Listeners
submitBtn.addEventListener('click', handleGuess);

// Allow pressing Enter to submit
guessInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        handleGuess();
    }
});

restartBtn.addEventListener('click', initGame);

// Start game initially
initGame();
