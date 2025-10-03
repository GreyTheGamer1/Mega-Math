/**
 * Game Engine - Main game logic and state management
 */
class GameEngine {
    constructor() {
        this.currentScreen = 'loading';
        this.currentRegion = null;
        this.gameState = 'menu'; // menu, playing, battle, inventory
        this.mathEngine = new MathEngine();
        this.characterSystem = new CharacterSystem();
        this.combatSystem = new CombatSystem(this.mathEngine, this.characterSystem);
        
        this.regions = {
            forest: {
                name: 'Enchanted Forest',
                icon: '🌲',
                description: 'A magical forest filled with friendly creatures and math challenges.',
                unlocked: true,
                enemies: ['Math Goblin', 'Number Troll', 'Equation Dragon'],
                quests: [
                    {
                        id: 'forest_tutorial',
                        name: 'First Steps',
                        description: 'Defeat 3 forest creatures to prove your worth!',
                        target: 3,
                        current: 0,
                        reward: { xp: 100, coins: 50, item: { name: 'Forest Badge', icon: '🏆', type: 'badge' } }
                    }
                ]
            },
            volcano: {
                name: 'Fire Mountain',
                icon: '🌋',
                description: 'A dangerous volcanic region with fire-based math challenges.',
                unlocked: false,
                enemies: ['Fire Math Salamander', 'Lava Calculation Beast', 'Volcano Math Phoenix'],
                quests: [
                    {
                        id: 'volcano_master',
                        name: 'Fire Master',
                        description: 'Master the art of fire math by defeating 5 volcano creatures!',
                        target: 5,
                        current: 0,
                        reward: { xp: 200, coins: 100, item: { name: 'Fire Badge', icon: '🔥', type: 'badge' } }
                    }
                ]
            },
            ice: {
                name: 'Frozen Peaks',
                icon: '❄️',
                description: 'A frozen wasteland where only the strongest math warriors survive.',
                unlocked: false,
                enemies: ['Ice Math Yeti', 'Frozen Equation Wolf', 'Blizzard Math Bear'],
                quests: [
                    {
                        id: 'ice_champion',
                        name: 'Ice Champion',
                        description: 'Become the champion of the frozen peaks!',
                        target: 3,
                        current: 0,
                        reward: { xp: 300, coins: 150, item: { name: 'Ice Badge', icon: '❄️', type: 'badge' } }
                    }
                ]
            }
        };
    }

    initialize() {
        this.showScreen('loading');
        
        // Simulate loading time
        setTimeout(() => {
            const savedCharacter = this.characterSystem.loadCharacter();
            if (savedCharacter) {
                this.startGame();
            } else {
                this.showScreen('character-creation');
            }
        }, 2000);
    }

    showScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenName);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenName;
        }
    }

    startGame() {
        this.showScreen('main-game');
        this.gameState = 'playing';
        this.updatePlayerDisplay();
        this.updateWorldMap();
    }

    createCharacter(name, characterClass, gradeLevel) {
        const character = this.characterSystem.createCharacter(name, characterClass, gradeLevel);
        if (character) {
            this.mathEngine.setGrade(gradeLevel);
            this.startGame();
        }
    }

    enterRegion(regionName) {
        if (!this.characterSystem.canAccessRegion(regionName)) {
            this.showMessage(`You need to complete the previous region first!`);
            return;
        }

        this.currentRegion = regionName;
        this.startBattle();
    }

    startBattle() {
        if (!this.currentRegion) return;
        
        const battleStarted = this.combatSystem.startBattle(this.currentRegion);
        if (battleStarted) {
            this.gameState = 'battle';
            this.showBattleScreen();
        }
    }

    showBattleScreen() {
        // Hide world map, show battle screen
        document.getElementById('world-map').classList.remove('active');
        document.getElementById('battle-screen').classList.add('active');
        
        this.updateBattleDisplay();
    }

    showWorldMap() {
        // Hide battle screen, show world map
        document.getElementById('battle-screen').classList.remove('active');
        document.getElementById('world-map').classList.add('active');
        
        this.gameState = 'playing';
        this.currentRegion = null;
    }

    updatePlayerDisplay() {
        const player = this.characterSystem.getDisplayInfo();
        if (!player) return;

        document.getElementById('player-name').textContent = player.name;
        document.getElementById('player-level').textContent = player.level;
        document.getElementById('player-xp').textContent = `${player.xp}/${player.xpToNext}`;
        document.getElementById('player-coins').textContent = player.coins;
        
        // Update avatar
        this.characterSystem.updateAvatar(this.characterSystem.player.class);
    }

    updateWorldMap() {
        const player = this.characterSystem.player;
        if (!player) return;

        Object.keys(this.regions).forEach(regionKey => {
            const regionElement = document.querySelector(`[data-region="${regionKey}"]`);
            if (regionElement) {
                const canAccess = this.characterSystem.canAccessRegion(regionKey);
                regionElement.classList.toggle('locked', !canAccess);
                
                if (canAccess) {
                    const enterBtn = regionElement.querySelector('.enter-region-btn');
                    if (enterBtn) {
                        enterBtn.onclick = () => this.enterRegion(regionKey);
                    }
                }
            }
        });
    }

    updateBattleDisplay() {
        const battleStatus = this.combatSystem.getBattleStatus();
        if (!battleStatus) return;

        // Update enemy info
        document.getElementById('enemy-hp').textContent = `${battleStatus.enemy.hp}/${battleStatus.enemy.maxHp}`;
        
        // Update problem display
        const problem = battleStatus.currentProblem;
        if (problem) {
            document.getElementById('num1').textContent = problem.num1;
            document.getElementById('operator').textContent = problem.operator;
            document.getElementById('num2').textContent = problem.num2;
        }

        // Update player HP (if we had a display for it)
        // This would be added to the battle screen HTML
    }

    submitMathAnswer() {
        const answerInput = document.getElementById('math-answer');
        const userAnswer = answerInput.value;
        
        if (!userAnswer) {
            this.showFeedback('Please enter an answer!', 'incorrect');
            return;
        }

        const result = this.combatSystem.submitAnswer(userAnswer);
        this.showFeedback(result.explanation, result.correct ? 'correct' : 'incorrect');
        
        answerInput.value = '';
        
        // Check if battle is over
        if (!this.combatSystem.isBattleActive()) {
            setTimeout(() => {
                this.endBattle();
            }, 2000);
        } else {
            // Generate new problem for next turn
            setTimeout(() => {
                this.combatSystem.generateNewProblem();
                this.updateBattleDisplay();
            }, 1500);
        }
    }

    endBattle() {
        const battleResult = this.combatSystem.currentBattle;
        if (battleResult && battleResult.battleState === 'finished') {
            // Show battle results
            if (battleResult.victory) {
                this.showMessage(`Victory! You gained XP and coins!`);
            } else {
                this.showMessage(`Defeat! You lost some health but can try again!`);
            }
        }
        
        this.showWorldMap();
        this.updatePlayerDisplay();
    }

    showFeedback(message, type) {
        const feedbackElement = document.getElementById('feedback');
        if (feedbackElement) {
            feedbackElement.textContent = message;
            feedbackElement.className = `feedback ${type}`;
        }
    }

    showMessage(message) {
        // Simple alert for now - could be replaced with a modal
        alert(message);
    }

    openInventory() {
        this.showScreen('inventory-screen');
        this.updateInventoryDisplay();
    }

    updateInventoryDisplay() {
        const player = this.characterSystem.player;
        if (!player) return;

        const inventoryGrid = document.querySelector('.inventory-grid');
        if (inventoryGrid) {
            inventoryGrid.innerHTML = '';
            
            player.inventory.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.className = 'inventory-item';
                itemElement.innerHTML = `
                    <div class="item-icon">${item.icon}</div>
                    <div class="item-name">${item.name}</div>
                    <div class="item-count">${item.count}</div>
                `;
                inventoryGrid.appendChild(itemElement);
            });
        }
    }

    // Quest system
    updateQuestProgress(questId, increment = 1) {
        const player = this.characterSystem.player;
        if (!player) return;

        // This would be expanded to track quest progress
        // For now, we'll just mark quests as completed when battles are won
    }

    // Achievement system
    checkAchievements() {
        const player = this.characterSystem.player;
        if (!player) return;

        const achievements = [
            { id: 'first_battle', name: 'First Victory', condition: () => player.level >= 2 },
            { id: 'math_master', name: 'Math Master', condition: () => player.level >= 5 },
            { id: 'coin_collector', name: 'Coin Collector', condition: () => player.coins >= 1000 }
        ];

        achievements.forEach(achievement => {
            if (achievement.condition() && !player.badges.includes(achievement.name)) {
                this.characterSystem.addBadge(achievement.name);
                this.showMessage(`Achievement Unlocked: ${achievement.name}!`);
            }
        });
    }

    // Save game state
    saveGame() {
        this.characterSystem.saveCharacter();
    }

    // Load game state
    loadGame() {
        const character = this.characterSystem.loadCharacter();
        if (character) {
            this.startGame();
        }
    }
}

// Export for use in other modules
window.GameEngine = GameEngine;
