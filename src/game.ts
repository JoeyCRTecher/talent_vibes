import { Player, Bullet, Invader, Barrier, PooBullet } from './entities.js';

export enum GameState {
    MENU,
    PLAYING,
    PAUSED,
    GAME_OVER
}

export class SpaceInvadersGame {
    private canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;
    private player!: Player;
    private bullets: Bullet[];
    private enemyBullets: Bullet[];
    private pooBullets: PooBullet[];
    private invaders: Invader[];
    private barriers: Barrier[];
    
    private gameState: GameState;
    private score: number;
    private lives: number;
    private level: number;
    private lastShot: number;
    private lastEnemyShot: number;
    private animationId: number;
    
    private keys: { [key: string]: boolean };
    
    // UI elements
    private scoreElement: HTMLElement;
    private livesElement: HTMLElement;
    private levelElement: HTMLElement;
    private gameOverElement: HTMLElement;
    private finalScoreElement: HTMLElement;
    private startButton: HTMLButtonElement;
    private pauseButton: HTMLButtonElement;
    private restartButton: HTMLButtonElement;

    constructor() {
        this.canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
        this.ctx = this.canvas.getContext('2d')!;
        
        this.gameState = GameState.MENU;
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.lastShot = 0;
        this.lastEnemyShot = 0;
        this.animationId = 0;
        
        this.keys = {};
        this.bullets = [];
        this.enemyBullets = [];
        this.pooBullets = [];
        this.invaders = [];
        this.barriers = [];
        
        // Initialize UI elements
        this.scoreElement = document.getElementById('score')!;
        this.livesElement = document.getElementById('lives')!;
        this.levelElement = document.getElementById('level')!;
        this.gameOverElement = document.getElementById('gameOver')!;
        this.finalScoreElement = document.getElementById('finalScore')!;
        this.startButton = document.getElementById('startButton') as HTMLButtonElement;
        this.pauseButton = document.getElementById('pauseButton') as HTMLButtonElement;
        this.restartButton = document.getElementById('restartButton') as HTMLButtonElement;
        
        this.initializePlayer();
        this.setupEventListeners();
        this.updateUI();
    }

    private initializePlayer(): void {
        this.player = new Player(
            this.canvas.width / 2 - 20,
            this.canvas.height - 50
        );
    }

    private setupEventListeners(): void {
        // Keyboard events
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            
            if (e.code === 'Space') {
                e.preventDefault();
                this.shoot();
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Button events
        this.startButton.addEventListener('click', () => this.startGame());
        this.pauseButton.addEventListener('click', () => this.togglePause());
        this.restartButton.addEventListener('click', () => this.restartGame());
        
        // Prevent space from scrolling the page
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
            }
        });
    }

    private createInvaders(): void {
        this.invaders = [];
        const wavePatterns = [
            'standard',   // Wave 1: Classic grid formation
            'zigzag',     // Wave 2: Zigzag movement
            'circular',   // Wave 3: Circular movement
            'wave',       // Wave 4: Wave motion
            'spiral',     // Wave 5: Spiral movement
            'diving',     // Wave 6: Diving attacks
            'mixed'       // Wave 7+: Mixed patterns
        ];
        
        const currentPattern = wavePatterns[Math.min(this.level - 1, wavePatterns.length - 1)];
        
        if (currentPattern === 'mixed') {
            this.createMixedWave();
        } else if (currentPattern === 'diving') {
            this.createDivingWave();
        } else if (currentPattern === 'spiral') {
            this.createSpiralWave();
        } else if (currentPattern === 'circular') {
            this.createCircularWave();
        } else {
            this.createPatternWave(currentPattern);
        }
    }

    private createPatternWave(pattern: string): void {
        const rows = pattern === 'zigzag' ? 3 : 5;
        const cols = pattern === 'wave' ? 8 : 10;
        const invaderWidth = 35;
        const invaderHeight = 25;
        const padding = pattern === 'wave' ? 15 : 10;
        const startX = (this.canvas.width - (cols * (invaderWidth + padding))) / 2;
        const startY = pattern === 'wave' ? 30 : 50;

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = startX + col * (invaderWidth + padding);
                const y = startY + row * (invaderHeight + padding);
                const type = Math.floor(row / 2) + 1;
                this.invaders.push(new Invader(x, y, type, pattern));
            }
        }
    }

    private createCircularWave(): void {
        // Create mice in circular formations
        const formations = 3;
        const micePerFormation = 8;
        
        for (let f = 0; f < formations; f++) {
            const centerX = 150 + f * 150;
            const centerY = 80 + f * 40;
            const radius = 40;
            
            for (let i = 0; i < micePerFormation; i++) {
                const angle = (i / micePerFormation) * Math.PI * 2;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius * 0.5;
                this.invaders.push(new Invader(x, y, f + 1, 'circular'));
            }
        }
    }

    private createSpiralWave(): void {
        // Create mice in spiral formations
        const spiralCount = 15;
        const centerX = this.canvas.width / 2;
        const centerY = 100;
        
        for (let i = 0; i < spiralCount; i++) {
            const angle = i * 0.8;
            const radius = i * 8;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius * 0.3;
            this.invaders.push(new Invader(x, y, 1, 'spiral'));
        }
    }

    private createDivingWave(): void {
        // Create fewer mice that dive aggressively
        const rows = 2;
        const cols = 6;
        const invaderWidth = 35;
        const invaderHeight = 25;
        const padding = 20;
        const startX = (this.canvas.width - (cols * (invaderWidth + padding))) / 2;
        const startY = 30;

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = startX + col * (invaderWidth + padding);
                const y = startY + row * (invaderHeight + padding * 2);
                this.invaders.push(new Invader(x, y, row + 1, 'diving'));
            }
        }
    }

    private createMixedWave(): void {
        // Mix of different patterns for advanced levels
        const patterns = ['zigzag', 'circular', 'wave', 'diving'];
        const micePerPattern = 6;
        
        patterns.forEach((pattern, index) => {
            for (let i = 0; i < micePerPattern; i++) {
                const x = 50 + (index * 120) + (i % 3) * 40;
                const y = 50 + Math.floor(i / 3) * 50;
                this.invaders.push(new Invader(x, y, index + 1, pattern));
            }
        });
    }

    private createBarriers(): void {
        this.barriers = [];
        const barrierCount = 4;
        const barrierSpacing = this.canvas.width / (barrierCount + 1);
        
        for (let i = 0; i < barrierCount; i++) {
            const x = barrierSpacing * (i + 1) - 30; // Center the barrier
            const y = this.canvas.height - 200;
            this.barriers.push(new Barrier(x, y));
        }
    }

    public startGame(): void {
        this.gameState = GameState.PLAYING;
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.bullets = [];
        this.enemyBullets = [];
        this.pooBullets = [];
        
        this.createInvaders();
        this.createBarriers();
        this.initializePlayer();
        
        this.startButton.disabled = true;
        this.pauseButton.disabled = false;
        
        this.updateUI();
        this.gameLoop();
    }

    private togglePause(): void {
        if (this.gameState === GameState.PLAYING) {
            this.gameState = GameState.PAUSED;
            this.pauseButton.textContent = 'Resume';
            cancelAnimationFrame(this.animationId);
        } else if (this.gameState === GameState.PAUSED) {
            this.gameState = GameState.PLAYING;
            this.pauseButton.textContent = 'Pause';
            this.gameLoop();
        }
    }

    private restartGame(): void {
        this.gameOverElement.classList.add('hidden');
        this.startButton.disabled = false;
        this.pauseButton.disabled = true;
        this.pauseButton.textContent = 'Pause';
        this.gameState = GameState.MENU;
        cancelAnimationFrame(this.animationId);
    }

    private shoot(): void {
        if (this.gameState !== GameState.PLAYING) return;
        
        const currentTime = Date.now();
        const shootCooldown = 250; // milliseconds
        
        if (currentTime - this.lastShot > shootCooldown) {
            const bulletX = this.player.position.x + this.player.size.width / 2 - 1.5;
            const bulletY = this.player.position.y;
            this.bullets.push(new Bullet(bulletX, bulletY, true));
            this.lastShot = currentTime;
        }
    }

    private enemyShoot(): void {
        const currentTime = Date.now();
        const shootCooldown = 1000 + Math.random() * 2000; // Random cooldown
        
        if (currentTime - this.lastEnemyShot > shootCooldown && this.invaders.length > 0) {
            // Pick a random invader from the bottom row
            const bottomInvaders = this.invaders.filter(invader => {
                return !this.invaders.some(other => 
                    other.position.x === invader.position.x && 
                    other.position.y > invader.position.y
                );
            });
            
            if (bottomInvaders.length > 0) {
                const shooter = bottomInvaders[Math.floor(Math.random() * bottomInvaders.length)];
                const bulletX = shooter.position.x + shooter.size.width / 2 - 1.5;
                const bulletY = shooter.position.y + shooter.size.height;
                this.enemyBullets.push(new Bullet(bulletX, bulletY, false));
                this.lastEnemyShot = currentTime;
            }
        }
    }

    private handleInput(): void {
        if (this.gameState !== GameState.PLAYING) return;
        
        // Update player animation
        this.player.update();
        
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) {
            this.player.moveLeft(this.canvas.width);
        }
        
        if (this.keys['ArrowRight'] || this.keys['KeyD']) {
            this.player.moveRight(this.canvas.width);
        }
    }

    private updateGame(): void {
        if (this.gameState !== GameState.PLAYING) return;
        
        // Update bullets
        this.bullets.forEach(bullet => bullet.update());
        this.enemyBullets.forEach(bullet => bullet.update());
        this.pooBullets.forEach(bullet => bullet.update());
        
        // Remove off-screen bullets
        this.bullets = this.bullets.filter(bullet => 
            !bullet.isOffScreen(this.canvas.width, this.canvas.height)
        );
        this.enemyBullets = this.enemyBullets.filter(bullet => 
            !bullet.isOffScreen(this.canvas.width, this.canvas.height)
        );
        this.pooBullets = this.pooBullets.filter(bullet => 
            !bullet.isOffScreen(this.canvas.width, this.canvas.height)
        );
        
        // Update invaders with their individual movement patterns
        this.invaders.forEach(invader => {
            invader.update();
        });
        
        // Handle cuddling behavior
        this.handleCuddlingBehavior();
        
        // Remove invaders that have moved off screen (for certain patterns)
        this.invaders = this.invaders.filter(invader => {
            return invader.position.y < this.canvas.height + 50 && 
                   invader.position.x > -50 && 
                   invader.position.x < this.canvas.width + 50;
        });
        
        // Handle standard movement pattern collision with edges
        const standardInvaders = this.invaders.filter(inv => inv.movementPattern === 'standard');
        let shouldMoveDown = false;
        
        standardInvaders.forEach(invader => {
            if (invader.shouldMoveDown(this.canvas.width)) {
                shouldMoveDown = true;
            }
        });
        
        if (shouldMoveDown) {
            standardInvaders.forEach(invader => invader.moveDown());
        }
        
        this.checkCollisions();
        this.enemyShoot();
        
        // Check win condition
        if (this.invaders.length === 0) {
            this.nextLevel();
        }
        
        // Check lose condition
        const invaderReachedBottom = this.invaders.some(invader => 
            invader.position.y + invader.size.height >= this.player.position.y
        );
        
        if (invaderReachedBottom || this.lives <= 0) {
            this.gameOver();
        }
    }

    private checkCollisions(): void {
        // Player bullets vs invaders
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            
            for (let j = this.invaders.length - 1; j >= 0; j--) {
                const invader = this.invaders[j];
                
                if (bullet.collidesWith(invader)) {
                    this.score += invader.points;
                    this.bullets.splice(i, 1);
                    this.invaders.splice(j, 1);
                    break;
                }
            }
        }
        
        // Player bullets vs barriers
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            
            for (let j = this.barriers.length - 1; j >= 0; j--) {
                const barrier = this.barriers[j];
                
                if (barrier.collidesWith(bullet)) {
                    barrier.takeDamage(bullet.position.x, bullet.position.y, bullet.size.width, bullet.size.height);
                    this.bullets.splice(i, 1);
                    
                    if (barrier.isDestroyed()) {
                        this.barriers.splice(j, 1);
                    }
                    break;
                }
            }
        }
        
        // Enemy bullets vs player
        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            const bullet = this.enemyBullets[i];
            
            if (bullet.collidesWith(this.player)) {
                this.lives--;
                this.enemyBullets.splice(i, 1);
            }
        }
        
        // Enemy bullets vs barriers
        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            const bullet = this.enemyBullets[i];
            
            for (let j = this.barriers.length - 1; j >= 0; j--) {
                const barrier = this.barriers[j];
                
                if (barrier.collidesWith(bullet)) {
                    barrier.takeDamage(bullet.position.x, bullet.position.y, bullet.size.width, bullet.size.height);
                    this.enemyBullets.splice(i, 1);
                    
                    if (barrier.isDestroyed()) {
                        this.barriers.splice(j, 1);
                    }
                    break;
                }
            }
        }
        
        // Poo bullets vs player
        for (let i = this.pooBullets.length - 1; i >= 0; i--) {
            const bullet = this.pooBullets[i];
            
            if (bullet.collidesWith(this.player)) {
                this.lives--;
                this.pooBullets.splice(i, 1);
            }
        }
        
        // Poo bullets vs barriers
        for (let i = this.pooBullets.length - 1; i >= 0; i--) {
            const bullet = this.pooBullets[i];
            
            for (let j = this.barriers.length - 1; j >= 0; j--) {
                const barrier = this.barriers[j];
                
                if (barrier.collidesWith(bullet)) {
                    barrier.takeDamage(bullet.position.x, bullet.position.y, bullet.size.width, bullet.size.height);
                    this.pooBullets.splice(i, 1);
                    
                    if (barrier.isDestroyed()) {
                        this.barriers.splice(j, 1);
                    }
                    break;
                }
            }
        }
    }

    private nextLevel(): void {
        this.level++;
        
        // Show wave information
        const waveNames = [
            'Standard Formation',
            'Zigzag Assault',
            'Circular Swarm',
            'Wave Motion',
            'Spiral Attack',
            'Diving Bombers',
            'Mixed Chaos'
        ];
        
        const waveName = waveNames[Math.min(this.level - 1, waveNames.length - 1)];
        console.log(`Wave ${this.level}: ${waveName}`);
        
        this.createInvaders();
        
        // Restore some barriers for higher levels
        if (this.barriers.length < 2 && this.level > 2) {
            this.createBarriers();
        }
        
        this.updateUI();
    }

    private gameOver(): void {
        this.gameState = GameState.GAME_OVER;
        this.finalScoreElement.textContent = this.score.toString();
        this.gameOverElement.classList.remove('hidden');
        this.startButton.disabled = false;
        this.pauseButton.disabled = true;
        cancelAnimationFrame(this.animationId);
    }

    private render(): void {
        // Clear canvas
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw stars background
        this.drawStars();
        
        if (this.gameState === GameState.MENU) {
            this.drawMenu();
            return;
        }
        
        // Draw game objects
        this.player.draw(this.ctx);
        this.bullets.forEach(bullet => bullet.draw(this.ctx));
        this.enemyBullets.forEach(bullet => bullet.draw(this.ctx));
        this.pooBullets.forEach(bullet => bullet.draw(this.ctx));
        this.invaders.forEach(invader => invader.draw(this.ctx));
        this.barriers.forEach(barrier => barrier.draw(this.ctx));
        
        if (this.gameState === GameState.PAUSED) {
            this.drawPauseOverlay();
        }
    }

    private drawStars(): void {
        this.ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 50; i++) {
            const x = (i * 37) % this.canvas.width;
            const y = (i * 23) % this.canvas.height;
            this.ctx.fillRect(x, y, 1, 1);
        }
    }

    private drawMenu(): void {
        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = '48px Courier New';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('CAT VS MICE', this.canvas.width / 2, this.canvas.height / 2 - 50);
        
        this.ctx.font = '24px Courier New';
        this.ctx.fillText('Press Start to Hunt with Arrows!', this.canvas.width / 2, this.canvas.height / 2 + 50);
    }

    private drawPauseOverlay(): void {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#ffff00';
        this.ctx.font = '48px Courier New';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PAUSED', this.canvas.width / 2, this.canvas.height / 2);
    }

    private updateUI(): void {
        this.scoreElement.textContent = this.score.toString();
        this.livesElement.textContent = this.lives.toString();
        
        const waveNames = [
            'Standard', 'Zigzag', 'Circular', 'Wave', 'Spiral', 'Diving', 'Mixed'
        ];
        const waveName = waveNames[Math.min(this.level - 1, waveNames.length - 1)];
        this.levelElement.textContent = `${this.level} (${waveName})`;
    }

    private handleCuddlingBehavior(): void {
        const normalMice = this.invaders.filter(inv => !inv.isCuddling && !inv.isAngry);
        
        // Random chance for mice to start cuddling (very low probability each frame)
        if (normalMice.length >= 2 && Math.random() < 0.001) {
            // Pick two random mice that are close to each other
            for (let i = 0; i < normalMice.length; i++) {
                for (let j = i + 1; j < normalMice.length; j++) {
                    const mouse1 = normalMice[i];
                    const mouse2 = normalMice[j];
                    const distance = Math.sqrt(
                        (mouse1.position.x - mouse2.position.x) ** 2 + 
                        (mouse1.position.y - mouse2.position.y) ** 2
                    );
                    
                    // If mice are close enough, start cuddling
                    if (distance < 60) {
                        mouse1.isCuddling = true;
                        mouse2.isCuddling = true;
                        mouse1.cuddlePartner = mouse2;
                        mouse2.cuddlePartner = mouse1;
                        
                        // Set timer for how long they cuddle (2-4 seconds)
                        mouse1.cuddleTimer = 120 + Math.random() * 120;
                        mouse2.cuddleTimer = mouse1.cuddleTimer;
                        
                        return; // Only one pair per frame
                    }
                }
            }
        }
        
        // Update cuddling mice
        this.invaders.forEach(invader => {
            if (invader.isCuddling && invader.cuddlePartner) {
                // Move towards partner
                const partner = invader.cuddlePartner;
                const dx = partner.position.x - invader.position.x;
                const dy = partner.position.y - invader.position.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance > 25) {
                    invader.position.x += (dx / distance) * 0.5;
                    invader.position.y += (dy / distance) * 0.5;
                }
                
                // Countdown cuddle timer
                invader.cuddleTimer--;
                if (invader.cuddleTimer <= 0) {
                    // Stop cuddling and become angry
                    invader.isCuddling = false;
                    invader.isAngry = true;
                    invader.cuddlePartner = null;
                    invader.angryTimer = 180; // Be angry for 3 seconds
                    
                    // Stop partner's cuddling too
                    if (partner) {
                        partner.isCuddling = false;
                        partner.isAngry = true;
                        partner.cuddlePartner = null;
                        partner.angryTimer = 180;
                    }
                }
            }
            
            // Handle angry mice shooting poo
            if (invader.isAngry) {
                invader.angryTimer--;
                
                // Shoot poo occasionally while angry
                if (Math.random() < 0.05) { // 5% chance per frame
                    const pooBullet = new PooBullet(
                        invader.position.x + invader.size.width / 2,
                        invader.position.y + invader.size.height
                    );
                    this.pooBullets.push(pooBullet);
                }
                
                // Stop being angry after timer expires
                if (invader.angryTimer <= 0) {
                    invader.isAngry = false;
                }
            }
        });
    }

    private gameLoop(): void {
        this.handleInput();
        this.updateGame();
        this.render();
        this.updateUI();
        
        if (this.gameState === GameState.PLAYING) {
            this.animationId = requestAnimationFrame(() => this.gameLoop());
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new SpaceInvadersGame();
});
