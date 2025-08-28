# Cat vs Mice 🐱🐭

A thrilling Space Invaders-style game where a cat hunts mice with arrows! Built with HTML5 Canvas and TypeScript.

## 🎮 Game Features

- **Unique Theme**: Play as a cat hunting mice instead of traditional space invaders
- **Multiple Wave Patterns**: 7 different enemy formations and movement patterns
  - Standard Formation
  - Zigzag Assault  
  - Circular Swarm
  - Wave Motion
  - Spiral Attack
  - Diving Bombers
  - Mixed Chaos
- **Cuddling Behavior**: Mice can randomly start cuddling, then become angry and shoot poo bullets!
- **Destructible Barriers**: Strategic defense elements that can be damaged
- **Progressive Difficulty**: Each level introduces new challenges
- **Score System**: Points for hunting different types of mice
- **Lives System**: Three lives to survive the mouse invasion
- **Smooth Controls**: Responsive keyboard input with cooldowns
- **Pause Functionality**: Pause and resume anytime

## 🕹️ Controls

- **← / →** or **A / D**: Move the cat left/right
- **SPACE**: Shoot arrows to hunt mice
- **Start Button**: Begin the hunt
- **Pause Button**: Pause/resume the game

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Installation

1. Clone or download this project
2. Open a terminal in the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Building the Project

To compile TypeScript to JavaScript:
```bash
npm run build
```

To build and watch for changes during development:
```bash
npm run build:watch
```

### Running the Game

1. Build the project first:
   ```bash
   npm run build
   ```

2. Start a local server:
   ```bash
   npm run serve
   ```

3. The game will open in your browser at `http://localhost:3000`

For development with auto-rebuild:
```bash
npm run dev
```

### Manual Setup (Alternative)

If you prefer not to use npm, you can:

1. Compile TypeScript manually:
   ```bash
   tsc
   ```

2. Open `index.html` in a web browser

## 🎯 Game Rules

1. **Objective**: Hunt all mice to advance to the next wave
2. **Lives**: You start with 3 lives as the cat
3. **Losing Lives**: You lose a life when hit by enemy bullets or poo
4. **Game Over**: Game ends when you lose all lives or mice reach the bottom
5. **Scoring**: Different mouse types give different points
6. **Barriers**: Use barriers for protection, but they take damage from projectiles
7. **Special Behavior**: Watch out for cuddling mice - they become angry and dangerous!

## 🎮 Wave Patterns

1. **Standard Formation**: Classic grid formation
2. **Zigzag Assault**: Mice move in zigzag patterns
3. **Circular Swarm**: Mice move in circular formations
4. **Wave Motion**: Mice move in wave-like patterns
5. **Spiral Attack**: Mice spiral towards you
6. **Diving Bombers**: Aggressive diving attacks
7. **Mixed Chaos**: Combination of all patterns

## 📁 Project Structure

```
cat-vs-mice/
├── src/
│   ├── entities.ts      # Game objects (Player, Invader, Bullet, etc.)
│   └── game.ts          # Main game logic and loop
├── dist/                # Compiled JavaScript (generated)
├── index.html           # Main HTML file
├── style.css            # Game styling
├── package.json         # Project configuration
├── tsconfig.json        # TypeScript configuration
├── .gitignore           # Git ignore file
└── README.md            # This file
```

## 🛠️ Technologies Used

- **TypeScript**: For type-safe game logic
- **HTML5 Canvas**: For 2D graphics rendering
- **CSS3**: For styling and visual effects
- **Modern JavaScript**: ES2020 features

## 🚧 Development

### Code Organization

- `entities.ts`: Contains all game object classes (Player, Invader, Bullet, Barrier, PooBullet)
- `game.ts`: Main game class with game loop, input handling, collision detection, and AI behaviors

### Adding Features

The code is modular and extensible. You can easily add:
- New mouse types and behaviors
- Power-ups for the cat
- Sound effects
- New wave patterns
- Different weapons or abilities
- Particle effects

## 🌐 Browser Compatibility

This game works in modern browsers that support:
- HTML5 Canvas
- ES2020 JavaScript features
- RequestAnimationFrame API

## 📝 License

MIT License - Feel free to use this code for your own projects!

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve the game!
- CSS3

Tested in Chrome, Firefox, Safari, and Edge.

## License

MIT License - feel free to modify and distribute!
