document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const screens = {
        landing: document.getElementById('landing-page'),
        game: document.getElementById('game-screen'),
        end: document.getElementById('end-screen'),
    };

    const difficultyButtons = document.querySelectorAll('.difficulty-btn');
    const startBtn = document.getElementById('start-btn');
    const quitBtn = document.getElementById('quit-btn');
    const restartBtn = document.getElementById('restart-btn');

    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const statusMessage = document.getElementById('status-message');
    const taskContainer = document.getElementById('task-container');

    // --- Game State ---
    let gameState = {
        difficulty: null, // 'Mild', 'Spicy', 'Nuclear'
        progress: 0,
        isMuted: false,
        gameInterval: null,
        isTaskActive: false,
        tasks: {
            tapChallenge: {
                triggered: false,
            },
            typingChallenge: {
                triggered: false,
            },
            sliderChallenge: {
                triggered: false,
            },
            catchTheIcon: {
                triggered: false,
            },
        },
    };

    const STATUS_MESSAGES = [
        "Reticulating splines...",
        "Buffering entertainment...",
        "Loading epic assets...",
        "Server overloaded with fun!",
        "Recalibrating patience meter...",
        "Polishing pixels...",
        "Almost there... maybe.",
        "Dividing by zero...",
        "Stalling for dramatic effect...",
        "Herding cats...",
    ];

    // --- Functions ---

    /**
     * Switches the visible screen
     * @param {string} screenName - 'landing', 'game', or 'end'
     */
    function showScreen(screenName) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenName].classList.add('active');
    }

    /**
     * Resets the game to its initial state
     */
    function resetGame() {
        clearInterval(gameState.gameInterval);
        gameState.progress = 0;
        gameState.difficulty = null;
        gameState.isTaskActive = false;
        gameState.tasks.tapChallenge.triggered = false;
        gameState.tasks.typingChallenge.triggered = false;
        gameState.tasks.sliderChallenge.triggered = false;
        gameState.tasks.catchTheIcon.triggered = false;

        taskContainer.innerHTML = ''; // Clear any active tasks

        updateProgressBar();
        
        difficultyButtons.forEach(btn => btn.classList.remove('selected'));
        startBtn.disabled = true;
        startBtn.textContent = 'Select a Difficulty';

        showScreen('landing');
    }

    /**
     * Updates the progress bar and percentage text
     */
    function updateProgressBar() {
        gameState.progress = Math.max(0, Math.min(100, gameState.progress)); // Clamp between 0 and 100
        progressBar.style.width = `${gameState.progress}%`;
        progressText.textContent = `${Math.floor(gameState.progress)}%`;

        if (gameState.progress >= 100) {
            endGame();
        }
    }

    /**
     * The main game loop that runs periodically
     */
    function gameLoop() {
        if (gameState.isTaskActive) return; // Pause game loop during tasks

        // Update status message randomly
        if (Math.random() < 0.2) { // 20% chance each tick
            const randomIndex = Math.floor(Math.random() * STATUS_MESSAGES.length);
            statusMessage.textContent = STATUS_MESSAGES[randomIndex];
        }

        // --- Core Prank Logic ---
        // Trigger Tap Challenge on Spicy/Nuclear between 20% and 40% progress
        if (
            (gameState.difficulty === 'Spicy' || gameState.difficulty === 'Nuclear') &&
            !gameState.tasks.tapChallenge.triggered &&
            gameState.progress > 20 &&
            gameState.progress < 40
        ) {
            gameState.tasks.tapChallenge.triggered = true;
            triggerTapChallenge();
            return; // Stop the loop until task is done
        }

        // Trigger Typing Challenge on Nuclear between 1% and 10% progress
        if (
            gameState.difficulty === 'Nuclear' &&
            !gameState.tasks.typingChallenge.triggered &&
            gameState.progress > 1 &&
            gameState.progress < 10
        ) {
            gameState.tasks.typingChallenge.triggered = true;
            triggerTypingChallenge();
            return; // Stop the loop until task is done
        }

        // Trigger Catch the Icon on all difficulties between 40% and 60% progress
        if (
            !gameState.tasks.catchTheIcon.triggered &&
            gameState.progress > 40 &&
            gameState.progress < 60
        ) {
            gameState.tasks.catchTheIcon.triggered = true;
            triggerCatchTheIconChallenge();
            return; // Stop the loop until task is done
        }


        // Trigger Slider Challenge on all difficulties between 75% and 85% progress
        if (
            !gameState.tasks.sliderChallenge.triggered &&
            gameState.progress > 75 &&
            gameState.progress < 85
        ) {
            gameState.tasks.sliderChallenge.triggered = true;
            triggerSliderChallenge();
            return; // Stop the loop until task is done
        }


        // This is where you'll add the logic based on difficulty
        let progressIncrement = 0;
        switch (gameState.difficulty) {
            case 'Mild':
                progressIncrement = 0.5;
                break;
            case 'Spicy':
                progressIncrement = Math.random() * 2 - 0.5; // Can go backwards slightly
                break;
            case 'Nuclear':
                progressIncrement = Math.random() * 5 - 2.5; // Very erratic
                if (Math.random() < 0.05) { // 5% chance to reset a chunk
                    gameState.progress = Math.max(0, gameState.progress - 25);
                    statusMessage.textContent = "Connection reset!";
                }
                break;
        }

        gameState.progress += progressIncrement;
        updateProgressBar();

        // TODO: Trigger mini-tasks at certain progress points
    }

    /**
     * Triggers the "Tap Challenge" mini-task.
     */
    function triggerTapChallenge() {
        gameState.isTaskActive = true;
        statusMessage.textContent = "Manual override required!";

        let tapsRemaining = 50;
        const taskWrapper = document.createElement('div');
        taskWrapper.className = 'task-wrapper';

        const taskTitle = document.createElement('p');
        taskTitle.className = 'task-title';
        taskTitle.textContent = "Tap the button to speed up loading!";

        const tapButton = document.createElement('button');
        tapButton.className = 'btn task-btn tap-challenge-btn';
        tapButton.textContent = `Tap Me! (${tapsRemaining})`;

        taskWrapper.append(taskTitle, tapButton);
        taskContainer.appendChild(taskWrapper);

        // Function to move the button randomly within its container
        const moveButton = () => {
            const containerRect = taskContainer.getBoundingClientRect();
            const buttonRect = tapButton.getBoundingClientRect();
            
            const maxX = containerRect.width - buttonRect.width;
            const maxY = containerRect.height - buttonRect.height;

            const randomX = Math.random() * maxX;
            const randomY = Math.random() * maxY;

            tapButton.style.position = 'absolute';
            tapButton.style.left = `${randomX}px`;
            tapButton.style.top = `${randomY}px`;
        };

        tapButton.addEventListener('click', () => {
            tapsRemaining--;
            tapButton.textContent = `Tap Me! (${tapsRemaining})`;

            if (tapsRemaining <= 0) {
                // Task Complete
                taskContainer.innerHTML = ''; // Clear task
                gameState.isTaskActive = false;
                gameState.progress += 15; // Reward for completion
                statusMessage.textContent = "Boost applied! Resuming...";
                updateProgressBar();
                return;
            }

            // On Spicy, move the button after every few taps
            if (gameState.difficulty === 'Spicy' && tapsRemaining % 5 === 0) moveButton();
        });
    }

    /**
     * Triggers the "Typing Challenge" mini-task.
     */
    function triggerTypingChallenge() {
        gameState.isTaskActive = true;
        statusMessage.textContent = "System integrity check failed!";

        const targetPhrase = "I love fake quests!";
        const sillyChars = "!?@#$%^&*()";

        const taskWrapper = document.createElement('div');
        taskWrapper.className = 'task-wrapper';

        const taskTitle = document.createElement('p');
        taskTitle.className = 'task-title';
        taskTitle.textContent = `Type the following exactly: "${targetPhrase}"`;

        const textInput = document.createElement('input');
        textInput.type = 'text';
        textInput.className = 'task-input';
        textInput.setAttribute('aria-label', 'Typing challenge input');

        taskWrapper.append(taskTitle, textInput);
        taskContainer.appendChild(taskWrapper);
        textInput.focus();

        textInput.addEventListener('input', () => {
            let currentValue = textInput.value;

            // Check for completion
            if (currentValue === targetPhrase) {
                // Task Complete
                taskContainer.innerHTML = ''; // Clear task
                gameState.isTaskActive = false;
                gameState.progress += 20; // Reward for completion
                statusMessage.textContent = "Integrity restored! Resuming...";
                updateProgressBar();
                return;
            }

            // --- Nuclear Prank Logic ---
            // 1. Randomly delete characters
            if (Math.random() < 0.15) { // 15% chance
                textInput.value = currentValue.slice(0, -1);
                // Vibrate for feedback if supported
                if (navigator.vibrate) navigator.vibrate(50);
            }

            // 2. Randomly change the last character to a silly one
            if (Math.random() < 0.10) { // 10% chance
                const randomChar = sillyChars[Math.floor(Math.random() * sillyChars.length)];
                textInput.value = currentValue.slice(0, -1) + randomChar;
                if (navigator.vibrate) navigator.vibrate(50);
            }
        });
    }

    /**
     * Triggers the "Slider Challenge" mini-task.
     */
    function triggerSliderChallenge() {
        gameState.isTaskActive = true;
        statusMessage.textContent = "Defragmenting memory banks...";

        let slidesRequired = 5;
        let slidesCompleted = 0;
        let lastValue = 50; // Start in the middle
        let direction = 'right'; // Expect to go right first

        const taskWrapper = document.createElement('div');
        taskWrapper.className = 'task-wrapper';

        const taskTitle = document.createElement('p');
        taskTitle.className = 'task-title';
        taskTitle.textContent = `Slide back and forth ${slidesRequired} times.`;

        const slideCounter = document.createElement('p');
        slideCounter.className = 'task-counter';
        slideCounter.textContent = `${slidesCompleted} / ${slidesRequired}`;

        const slider = document.createElement('input');
        slider.type = 'range';
        slider.min = 0;
        slider.max = 100;
        slider.value = lastValue;
        slider.className = 'task-slider';

        taskWrapper.append(taskTitle, slider, slideCounter);
        taskContainer.appendChild(taskWrapper);

        slider.addEventListener('input', () => {
            const currentValue = parseInt(slider.value);

            // --- Prank Logic ---
            if (gameState.difficulty === 'Spicy' && Math.random() < 0.05) {
                // "Sticky" slider
                slider.value = currentValue > lastValue ? currentValue - 5 : currentValue + 5;
            } else if (gameState.difficulty === 'Nuclear' && Math.random() < 0.03) {
                // Randomly reset slider
                slider.value = 50;
            }

            // --- Completion Logic ---
            if (direction === 'right' && currentValue >= 99) {
                slidesCompleted++;
                direction = 'left'; // Now go left
            } else if (direction === 'left' && currentValue <= 1) {
                slidesCompleted++;
                direction = 'right'; // Now go right
            }

            slideCounter.textContent = `${slidesCompleted} / ${slidesRequired}`;
            lastValue = currentValue;

            if (slidesCompleted >= slidesRequired) {
                // Task Complete
                taskContainer.innerHTML = ''; // Clear task
                gameState.isTaskActive = false;
                
                let reward = 10;
                if (gameState.difficulty === 'Spicy') reward = 15;
                if (gameState.difficulty === 'Nuclear') reward = 20;

                gameState.progress += reward;
                statusMessage.textContent = "Defragmentation complete! Resuming...";
                updateProgressBar();
                return;
            }
        });
    }

    /**
     * Triggers the "Catch the Icon" mini-task.
     */
    function triggerCatchTheIconChallenge() {
        gameState.isTaskActive = true;
        statusMessage.textContent = "Re-routing data packets...";

        // --- Difficulty Scaling ---
        let clicksRequired, moveInterval;
        switch (gameState.difficulty) {
            case 'Spicy':
                clicksRequired = 8;
                moveInterval = 800; // ms
                break;
            case 'Nuclear':
                clicksRequired = 12;
                moveInterval = 600; // ms
                break;
            default: // Mild
                clicksRequired = 5;
                moveInterval = 1200; // ms
                break;
        }
        let clicksCompleted = 0;

        const taskWrapper = document.createElement('div');
        taskWrapper.className = 'task-wrapper';

        const taskTitle = document.createElement('p');
        taskTitle.className = 'task-title';
        taskTitle.textContent = "Catch the rogue data packet!";

        const clickCounter = document.createElement('p');
        clickCounter.className = 'task-counter';
        clickCounter.textContent = `${clicksCompleted} / ${clicksRequired}`;

        const icon = document.createElement('div');
        icon.className = 'task-icon';
        icon.textContent = '💾'; // A floppy disk icon

        taskWrapper.append(taskTitle, clickCounter);
        taskContainer.append(taskWrapper, icon);

        const moveIcon = () => {
            const containerRect = taskContainer.getBoundingClientRect();
            const iconRect = icon.getBoundingClientRect();

            const maxX = containerRect.width - iconRect.width;
            const maxY = containerRect.height - iconRect.height;

            icon.style.left = `${Math.random() * maxX}px`;
            icon.style.top = `${Math.random() * maxY}px`;
        };

        const iconMoveInterval = setInterval(moveIcon, moveInterval);
        moveIcon(); // Initial position

        icon.addEventListener('click', () => {
            clicksCompleted++;
            clickCounter.textContent = `${clicksCompleted} / ${clicksRequired}`;

            if (clicksCompleted >= clicksRequired) {
                // Task Complete
                clearInterval(iconMoveInterval);
                taskContainer.innerHTML = '';
                gameState.isTaskActive = false;

                let reward = 10;
                if (gameState.difficulty === 'Spicy') reward = 15;
                if (gameState.difficulty === 'Nuclear') reward = 20;

                gameState.progress += reward;
                statusMessage.textContent = "Packets routed! Resuming...";
                updateProgressBar();
                return;
            }

            // Immediately move after a successful click
            moveIcon();

            // Nuclear prank: icon shrinks
            if (gameState.difficulty === 'Nuclear') {
                const currentScale = icon.style.transform.match(/scale\(([^)]+)\)/);
                const newScale = currentScale ? parseFloat(currentScale[1]) * 0.95 : 0.95;
                icon.style.transform = `scale(${newScale})`;
            }
        });
    }


    /**
     * Starts the game
     */
    function startGame() {
        if (!gameState.difficulty) return;
        
        gameState.progress = 0;
        updateProgressBar();
        statusMessage.textContent = "Initializing...";
        showScreen('game');

        // Start the main game loop
        gameState.gameInterval = setInterval(gameLoop, 1000); // Run loop every second
    }

    /**
     * Ends the game and shows the final screen
     */
    function endGame() {
        clearInterval(gameState.gameInterval);
        statusMessage.textContent = "Loading Complete!";
        showScreen('end');
    }

    // --- Event Listeners ---

    difficultyButtons.forEach(button => {
        button.addEventListener('click', () => {
            gameState.difficulty = button.dataset.difficulty;
            
            difficultyButtons.forEach(btn => btn.classList.remove('selected'));
            button.classList.add('selected');
            
            startBtn.disabled = false;
            startBtn.textContent = `Start ${gameState.difficulty} Quest`;
        });
    });

    startBtn.addEventListener('click', startGame);
    quitBtn.addEventListener('click', resetGame);
    restartBtn.addEventListener('click', resetGame);

    // Initialize the app
    resetGame();
});
