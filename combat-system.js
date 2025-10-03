/**
 * Combat System - Handles turn-based battles with math problems
 */
class CombatSystem {
    constructor(mathEngine, characterSystem) {
        this.mathEngine = mathEngine;
        this.characterSystem = characterSystem;
        this.currentBattle = null;
        this.enemies = {
            forest: [
                { name: 'Math Goblin', icon: '👹', hp: 30, maxHp: 30, attack: 8, xp: 25, coins: 15 },
                { name: 'Number Troll', icon: '🧌', hp: 40, maxHp: 40, attack: 10, xp: 35, coins: 20 },
                { name: 'Equation Dragon', icon: '🐉', hp: 50, maxHp: 50, attack: 12, xp: 50, coins: 30 }
            ],
            volcano: [
                { name: 'Fire Math Salamander', icon: '🦎', hp: 60, maxHp: 60, attack: 15, xp: 60, coins: 40 },
                { name: 'Lava Calculation Beast', icon: '🔥', hp: 80, maxHp: 80, attack: 18, xp: 80, coins: 50 },
                { name: 'Volcano Math Phoenix', icon: '🔥', hp: 100, maxHp: 100, attack: 20, xp: 100, coins: 60 }
            ],
            ice: [
                { name: 'Ice Math Yeti', icon: '❄️', hp: 70, maxHp: 70, attack: 16, xp: 70, coins: 45 },
                { name: 'Frozen Equation Wolf', icon: '🐺', hp: 90, maxHp: 90, attack: 19, xp: 90, coins: 55 },
                { name: 'Blizzard Math Bear', icon: '🐻', hp: 120, maxHp: 120, attack: 22, xp: 120, coins: 75 }
            ]
        };
    }

    startBattle(region) {
        const player = this.characterSystem.player;
        if (!player) return false;

        // Select random enemy from region
        const availableEnemies = this.enemies[region] || this.enemies.forest;
        const enemy = { ...availableEnemies[Math.floor(Math.random() * availableEnemies.length)] };
        
        // Scale enemy based on player level
        const levelMultiplier = 1 + (player.level - 1) * 0.2;
        enemy.hp = Math.floor(enemy.hp * levelMultiplier);
        enemy.maxHp = enemy.hp;
        enemy.attack = Math.floor(enemy.attack * levelMultiplier);
        enemy.xp = Math.floor(enemy.xp * levelMultiplier);
        enemy.coins = Math.floor(enemy.coins * levelMultiplier);

        this.currentBattle = {
            enemy: enemy,
            playerHp: player.stats.hp,
            playerMaxHp: player.stats.maxHp,
            currentProblem: null,
            battleState: 'waiting', // waiting, problem, attacking, enemyTurn, finished
            turnCount: 0
        };

        this.generateNewProblem();
        return true;
    }

    generateNewProblem() {
        if (!this.currentBattle) return;
        
        const player = this.characterSystem.player;
        this.currentBattle.currentProblem = this.mathEngine.generateScaledProblem(player.level);
        this.currentBattle.battleState = 'problem';
    }

    submitAnswer(userAnswer) {
        if (!this.currentBattle || this.currentBattle.battleState !== 'problem') {
            return { success: false, message: 'No active problem to solve!' };
        }

        const result = this.mathEngine.checkAnswer(this.currentBattle.currentProblem, userAnswer);
        
        if (result.correct) {
            this.currentBattle.battleState = 'attacking';
            this.playerAttack();
        } else {
            this.currentBattle.battleState = 'enemyTurn';
            this.enemyAttack();
        }

        return result;
    }

    playerAttack() {
        if (!this.currentBattle) return;

        const player = this.characterSystem.player;
        const damage = Math.floor(player.stats.attack * (0.8 + Math.random() * 0.4));
        
        this.currentBattle.enemy.hp = Math.max(0, this.currentBattle.enemy.hp - damage);
        this.currentBattle.turnCount++;

        if (this.currentBattle.enemy.hp <= 0) {
            this.endBattle(true);
        } else {
            this.currentBattle.battleState = 'enemyTurn';
            setTimeout(() => this.enemyAttack(), 1000);
        }

        return damage;
    }

    enemyAttack() {
        if (!this.currentBattle) return;

        const damage = Math.floor(this.currentBattle.enemy.attack * (0.8 + Math.random() * 0.4));
        this.currentBattle.playerHp = Math.max(0, this.currentBattle.playerHp - damage);
        this.currentBattle.turnCount++;

        if (this.currentBattle.playerHp <= 0) {
            this.endBattle(false);
        } else {
            this.currentBattle.battleState = 'waiting';
            this.generateNewProblem();
        }

        return damage;
    }

    endBattle(victory) {
        if (!this.currentBattle) return;

        const player = this.characterSystem.player;
        
        if (victory) {
            // Award XP and coins
            const xpGained = this.currentBattle.enemy.xp;
            const coinsGained = this.currentBattle.enemy.coins;
            
            const leveledUp = this.characterSystem.addXP(xpGained);
            this.characterSystem.addCoins(coinsGained);
            
            // Update player HP
            player.stats.hp = this.currentBattle.playerHp;
            
            // Check for level rewards
            const rewards = this.characterSystem.getLevelRewards(player.level);
            if (rewards && leveledUp) {
                this.characterSystem.addCoins(rewards.coins);
                if (rewards.item) {
                    this.characterSystem.addItem(rewards.item);
                }
            }
            
            this.currentBattle.battleState = 'finished';
            return {
                victory: true,
                xpGained,
                coinsGained,
                leveledUp,
                rewards
            };
        } else {
            // Player defeated - restore some HP
            player.stats.hp = Math.floor(player.stats.maxHp * 0.5);
            this.characterSystem.saveCharacter();
            
            this.currentBattle.battleState = 'finished';
            return {
                victory: false,
                message: 'You were defeated! You lost some health but can try again!'
            };
        }
    }

    getBattleStatus() {
        if (!this.currentBattle) return null;
        
        return {
            enemy: {
                name: this.currentBattle.enemy.name,
                icon: this.currentBattle.enemy.icon,
                hp: this.currentBattle.enemy.hp,
                maxHp: this.currentBattle.enemy.maxHp
            },
            player: {
                hp: this.currentBattle.playerHp,
                maxHp: this.currentBattle.playerMaxHp
            },
            currentProblem: this.currentBattle.currentProblem,
            battleState: this.currentBattle.battleState,
            turnCount: this.currentBattle.turnCount
        };
    }

    isBattleActive() {
        return this.currentBattle && this.currentBattle.battleState !== 'finished';
    }

    getCurrentProblem() {
        if (!this.currentBattle) return null;
        return this.currentBattle.currentProblem;
    }

    // Special abilities that can be unlocked
    getSpecialAbilities(playerLevel) {
        const abilities = {
            3: { name: 'Math Shield', description: 'Reduce damage by solving problems', cost: 5 },
            5: { name: 'Number Crunch', description: 'Deal extra damage with correct answers', cost: 10 },
            7: { name: 'Equation Heal', description: 'Heal by solving problems', cost: 15 },
            10: { name: 'Ultimate Math', description: 'Massive damage with perfect accuracy', cost: 25 }
        };
        
        return Object.entries(abilities)
            .filter(([level, _]) => parseInt(level) <= playerLevel)
            .map(([_, ability]) => ability);
    }

    // Use special ability
    useSpecialAbility(abilityName) {
        if (!this.currentBattle || this.currentBattle.battleState !== 'problem') {
            return { success: false, message: 'Cannot use ability now!' };
        }

        const player = this.characterSystem.player;
        const abilities = this.getSpecialAbilities(player.level);
        const ability = abilities.find(a => a.name === abilityName);
        
        if (!ability) {
            return { success: false, message: 'Ability not available!' };
        }

        if (player.coins < ability.cost) {
            return { success: false, message: 'Not enough coins!' };
        }

        this.characterSystem.spendCoins(ability.cost);
        
        // Apply ability effects
        switch (abilityName) {
            case 'Math Shield':
                this.currentBattle.playerHp = Math.min(this.currentBattle.playerMaxHp, 
                    this.currentBattle.playerHp + 20);
                break;
            case 'Number Crunch':
                // Will be applied on next correct answer
                this.currentBattle.specialDamage = 15;
                break;
            case 'Equation Heal':
                this.currentBattle.playerHp = Math.min(this.currentBattle.playerMaxHp, 
                    this.currentBattle.playerHp + 30);
                break;
            case 'Ultimate Math':
                this.currentBattle.enemy.hp = Math.max(0, this.currentBattle.enemy.hp - 50);
                break;
        }

        return { success: true, message: `Used ${abilityName}!` };
    }
}

// Export for use in other modules
window.CombatSystem = CombatSystem;
