# 🌟 Mega Math - Educational RPG

An educational role-playing game designed for students aged 6-18, combining math problem-solving with fantasy adventure elements. Players create characters, explore magical worlds, battle creatures, and level up by answering math questions correctly.

## 🎮 Game Features

### Core Gameplay
- **Character Creation**: Customize avatars with names, classes (Wizard, Knight, Archer), and grade levels
- **Fantasy World**: Explore three magical regions (Enchanted Forest, Fire Mountain, Frozen Peaks)
- **Turn-Based Combat**: Battle creatures by solving math problems
- **Progression System**: Gain XP, level up, unlock new regions and abilities
- **Rewards**: Earn coins, items, and badges for correct answers

### Educational Content
- **Comprehensive Math Coverage**: Problems tailored to grades 1-12 (ages 6-18)
- **Elementary Math**: Addition, subtraction, multiplication, division, fractions, decimals, percentages
- **Advanced Topics**: Algebra, geometry, statistics, trigonometry, calculus
- **Adaptive Difficulty**: Problems scale with player level and grade
- **Immediate Feedback**: Learn from mistakes with detailed explanations

### Accessibility Features
- **Kid-Friendly UI**: Large buttons, clear fonts, intuitive navigation
- **Keyboard Support**: Full keyboard navigation and shortcuts
- **High Contrast**: Support for high contrast mode
- **Reduced Motion**: Respects user motion preferences
- **Screen Reader**: ARIA labels and semantic HTML

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Or run a local server:
   ```bash
   python3 -m http.server 8000
   # Then visit http://localhost:8000
   ```

### First Time Setup
1. **Create Your Hero**: Choose a name, class, and grade level
2. **Start Adventure**: Begin in the Enchanted Forest
3. **Battle Creatures**: Solve math problems to defeat enemies
4. **Level Up**: Gain XP and unlock new regions

## 🎯 How to Play

### Character Creation
- **Name**: Choose a unique hero name (2-12 characters)
- **Class**: Select from Wizard 🧙‍♂️, Knight ⚔️, or Archer 🏹
- **Grade Level**: Choose your math difficulty (Grades 1-12)

## 📖 Complete Grade Level Coverage

### Elementary School (Grades 1-5)
- **Grade 1 (Ages 6-7)**: Addition, Subtraction (1-10)
- **Grade 2 (Ages 7-8)**: Addition, Subtraction, Multiplication (1-20)
- **Grade 3 (Ages 8-9)**: All operations, Division (1-50)
- **Grade 4 (Ages 9-10)**: All operations, Fractions (1-100)
- **Grade 5 (Ages 10-11)**: All operations, Fractions, Decimals (1-200)

### Middle School (Grades 6-8)
- **Grade 6 (Ages 11-12)**: All operations, Fractions, Decimals, Percentages (1-500)
- **Grade 7 (Ages 12-13)**: All operations + Basic Algebra (1-1000)
- **Grade 8 (Ages 13-14)**: All operations + Algebra + Basic Geometry (1-2000)

### High School (Grades 9-12)
- **Grade 9 (Ages 14-15)**: Algebra (Basic & Intermediate), Geometry, Statistics, Trigonometry (1-5000)
- **Grade 10 (Ages 15-16)**: Advanced Algebra, Advanced Geometry, Statistics, Trigonometry (1-10000)
- **Grade 11 (Ages 16-17)**: Advanced Algebra, Advanced Geometry, Advanced Statistics, Trigonometry, Basic Calculus (1-50000)
- **Grade 12 (Ages 17-18)**: Advanced Algebra, Advanced Geometry, Advanced Statistics, Advanced Trigonometry, Calculus (1-100000)

### Math Topics Covered
- **Arithmetic**: Addition, Subtraction, Multiplication, Division
- **Number Systems**: Fractions, Decimals, Percentages
- **Algebra**: Linear equations, Quadratic equations, Systems of equations
- **Geometry**: Area, Perimeter, Volume, Pythagorean theorem, Trigonometry
- **Statistics**: Mean, Median, Mode, Probability, Expected value
- **Trigonometry**: Sine, Cosine, Tangent functions
- **Calculus**: Derivatives, Basic integration

### Combat System
1. **Encounter Enemy**: Enter a region to find creatures
2. **Solve Math Problems**: Answer correctly to attack
3. **Defeat Enemies**: Reduce enemy HP to zero
4. **Gain Rewards**: Earn XP, coins, and items

### Progression
- **Level Up**: Gain XP to increase your level
- **Unlock Regions**: Complete areas to access new challenges
- **Collect Items**: Find weapons, armor, and magical items
- **Earn Badges**: Complete achievements and quests

## 🏗️ Technical Architecture

### File Structure
```
Mega-Math/
├── index.html          # Main HTML structure
├── styles.css          # Game styling and responsive design
├── main.js            # UI interactions and game initialization
├── game-engine.js     # Core game logic and state management
├── character-system.js # Player character management
├── combat-system.js   # Battle mechanics and enemy AI
├── math-engine.js     # Math problem generation and validation
└── README.md          # This documentation
```

### Core Systems

#### Math Engine (`math-engine.js`)
- Generates grade-appropriate math problems
- Supports multiple operation types
- Scales difficulty with player level
- Provides immediate feedback and explanations

#### Character System (`character-system.js`)
- Manages player data and progression
- Handles XP, leveling, and stat increases
- Manages inventory and items
- Saves/loads character data

#### Combat System (`combat-system.js`)
- Turn-based battle mechanics
- Enemy scaling and AI
- Special abilities and spells
- Battle state management

#### Game Engine (`game-engine.js`)
- Main game loop and state management
- Screen transitions and UI updates
- Quest and achievement systems
- Save/load functionality

## 🎨 Customization

### Adding New Math Problems
```javascript
// In math-engine.js, add new problem types
generateCustomProblem(range) {
    // Your custom problem logic here
    return {
        num1: a,
        num2: b,
        operator: 'custom',
        answer: result,
        display: `${a} custom ${b} = ?`,
        type: 'custom'
    };
}
```

### Adding New Regions
```javascript
// In game-engine.js, add to regions object
newRegion: {
    name: 'Your Region',
    icon: '🏰',
    description: 'Description here',
    unlocked: false,
    enemies: ['Enemy1', 'Enemy2'],
    quests: [/* quest objects */]
}
```

### Adding New Character Classes
```javascript
// In character-system.js, add to characterClasses
newClass: {
    name: 'Your Class',
    icon: '🎭',
    color: '#color',
    abilities: ['Ability1', 'Ability2'],
    startingStats: {
        hp: 100,
        maxHp: 100,
        attack: 15,
        defense: 10,
        magic: 12
    }
}
```

## 🐛 Troubleshooting

### Common Issues
1. **Game won't load**: Check browser console for errors
2. **Character not saving**: Ensure localStorage is enabled
3. **Math problems too easy/hard**: Adjust grade level in character creation
4. **Performance issues**: Close other browser tabs, check system resources

### Browser Compatibility
- Chrome 60+ ✅
- Firefox 55+ ✅
- Safari 12+ ✅
- Edge 79+ ✅

## 🔮 Future Enhancements

### Planned Features
- [ ] Multiplayer battles
- [ ] More character customization
- [ ] Additional math topics (geometry, algebra)
- [ ] Sound effects and music
- [ ] Mobile app version
- [ ] Teacher dashboard
- [ ] Progress tracking and analytics

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📚 Educational Standards

This game aligns with Common Core Math Standards for all grade levels:

### Elementary (Grades 1-5)
- **Grade 1**: Operations and Algebraic Thinking
- **Grade 2**: Number and Operations in Base Ten
- **Grade 3**: Operations and Algebraic Thinking
- **Grade 4**: Number and Operations—Fractions
- **Grade 5**: Number and Operations—Fractions

### Middle School (Grades 6-8)
- **Grade 6**: Ratios and Proportional Relationships
- **Grade 7**: Expressions and Equations
- **Grade 8**: Functions, Geometry, Statistics and Probability

### High School (Grades 9-12)
- **Grade 9**: Algebra I - Linear and Quadratic Functions
- **Grade 10**: Geometry - Shapes, Area, Volume, Trigonometry
- **Grade 11**: Algebra II - Polynomials, Statistics, Trigonometry
- **Grade 12**: Pre-Calculus - Advanced Functions, Limits, Derivatives

## 🏆 Learning Outcomes

Students will:
- Practice grade-appropriate math skills
- Develop problem-solving strategies
- Build confidence in math abilities
- Learn through engaging gameplay
- Track their progress and achievements

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For questions, bug reports, or feature requests, please open an issue on GitHub.

---

**Happy Learning and Gaming! 🌟**
