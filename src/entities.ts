// Game entities and types
export interface Position {
    x: number;
    y: number;
}

export interface Size {
    width: number;
    height: number;
}

export class GameObject {
    position: Position;
    size: Size;
    velocity: Position;
    color: string;

    constructor(x: number, y: number, width: number, height: number, color: string = '#00ff00') {
        this.position = { x, y };
        this.size = { width, height };
        this.velocity = { x: 0, y: 0 };
        this.color = color;
    }

    update(): void {
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
    }

    draw(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.position.x, this.position.y, this.size.width, this.size.height);
    }

    collidesWith(other: GameObject): boolean {
        return this.position.x < other.position.x + other.size.width &&
               this.position.x + this.size.width > other.position.x &&
               this.position.y < other.position.y + other.size.height &&
               this.position.y + this.size.height > other.position.y;
    }

    isOffScreen(canvasWidth: number, canvasHeight: number): boolean {
        return this.position.x + this.size.width < 0 ||
               this.position.x > canvasWidth ||
               this.position.y + this.size.height < 0 ||
               this.position.y > canvasHeight;
    }
}

export class Player extends GameObject {
    speed: number;
    animationFrame: number;

    constructor(x: number, y: number) {
        super(x, y, 50, 40, '#ff6600');
        this.speed = 6;
        this.animationFrame = 0;
    }

    update(): void {
        super.update();
        this.animationFrame += 0.2;
    }

    draw(ctx: CanvasRenderingContext2D): void {
        const centerX = this.position.x + this.size.width / 2;
        const centerY = this.position.y + this.size.height / 2;
        
        // Cat body (main oval) - softer and rounder
        ctx.fillStyle = '#ff9966';
        ctx.beginPath();
        ctx.ellipse(centerX, centerY + 8, 22, 16, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        // Cat head (bigger and rounder for cuteness)
        ctx.fillStyle = '#ffaa77';
        ctx.beginPath();
        ctx.arc(centerX, centerY - 5, 22, 0, 2 * Math.PI);
        ctx.fill();
        
        // Cat ears (more rounded and cute)
        ctx.fillStyle = '#ff8855';
        ctx.beginPath();
        ctx.ellipse(centerX - 15, centerY - 20, 8, 12, -0.3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX + 15, centerY - 20, 8, 12, 0.3, 0, 2 * Math.PI);
        ctx.fill();
        
        // Inner ears (pink and cute)
        ctx.fillStyle = '#ffbbcc';
        ctx.beginPath();
        ctx.ellipse(centerX - 15, centerY - 18, 4, 6, -0.3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX + 15, centerY - 18, 4, 6, 0.3, 0, 2 * Math.PI);
        ctx.fill();
        
        // Cat stripes (softer orange stripes)
        ctx.fillStyle = '#ff7744';
        ctx.beginPath();
        ctx.ellipse(centerX - 12, centerY - 8, 3, 8, 0.5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX + 12, centerY - 8, 3, 8, -0.5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX, centerY - 15, 2, 6, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        // Big cute eyes (animated blinking)
        const eyeHeight = Math.sin(this.animationFrame * 0.3) > 0.9 ? 2 : 8;
        const eyeY = centerY - 12;
        
        // Eye whites (bigger for cuteness)
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(centerX - 8, eyeY, 6, eyeHeight / 2 + 2, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX + 8, eyeY, 6, eyeHeight / 2 + 2, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        if (eyeHeight > 4) {
            // Big cute pupils with sparkles
            ctx.fillStyle = '#004400';
            ctx.beginPath();
            ctx.ellipse(centerX - 8, eyeY, 4, 6, 0, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(centerX + 8, eyeY, 4, 6, 0, 0, 2 * Math.PI);
            ctx.fill();
            
            // Eye sparkles for extra cuteness
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(centerX - 6, eyeY - 2, 1.5, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(centerX + 10, eyeY - 2, 1.5, 0, 2 * Math.PI);
            ctx.fill();
            
            // Smaller sparkles
            ctx.beginPath();
            ctx.arc(centerX - 10, eyeY + 1, 0.8, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(centerX + 6, eyeY + 1, 0.8, 0, 2 * Math.PI);
            ctx.fill();
        }
        
        // Cute pink nose (heart-shaped)
        ctx.fillStyle = '#ff99bb';
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - 2);
        ctx.quadraticCurveTo(centerX - 3, centerY - 5, centerX - 1.5, centerY - 3);
        ctx.quadraticCurveTo(centerX, centerY - 4, centerX + 1.5, centerY - 3);
        ctx.quadraticCurveTo(centerX + 3, centerY - 5, centerX, centerY - 2);
        ctx.fill();
        
        // Cute mouth (kawaii style)
        ctx.strokeStyle = '#ff6644';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(centerX - 4, centerY + 2, 3, 0, Math.PI);
        ctx.arc(centerX + 4, centerY + 2, 3, 0, Math.PI);
        ctx.stroke();
        
        // Cute cheek blushes
        ctx.fillStyle = '#ffaacc';
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.ellipse(centerX - 18, centerY - 2, 4, 3, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX + 18, centerY - 2, 4, 3, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1;
        
        // Whiskers (more delicate and cute)
        const whiskerMove = Math.sin(this.animationFrame * 2) * 1;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        // Left whiskers
        ctx.moveTo(centerX - 22, centerY - 5 + whiskerMove);
        ctx.lineTo(centerX - 14, centerY - 3);
        ctx.moveTo(centerX - 22, centerY + whiskerMove);
        ctx.lineTo(centerX - 14, centerY + 1);
        // Right whiskers
        ctx.moveTo(centerX + 14, centerY - 3);
        ctx.lineTo(centerX + 22, centerY - 5 - whiskerMove);
        ctx.moveTo(centerX + 14, centerY + 1);
        ctx.lineTo(centerX + 22, centerY - whiskerMove);
        ctx.stroke();
        
        // Cute little paws
        ctx.fillStyle = '#ff8855';
        ctx.beginPath();
        ctx.ellipse(centerX - 14, centerY + 20, 7, 5, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX + 14, centerY + 20, 7, 5, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        // Paw pads (extra cute detail)
        ctx.fillStyle = '#ff6644';
        ctx.beginPath();
        ctx.arc(centerX - 14, centerY + 20, 2, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(centerX + 14, centerY + 20, 2, 0, 2 * Math.PI);
        ctx.fill();
        
        // Soft glow effect
        ctx.shadowColor = '#ffaa77';
        ctx.shadowBlur = 20;
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }

    moveLeft(canvasWidth: number): void {
        this.position.x = Math.max(0, this.position.x - this.speed);
    }

    moveRight(canvasWidth: number): void {
        this.position.x = Math.min(canvasWidth - this.size.width, this.position.x + this.speed);
    }
}

export class Bullet extends GameObject {
    animationFrame: number;
    
    constructor(x: number, y: number, isPlayerBullet: boolean = true) {
        super(x, y, 6, 16, isPlayerBullet ? '#8B4513' : '#654321');
        this.velocity.y = isPlayerBullet ? -12 : 5;
        this.animationFrame = 0;
    }

    update(): void {
        super.update();
        this.animationFrame += 0.2;
    }

    draw(ctx: CanvasRenderingContext2D): void {
        const centerX = this.position.x + this.size.width / 2;
        const centerY = this.position.y + this.size.height / 2;
        
        if (this.velocity.y < 0) {
            // Player arrow - pointing upward
            ctx.save();
            ctx.translate(centerX, centerY);
            
            // Arrow shaft
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(-1, -6, 2, 12);
            
            // Arrow head (pointing up)
            ctx.fillStyle = '#C0C0C0';
            ctx.beginPath();
            ctx.moveTo(0, -8);
            ctx.lineTo(-4, -4);
            ctx.lineTo(-1, -4);
            ctx.lineTo(-1, -2);
            ctx.lineTo(1, -2);
            ctx.lineTo(1, -4);
            ctx.lineTo(4, -4);
            ctx.closePath();
            ctx.fill();
            
            // Arrow fletching (feathers)
            ctx.fillStyle = '#FF6B6B';
            ctx.beginPath();
            ctx.moveTo(-2, 6);
            ctx.lineTo(-4, 4);
            ctx.lineTo(-1, 2);
            ctx.lineTo(-1, 6);
            ctx.closePath();
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(2, 6);
            ctx.lineTo(4, 4);
            ctx.lineTo(1, 2);
            ctx.lineTo(1, 6);
            ctx.closePath();
            ctx.fill();
            
            // Arrow glow
            ctx.shadowColor = '#FFD700';
            ctx.shadowBlur = 8;
            ctx.globalAlpha = 0.6;
            ctx.fillRect(-2, -8, 4, 16);
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
            
            ctx.restore();
        } else {
            // Enemy arrow - pointing downward
            ctx.save();
            ctx.translate(centerX, centerY);
            
            // Arrow shaft
            ctx.fillStyle = '#654321';
            ctx.fillRect(-1, -6, 2, 12);
            
            // Arrow head (pointing down)
            ctx.fillStyle = '#8B0000';
            ctx.beginPath();
            ctx.moveTo(0, 8);
            ctx.lineTo(-4, 4);
            ctx.lineTo(-1, 4);
            ctx.lineTo(-1, 2);
            ctx.lineTo(1, 2);
            ctx.lineTo(1, 4);
            ctx.lineTo(4, 4);
            ctx.closePath();
            ctx.fill();
            
            // Arrow fletching (feathers)
            ctx.fillStyle = '#8B0000';
            ctx.beginPath();
            ctx.moveTo(-2, -6);
            ctx.lineTo(-4, -4);
            ctx.lineTo(-1, -2);
            ctx.lineTo(-1, -6);
            ctx.closePath();
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(2, -6);
            ctx.lineTo(4, -4);
            ctx.lineTo(1, -2);
            ctx.lineTo(1, -6);
            ctx.closePath();
            ctx.fill();
            
            // Arrow glow
            ctx.shadowColor = '#FF4444';
            ctx.shadowBlur = 6;
            ctx.globalAlpha = 0.5;
            ctx.fillRect(-2, -8, 4, 16);
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
            
            ctx.restore();
        }
    }
}

export class PooBullet extends GameObject {
    animationFrame: number;
    
    constructor(x: number, y: number) {
        super(x, y, 8, 8, '#8B4513');
        this.velocity.y = 6; // Fast downward movement
        this.animationFrame = 0;
    }

    update(): void {
        super.update();
        this.animationFrame += 0.4;
        
        // Add some wiggle to the poo for comedic effect
        this.position.x += Math.sin(this.animationFrame) * 0.5;
    }

    draw(ctx: CanvasRenderingContext2D): void {
        const centerX = this.position.x + this.size.width / 2;
        const centerY = this.position.y + this.size.height / 2;
        
        // Draw brown poo bullet
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(this.animationFrame * 0.5); // Slow rotation
        
        // Main poo body
        ctx.fillStyle = '#654321';
        ctx.beginPath();
        ctx.ellipse(0, 0, 4, 3, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        // Poo lumps for texture
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.ellipse(-2, -1, 2, 1.5, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.beginPath();
        ctx.ellipse(2, 1, 1.5, 1, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.beginPath();
        ctx.ellipse(0, 2, 1, 1, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        // Stink lines for comedy
        ctx.strokeStyle = '#90EE90';
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.7;
        const stinkOffset = Math.sin(this.animationFrame * 2) * 2;
        
        ctx.beginPath();
        ctx.moveTo(-3, -5 + stinkOffset);
        ctx.quadraticCurveTo(-2, -7 + stinkOffset, -1, -5 + stinkOffset);
        ctx.moveTo(1, -6 + stinkOffset);
        ctx.quadraticCurveTo(2, -8 + stinkOffset, 3, -6 + stinkOffset);
        ctx.stroke();
        
        ctx.globalAlpha = 1;
        
        // Brown glow effect
        ctx.shadowColor = '#8B4513';
        ctx.shadowBlur = 6;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 5, 4, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        
        ctx.restore();
    }
}

export class Invader extends GameObject {
    points: number;
    moveDirection: number;
    animationFrame: number;
    mouseType: number;
    movementPattern: string;
    patternData: any;
    isCuddling: boolean;
    cuddlePartner: Invader | null;
    cuddleTime: number;
    cuddleTimer: number;
    isAngry: boolean;
    angryTimer: number;
    lastPooShot: number;

    constructor(x: number, y: number, type: number = 1, pattern: string = 'standard') {
        super(x, y, 35, 25, '#666666');
        this.points = type * 10;
        this.moveDirection = 1;
        this.velocity.x = 0.8;
        this.animationFrame = Math.random() * Math.PI * 2;
        this.mouseType = type;
        this.movementPattern = pattern;
        this.patternData = { originalX: x, originalY: y, time: 0 };
        this.isCuddling = false;
        this.cuddlePartner = null;
        this.cuddleTime = 0;
        this.cuddleTimer = 0;
        this.isAngry = false;
        this.angryTimer = 0;
        this.lastPooShot = 0;
        
        // Set different colors based on movement pattern
        switch (pattern) {
            case 'zigzag':
                this.color = '#aa4444'; // Red mice
                break;
            case 'circular':
                this.color = '#4444aa'; // Blue mice
                break;
            case 'wave':
                this.color = '#44aa44'; // Green mice
                break;
            case 'spiral':
                this.color = '#aa44aa'; // Purple mice
                break;
            case 'diving':
                this.color = '#aaaa44'; // Yellow mice
                break;
            default:
                this.color = '#666666'; // Gray mice (standard)
        }
    }

    update(): void {
        this.animationFrame += 0.15;
        this.patternData.time += 0.02;
        
        // Handle cuddling behavior
        if (this.isCuddling) {
            this.updateCuddling();
        } else if (!this.isAngry) {
            // Normal movement patterns when not cuddling or angry
            switch (this.movementPattern) {
                case 'zigzag':
                    this.updateZigzagMovement();
                    break;
                case 'circular':
                    this.updateCircularMovement();
                    break;
                case 'wave':
                    this.updateWaveMovement();
                    break;
                case 'spiral':
                    this.updateSpiralMovement();
                    break;
                case 'diving':
                    this.updateDivingMovement();
                    break;
                default:
                    this.updateStandardMovement();
            }
        } else {
            // Angry movement - more aggressive
            this.updateAngryMovement();
        }
    }

    private updateCuddling(): void {
        this.cuddleTime++;
        
        if (this.cuddlePartner && !this.cuddlePartner.isCuddling) {
            // Partner stopped cuddling, stop cuddling
            this.stopCuddling();
            return;
        }
        
        if (this.cuddlePartner) {
            // Move towards partner for cuddling
            const partnerCenterX = this.cuddlePartner.position.x + this.cuddlePartner.size.width / 2;
            const partnerCenterY = this.cuddlePartner.position.y + this.cuddlePartner.size.height / 2;
            const myCenterX = this.position.x + this.size.width / 2;
            const myCenterY = this.position.y + this.size.height / 2;
            
            const distance = Math.sqrt((partnerCenterX - myCenterX) ** 2 + (partnerCenterY - myCenterY) ** 2);
            
            if (distance > 20) {
                // Move closer to partner
                const moveSpeed = 1;
                this.position.x += (partnerCenterX - myCenterX) * moveSpeed / distance;
                this.position.y += (partnerCenterY - myCenterY) * moveSpeed / distance;
            }
            
            // After cuddling for a while, become angry
            if (this.cuddleTime > 180) { // 3 seconds at 60fps
                this.becomeAngry();
            }
        }
    }

    private updateAngryMovement(): void {
        // More aggressive movement when angry
        this.position.x += this.velocity.x * 1.5;
        this.position.y += Math.sin(this.patternData.time * 10) * 3; // Erratic movement
        
        // Gradually move downward more aggressively
        this.position.y += 0.5;
    }

    startCuddling(partner: Invader): void {
        this.isCuddling = true;
        this.cuddlePartner = partner;
        this.cuddleTime = 0;
        
        // Change color to pink when cuddling (aww!)
        this.color = '#ffaaaa';
    }

    stopCuddling(): void {
        this.isCuddling = false;
        this.cuddlePartner = null;
        this.cuddleTime = 0;
        
        // Restore original color
        this.restoreOriginalColor();
    }

    becomeAngry(): void {
        this.isAngry = true;
        this.isCuddling = false;
        this.cuddlePartner = null;
        
        // Change color to angry red
        this.color = '#cc2222';
        
        // Increase points when angry (harder to kill)
        this.points *= 2;
    }

    private restoreOriginalColor(): void {
        switch (this.movementPattern) {
            case 'zigzag':
                this.color = '#aa4444';
                break;
            case 'circular':
                this.color = '#4444aa';
                break;
            case 'wave':
                this.color = '#44aa44';
                break;
            case 'spiral':
                this.color = '#aa44aa';
                break;
            case 'diving':
                this.color = '#aaaa44';
                break;
            default:
                this.color = '#666666';
        }
    }

    canShootPoo(): boolean {
        const currentTime = Date.now();
        return this.isAngry && (currentTime - this.lastPooShot > 1500); // 1.5 second cooldown
    }

    shootPoo(): void {
        this.lastPooShot = Date.now();
    }

    private updateStandardMovement(): void {
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
    }

    private updateZigzagMovement(): void {
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y + Math.sin(this.patternData.time * 8) * 2;
    }

    private updateCircularMovement(): void {
        const radius = 30;
        const centerX = this.patternData.originalX + this.velocity.x * this.patternData.time * 50;
        const centerY = this.patternData.originalY;
        
        this.position.x = centerX + Math.cos(this.patternData.time * 4) * radius;
        this.position.y = centerY + Math.sin(this.patternData.time * 4) * radius * 0.5;
        
        // Move the whole pattern slowly downward
        this.patternData.originalY += 0.3;
    }

    private updateWaveMovement(): void {
        this.position.x += this.velocity.x;
        this.position.y = this.patternData.originalY + Math.sin(this.position.x * 0.05 + this.patternData.time * 3) * 40;
        
        // Gradually move down
        this.patternData.originalY += 0.2;
    }

    private updateSpiralMovement(): void {
        const spiralRadius = 20 + this.patternData.time * 10;
        const spiralSpeed = this.patternData.time * 3;
        
        this.position.x = this.patternData.originalX + Math.cos(spiralSpeed) * spiralRadius;
        this.position.y = this.patternData.originalY + Math.sin(spiralSpeed) * spiralRadius * 0.3;
        
        // Move the spiral center
        this.patternData.originalX += 0.5;
        this.patternData.originalY += 0.4;
    }

    private updateDivingMovement(): void {
        // Mice that occasionally dive down quickly
        if (Math.random() < 0.002) { // 0.2% chance per frame to start diving
            this.patternData.diving = true;
            this.patternData.diveStartY = this.position.y;
        }
        
        if (this.patternData.diving) {
            this.velocity.y = 8; // Fast downward movement
            this.position.x += Math.sin(this.patternData.time * 10) * 3; // Wiggle while diving
        } else {
            this.position.x += this.velocity.x;
            this.position.y += 0.1; // Slow downward drift
        }
        
        this.position.y += this.velocity.y;
        
        // Reset diving if mouse goes off screen
        if (this.position.y > 800) {
            this.patternData.diving = false;
            this.velocity.y = 0;
        }
    }

    moveDown(): void {
        if (this.movementPattern === 'standard') {
            this.position.y += 20;
            this.velocity.x *= -1;
        }
    }

    shouldMoveDown(canvasWidth: number): boolean {
        if (this.movementPattern !== 'standard') return false;
        return (this.position.x <= 0 && this.velocity.x < 0) || 
               (this.position.x + this.size.width >= canvasWidth && this.velocity.x > 0);
    }

    draw(ctx: CanvasRenderingContext2D): void {
        const centerX = this.position.x + this.size.width / 2;
        const centerY = this.position.y + this.size.height / 2;
        
        // Mouse color based on state
        let currentColor = this.color;
        
        // Mouse body (oval with animation)
        const bodyBob = Math.sin(this.animationFrame) * 1;
        ctx.fillStyle = currentColor;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY + bodyBob, 14, 10, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        // Mouse head (smaller oval)
        ctx.fillStyle = currentColor;
        ctx.beginPath();
        ctx.ellipse(centerX - 8, centerY - 3 + bodyBob, 8, 6, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        // Mouse ears (animated)
        const earFlick = Math.sin(this.animationFrame * 3) * 0.5;
        ctx.fillStyle = '#aaaaaa';
        ctx.beginPath();
        ctx.ellipse(centerX - 14, centerY - 8 + bodyBob + earFlick, 4, 6, 0.3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX - 8, centerY - 9 + bodyBob - earFlick, 4, 6, -0.3, 0, 2 * Math.PI);
        ctx.fill();
        
        // Inner ears
        ctx.fillStyle = this.isCuddling ? '#ffcccc' : '#ffaaaa';
        ctx.beginPath();
        ctx.ellipse(centerX - 14, centerY - 8 + bodyBob + earFlick, 2, 3, 0.3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX - 8, centerY - 9 + bodyBob - earFlick, 2, 3, -0.3, 0, 2 * Math.PI);
        ctx.fill();
        
        // Mouse eyes (different based on state)
        const eyeBlink = Math.sin(this.animationFrame * 0.8) > 0.7 ? 1 : 3;
        
        if (this.isCuddling) {
            // Heart eyes when cuddling
            ctx.fillStyle = '#ff6699';
            ctx.beginPath();
            ctx.moveTo(centerX - 16, centerY - 4 + bodyBob);
            ctx.quadraticCurveTo(centerX - 18, centerY - 6 + bodyBob, centerX - 16, centerY - 2 + bodyBob);
            ctx.quadraticCurveTo(centerX - 14, centerY - 6 + bodyBob, centerX - 16, centerY - 4 + bodyBob);
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(centerX - 12, centerY - 4 + bodyBob);
            ctx.quadraticCurveTo(centerX - 14, centerY - 6 + bodyBob, centerX - 12, centerY - 2 + bodyBob);
            ctx.quadraticCurveTo(centerX - 10, centerY - 6 + bodyBob, centerX - 12, centerY - 4 + bodyBob);
            ctx.fill();
        } else if (this.isAngry) {
            // Angry red eyes
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(centerX - 16, centerY - 4 + bodyBob, 3, eyeBlink);
            ctx.fillRect(centerX - 11, centerY - 4 + bodyBob, 3, eyeBlink);
            
            // Angry eyebrows
            ctx.strokeStyle = '#cc0000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(centerX - 18, centerY - 6 + bodyBob);
            ctx.lineTo(centerX - 14, centerY - 5 + bodyBob);
            ctx.moveTo(centerX - 13, centerY - 5 + bodyBob);
            ctx.lineTo(centerX - 9, centerY - 6 + bodyBob);
            ctx.stroke();
        } else {
            // Normal black eyes
            ctx.fillStyle = '#000000';
            ctx.fillRect(centerX - 16, centerY - 4 + bodyBob, 2, eyeBlink);
            ctx.fillRect(centerX - 12, centerY - 4 + bodyBob, 2, eyeBlink);
        }
        
        // Mouse nose
        ctx.fillStyle = this.isCuddling ? '#ff99bb' : '#ff9999';
        ctx.beginPath();
        ctx.arc(centerX - 18, centerY - 1 + bodyBob, 1.5, 0, 2 * Math.PI);
        ctx.fill();
        
        // Mouse whiskers (animated)
        const whiskerTwitch = Math.sin(this.animationFrame * 4) * 0.5;
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = 1;
        ctx.beginPath();
        // Left whiskers
        ctx.moveTo(centerX - 20, centerY - 3 + bodyBob + whiskerTwitch);
        ctx.lineTo(centerX - 25, centerY - 4 + bodyBob);
        ctx.moveTo(centerX - 20, centerY + 1 + bodyBob - whiskerTwitch);
        ctx.lineTo(centerX - 25, centerY + bodyBob);
        ctx.stroke();
        
        // Mouse tail (curved and animated)
        const tailWag = Math.sin(this.animationFrame * 2) * 3;
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX + 12, centerY + bodyBob);
        
        if (this.isCuddling) {
            // Heart-shaped tail when cuddling
            ctx.quadraticCurveTo(
                centerX + 20, centerY - 12 + bodyBob,
                centerX + 28, centerY - 5 + bodyBob
            );
        } else {
            ctx.quadraticCurveTo(
                centerX + 20, centerY - 8 + bodyBob + tailWag,
                centerX + 25, centerY + 5 + bodyBob + tailWag
            );
        }
        ctx.stroke();
        
        // Mouse feet (animated running)
        const footMove = Math.sin(this.animationFrame * 6) * 1;
        ctx.fillStyle = '#444444';
        ctx.beginPath();
        ctx.ellipse(centerX - 5, centerY + 8 + bodyBob + footMove, 3, 2, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX + 3, centerY + 8 + bodyBob - footMove, 3, 2, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        // Special effects based on state
        if (this.isCuddling) {
            // Draw floating hearts
            const heartSize = 3;
            const heartFloat = Math.sin(this.animationFrame * 2) * 2;
            ctx.fillStyle = '#ff99cc';
            
            for (let i = 0; i < 3; i++) {
                const heartX = centerX + (i - 1) * 8;
                const heartY = centerY - 20 + heartFloat + i * 2;
                
                ctx.beginPath();
                ctx.moveTo(heartX, heartY);
                ctx.quadraticCurveTo(heartX - heartSize, heartY - heartSize, heartX, heartY - heartSize / 2);
                ctx.quadraticCurveTo(heartX + heartSize, heartY - heartSize, heartX, heartY);
                ctx.fill();
            }
        }
        
        // Glow effect
        ctx.shadowColor = currentColor;
        ctx.shadowBlur = this.isAngry ? 12 : 8;
        ctx.globalAlpha = this.isCuddling ? 0.6 : 0.4;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, 18, 12, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }
}

export class Barrier extends GameObject {
    pixels: boolean[][];
    pixelSize: number;
    cols: number;
    rows: number;

    constructor(x: number, y: number) {
        super(x, y, 60, 40, '#00ffff');
        this.pixelSize = 2;
        this.cols = Math.floor(this.size.width / this.pixelSize);
        this.rows = Math.floor(this.size.height / this.pixelSize);
        this.pixels = [];
        this.initializePixels();
    }

    private initializePixels(): void {
        // Create the barrier shape pixel by pixel
        for (let row = 0; row < this.rows; row++) {
            this.pixels[row] = [];
            for (let col = 0; col < this.cols; col++) {
                // Create a barrier shape - rectangular with rounded top and hollow bottom center
                const centerCol = this.cols / 2;
                const centerRow = this.rows / 2;
                
                // Basic rectangular shape
                let hasPixel = true;
                
                // Rounded top corners
                if (row < 4) {
                    const distFromLeft = col;
                    const distFromRight = this.cols - 1 - col;
                    const distFromTop = row;
                    
                    if ((distFromLeft < 3 && distFromTop < 3) || (distFromRight < 3 && distFromTop < 3)) {
                        const cornerDist = Math.min(distFromLeft, distFromRight) + distFromTop;
                        hasPixel = cornerDist >= 2;
                    }
                }
                
                // Hollow entrance at bottom center
                if (row > this.rows - 8) {
                    const distFromCenter = Math.abs(col - centerCol);
                    if (distFromCenter < 6) {
                        hasPixel = false;
                    }
                }
                
                this.pixels[row][col] = hasPixel;
            }
        }
    }

    draw(ctx: CanvasRenderingContext2D): void {
        // Draw each pixel of the barrier
        ctx.fillStyle = this.color;
        
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (this.pixels[row][col]) {
                    const pixelX = this.position.x + col * this.pixelSize;
                    const pixelY = this.position.y + row * this.pixelSize;
                    ctx.fillRect(pixelX, pixelY, this.pixelSize, this.pixelSize);
                }
            }
        }
        
        // Add a subtle glow effect
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 3;
        ctx.globalAlpha = 0.3;
        
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (this.pixels[row][col]) {
                    const pixelX = this.position.x + col * this.pixelSize;
                    const pixelY = this.position.y + row * this.pixelSize;
                    ctx.fillRect(pixelX, pixelY, this.pixelSize, this.pixelSize);
                }
            }
        }
        
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }

    takeDamage(bulletX: number, bulletY: number, bulletWidth: number, bulletHeight: number): void {
        // Convert bullet position to pixel coordinates relative to barrier
        const startCol = Math.max(0, Math.floor((bulletX - this.position.x) / this.pixelSize));
        const endCol = Math.min(this.cols - 1, Math.floor((bulletX + bulletWidth - this.position.x) / this.pixelSize));
        const startRow = Math.max(0, Math.floor((bulletY - this.position.y) / this.pixelSize));
        const endRow = Math.min(this.rows - 1, Math.floor((bulletY + bulletHeight - this.position.y) / this.pixelSize));
        
        // Create a damage radius - destroy pixels in a small area around the impact
        const damageRadius = 3;
        const centerCol = Math.floor((startCol + endCol) / 2);
        const centerRow = Math.floor((startRow + endRow) / 2);
        
        for (let row = Math.max(0, centerRow - damageRadius); row <= Math.min(this.rows - 1, centerRow + damageRadius); row++) {
            for (let col = Math.max(0, centerCol - damageRadius); col <= Math.min(this.cols - 1, centerCol + damageRadius); col++) {
                const distance = Math.sqrt((row - centerRow) ** 2 + (col - centerCol) ** 2);
                
                // Create a circular damage pattern with some randomness
                if (distance <= damageRadius) {
                    const destructionChance = 1 - (distance / damageRadius) + Math.random() * 0.3;
                    if (destructionChance > 0.4) {
                        this.pixels[row][col] = false;
                    }
                }
            }
        }
    }

    collidesWith(other: GameObject): boolean {
        // Check collision with remaining pixels
        const startCol = Math.max(0, Math.floor((other.position.x - this.position.x) / this.pixelSize));
        const endCol = Math.min(this.cols - 1, Math.floor((other.position.x + other.size.width - this.position.x) / this.pixelSize));
        const startRow = Math.max(0, Math.floor((other.position.y - this.position.y) / this.pixelSize));
        const endRow = Math.min(this.rows - 1, Math.floor((other.position.y + other.size.height - this.position.y) / this.pixelSize));
        
        for (let row = startRow; row <= endRow; row++) {
            for (let col = startCol; col <= endCol; col++) {
                if (row >= 0 && row < this.rows && col >= 0 && col < this.cols && this.pixels[row][col]) {
                    return true;
                }
            }
        }
        
        return false;
    }

    isDestroyed(): boolean {
        // Check if any pixels remain
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (this.pixels[row][col]) {
                    return false;
                }
            }
        }
        return true;
    }

    getRemainingPixelCount(): number {
        let count = 0;
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (this.pixels[row][col]) {
                    count++;
                }
            }
        }
        return count;
    }
}
