/**
 * Character System - Handles player character creation and management
 */
class CharacterSystem {
    constructor() {
        this.player = null;
        this.characterClasses = {
            wizard: {
                name: 'Wizard',
                icon: '🧙‍♂️',
                color: '#9b59b6',
                abilities: ['Fireball', 'Ice Shard', 'Lightning Bolt'],
                startingStats: {
                    hp: 80,
                    maxHp: 80,
                    attack: 15,
                    defense: 10,
                    magic: 20
                }
            },
            knight: {
                name: 'Knight',
                icon: '⚔️',
                color: '#e74c3c',
                abilities: ['Sword Strike', 'Shield Bash', 'Charge'],
                startingStats: {
                    hp: 100,
                    maxHp: 100,
                    attack: 20,
                    defense: 15,
                    magic: 5
                }
            },
            archer: {
                name: 'Archer',
                icon: '🏹',
                color: '#27ae60',
                abilities: ['Arrow Shot', 'Multi Shot', 'Precise Aim'],
                startingStats: {
                    hp: 90,
                    maxHp: 90,
                    attack: 18,
                    defense: 12,
                    magic: 10
                }
            }
        };
    }

    createCharacter(name, characterClass, gradeLevel) {
        const classData = this.characterClasses[characterClass];
        
        this.player = {
            name: name,
            class: characterClass,
            classData: classData,
            gradeLevel: gradeLevel,
            level: 1,
            xp: 0,
            xpToNext: 100,
            coins: 0,
            stats: { ...classData.startingStats },
            inventory: [
                { name: 'Basic Sword', icon: '⚔️', type: 'weapon', count: 1 },
                { name: 'Wooden Shield', icon: '🛡️', type: 'armor', count: 1 }
            ],
            unlockedRegions: ['forest'],
            completedQuests: [],
            badges: []
        };

        this.saveCharacter();
        return this.player;
    }

    loadCharacter() {
        const saved = localStorage.getItem('megaMathCharacter');
        if (saved) {
            this.player = JSON.parse(saved);
            return this.player;
        }
        return null;
    }

    saveCharacter() {
        if (this.player) {
            localStorage.setItem('megaMathCharacter', JSON.stringify(this.player));
        }
    }

    addXP(amount) {
        if (!this.player) return false;
        
        this.player.xp += amount;
        let leveledUp = false;
        
        while (this.player.xp >= this.player.xpToNext) {
            this.player.xp -= this.player.xpToNext;
            this.player.level++;
            this.player.xpToNext = Math.floor(this.player.xpToNext * 1.2);
            leveledUp = true;
            
            // Increase stats on level up
            this.player.stats.maxHp += 10;
            this.player.stats.hp = this.player.stats.maxHp; // Full heal on level up
            this.player.stats.attack += 2;
            this.player.stats.defense += 1;
            this.player.stats.magic += 1;
        }
        
        this.saveCharacter();
        return leveledUp;
    }

    addCoins(amount) {
        if (!this.player) return;
        this.player.coins += amount;
        this.saveCharacter();
    }

    spendCoins(amount) {
        if (!this.player || this.player.coins < amount) return false;
        this.player.coins -= amount;
        this.saveCharacter();
        return true;
    }

    addItem(item) {
        if (!this.player) return;
        
        const existingItem = this.player.inventory.find(i => i.name === item.name);
        if (existingItem) {
            existingItem.count += item.count || 1;
        } else {
            this.player.inventory.push({
                name: item.name,
                icon: item.icon,
                type: item.type,
                count: item.count || 1
            });
        }
        this.saveCharacter();
    }

    removeItem(itemName, count = 1) {
        if (!this.player) return false;
        
        const itemIndex = this.player.inventory.findIndex(i => i.name === itemName);
        if (itemIndex === -1) return false;
        
        const item = this.player.inventory[itemIndex];
        if (item.count <= count) {
            this.player.inventory.splice(itemIndex, 1);
        } else {
            item.count -= count;
        }
        
        this.saveCharacter();
        return true;
    }

    unlockRegion(regionName) {
        if (!this.player) return;
        if (!this.player.unlockedRegions.includes(regionName)) {
            this.player.unlockedRegions.push(regionName);
            this.saveCharacter();
        }
    }

    completeQuest(questId) {
        if (!this.player) return;
        if (!this.player.completedQuests.includes(questId)) {
            this.player.completedQuests.push(questId);
            this.saveCharacter();
        }
    }

    addBadge(badgeName) {
        if (!this.player) return;
        if (!this.player.badges.includes(badgeName)) {
            this.player.badges.push(badgeName);
            this.saveCharacter();
        }
    }

    getPlayerStats() {
        if (!this.player) return null;
        
        return {
            name: this.player.name,
            class: this.player.classData.name,
            level: this.player.level,
            xp: this.player.xp,
            xpToNext: this.player.xpToNext,
            coins: this.player.coins,
            hp: this.player.stats.hp,
            maxHp: this.player.stats.maxHp,
            attack: this.player.stats.attack,
            defense: this.player.stats.defense,
            magic: this.player.stats.magic
        };
    }

    updateAvatar(characterClass) {
        const avatar = document.getElementById('character-avatar');
        const gameAvatar = document.getElementById('game-avatar');
        
        if (avatar) {
            avatar.className = `avatar ${characterClass}`;
        }
        if (gameAvatar) {
            gameAvatar.className = `avatar ${characterClass}`;
        }
    }

    // Character progression rewards
    getLevelRewards(level) {
        const rewards = {
            2: { coins: 50, item: { name: 'Health Potion', icon: '🧪', type: 'consumable', count: 2 } },
            3: { coins: 100, item: { name: 'Magic Ring', icon: '💍', type: 'accessory', count: 1 } },
            5: { coins: 200, item: { name: 'Steel Sword', icon: '⚔️', type: 'weapon', count: 1 } },
            7: { coins: 300, item: { name: 'Shield of Protection', icon: '🛡️', type: 'armor', count: 1 } },
            10: { coins: 500, item: { name: 'Crown of Wisdom', icon: '👑', type: 'accessory', count: 1 } }
        };
        
        return rewards[level] || null;
    }

    // Check if player can access a region
    canAccessRegion(regionName) {
        if (!this.player) return false;
        return this.player.unlockedRegions.includes(regionName);
    }

    // Get character display info for UI
    getDisplayInfo() {
        if (!this.player) return null;
        
        return {
            name: this.player.name,
            class: this.player.classData.name,
            icon: this.player.classData.icon,
            color: this.player.classData.color,
            level: this.player.level,
            xp: this.player.xp,
            xpToNext: this.player.xpToNext,
            coins: this.player.coins,
            hp: this.player.stats.hp,
            maxHp: this.player.stats.maxHp
        };
    }
}

// Export for use in other modules
window.CharacterSystem = CharacterSystem;
