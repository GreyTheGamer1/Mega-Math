/**
 * Main JavaScript file - Initializes the game and handles UI interactions
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize game engine
    const game = new GameEngine();
    
    // Character creation handlers
    const characterNameInput = document.getElementById('character-name');
    const gradeLevelSelect = document.getElementById('grade-level');
    const classButtons = document.querySelectorAll('.class-btn');
    const startAdventureBtn = document.getElementById('start-adventure');
    
    let selectedClass = null;
    
    // Class selection
    classButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            classButtons.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            selectedClass = this.dataset.class;
            checkFormValidity();
        });
    });
    
    // Name input validation
    characterNameInput.addEventListener('input', checkFormValidity);
    
    function checkFormValidity() {
        const name = characterNameInput.value.trim();
        const isValid = name.length >= 2 && selectedClass !== null;
        startAdventureBtn.disabled = !isValid;
    }
    
    // Start adventure
    startAdventureBtn.addEventListener('click', function() {
        const name = characterNameInput.value.trim();
        const gradeLevel = parseInt(gradeLevelSelect.value);
        
        if (name && selectedClass) {
            game.createCharacter(name, selectedClass, gradeLevel);
        }
    });
    
    // Game control buttons
    const worldMapBtn = document.getElementById('world-map-btn');
    const inventoryBtn = document.getElementById('inventory-btn');
    const settingsBtn = document.getElementById('settings-btn');
    
    if (worldMapBtn) {
        worldMapBtn.addEventListener('click', function() {
            game.showWorldMap();
        });
    }
    
    if (inventoryBtn) {
        inventoryBtn.addEventListener('click', function() {
            game.openInventory();
        });
    }
    
    if (settingsBtn) {
        settingsBtn.addEventListener('click', function() {
            // Settings functionality could be added here
            alert('Settings coming soon!');
        });
    }
    
    // Battle system handlers
    const mathAnswerInput = document.getElementById('math-answer');
    const submitAnswerBtn = document.getElementById('submit-answer');
    const attackBtn = document.getElementById('attack-btn');
    const defendBtn = document.getElementById('defend-btn');
    const runBtn = document.getElementById('run-btn');
    
    if (submitAnswerBtn) {
        submitAnswerBtn.addEventListener('click', function() {
            game.submitMathAnswer();
        });
    }
    
    if (mathAnswerInput) {
        mathAnswerInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                game.submitMathAnswer();
            }
        });
    }
    
    if (attackBtn) {
        attackBtn.addEventListener('click', function() {
            // Attack action - could be expanded for special abilities
            game.submitMathAnswer();
        });
    }
    
    if (defendBtn) {
        defendBtn.addEventListener('click', function() {
            // Defend action - could reduce incoming damage
            alert('Defend action coming soon!');
        });
    }
    
    if (runBtn) {
        runBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to run from battle?')) {
                game.showWorldMap();
            }
        });
    }
    
    // Inventory handlers
    const closeInventoryBtn = document.getElementById('close-inventory');
    if (closeInventoryBtn) {
        closeInventoryBtn.addEventListener('click', function() {
            game.showScreen('main-game');
        });
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // ESC key to go back to main menu
        if (e.key === 'Escape') {
            if (game.currentScreen === 'inventory-screen') {
                game.showScreen('main-game');
            }
        }
        
        // Enter key to submit math answers
        if (e.key === 'Enter' && game.currentScreen === 'main-game') {
            const mathInput = document.getElementById('math-answer');
            if (mathInput && mathInput.offsetParent !== null) {
                game.submitMathAnswer();
            }
        }
    });
    
    // Auto-save functionality
    setInterval(function() {
        if (game.characterSystem.player) {
            game.saveGame();
        }
    }, 30000); // Save every 30 seconds
    
    // Initialize the game
    game.initialize();
    
    // Make game globally accessible for debugging
    window.game = game;
    
    // Add some helpful console messages
    console.log('🌟 Mega Math RPG initialized!');
    console.log('Use window.game to access the game engine for debugging');
    console.log('Available commands:');
    console.log('- game.characterSystem.player (view player data)');
    console.log('- game.combatSystem.currentBattle (view battle status)');
    console.log('- game.mathEngine.generateProblem() (generate test problem)');
});

// Utility functions for enhanced gameplay
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Accessibility enhancements
function setupAccessibility() {
    // Add ARIA labels to interactive elements
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        if (!btn.getAttribute('aria-label')) {
            btn.setAttribute('aria-label', btn.textContent || 'Button');
        }
    });
    
    // Add focus management
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            // Ensure focus is visible
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

// Initialize accessibility features
setupAccessibility();

// Performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Game loaded in ${loadTime}ms`);
        });
    }
}

monitorPerformance();
