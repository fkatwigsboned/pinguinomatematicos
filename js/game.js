/**
 * Penguin Math Bros - Game Engine
 * Written in Vanilla JS with HTML5 Canvas & Web Audio API
 */

// 1. Sound Synthesizer Class (Retro Chiptune Sound Effects)
class RetroAudio {
    constructor() {
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playJump() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(650, now + 0.15);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.15);
    }

    playCoin() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(987.77, now); // B5
        osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6

        gain.gain.setValueAtTime(0.1, now);
        gain.gain.setValueAtTime(0.1, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.3);
    }

    playBattleTransition() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        
        // Quick sci-fi retro warble sweep
        for (let i = 0; i < 6; i++) {
            const t = now + i * 0.06;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = i % 2 === 0 ? 'square' : 'sawtooth';
            osc.frequency.setValueAtTime(200 + i * 150, t);
            osc.frequency.linearRampToValueAtTime(800 - i * 100, t + 0.05);
            
            gain.gain.setValueAtTime(0.08, t);
            gain.gain.linearRampToValueAtTime(0.01, t + 0.05);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(t);
            osc.stop(t + 0.05);
        }
    }

    playCorrect() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        
        notes.forEach((freq, index) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const t = now + index * 0.06;
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(t);
            osc.stop(t + 0.15);
        });
    }

    playWrong() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(130, now); // Low buzz
        osc.frequency.linearRampToValueAtTime(90, now + 0.35);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.35);
    }

    playGameOver() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const notes = [392.00, 349.23, 311.13, 246.94]; // G4, F4, D#4, B3 (sad progression)
        
        notes.forEach((freq, index) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const t = now + index * 0.25;
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, t);
            osc.frequency.linearRampToValueAtTime(freq - 20, t + 0.22);
            
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + 0.22);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(t);
            osc.stop(t + 0.25);
        });
    }

    playVictory() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        // Classical short Mario level-clear arpeggio
        const notes = [
            { f: 523.25, d: 0.1 }, // C5
            { f: 659.25, d: 0.1 }, // E5
            { f: 783.99, d: 0.1 }, // G5
            { f: 1046.50, d: 0.1 }, // C6
            { f: 1318.51, d: 0.1 }, // E6
            { f: 1567.98, d: 0.3 }, // G6
        ];
        
        let accumTime = 0;
        notes.forEach((note) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const t = now + accumTime;
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(note.f, t);
            
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + note.d + 0.05);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(t);
            osc.stop(t + note.d + 0.05);
            accumTime += note.d;
        });

        // Final trumpet chord at the end
        setTimeout(() => {
            const chords = [1046.50, 1318.51, 1567.98];
            const startT = this.ctx.currentTime;
            chords.forEach(f => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'square';
                osc.frequency.setValueAtTime(f, startT);
                gain.gain.setValueAtTime(0.06, startT);
                gain.gain.exponentialRampToValueAtTime(0.005, startT + 0.8);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(startT);
                osc.stop(startT + 0.8);
            });
        }, accumTime * 1000 + 50);
    }
}

// Instantiate retro audio module
const audio = new RetroAudio();

// 2. Constants & Configuration
const TILE_SIZE = 40;
const GRAVITY = 0.5;
const FRICTION = 0.85;
const WALK_SPEED = 0.45;
const MAX_WALK_SPEED = 4.0;
const JUMP_FORCE = -11.5;

// Game State Enum
const STATES = {
    MENU: 'MENU',
    PLAYING: 'PLAYING',
    BATTLE: 'BATTLE',
    GAMEOVER: 'GAMEOVER',
    VICTORY: 'VICTORY'
};

// 3. Game State Globals
let currentState = STATES.MENU;
let canvas, ctx;
let keys = {};
let score = 0;
let coins = 0;
let lives = 3;
let cameraX = 0;
let levelWidth = 4000; // total pixel width of level
let particles = [];

// Level Entities
let player;
let blocks = [];
let coinsEntities = [];
let enemies = [];
let flagPole = null;
let castle = null;

// Math Battle States
let activeEnemy = null;
let currentEquation = {};
let mathTimer = 0;
let mathTimerMax = 12000; // 12 seconds in milliseconds
let lastMathTime = 0;
let mathTimeRemaining = 0;

// Parallax background clouds
let clouds = [
    { x: 100, y: 80, speed: 0.2, scale: 1.2 },
    { x: 400, y: 50, speed: 0.15, scale: 0.8 },
    { x: 700, y: 120, speed: 0.25, scale: 1.0 },
    { x: 1100, y: 60, speed: 0.12, scale: 1.5 },
    { x: 1500, y: 90, speed: 0.2, scale: 0.9 },
    { x: 1900, y: 70, speed: 0.15, scale: 1.1 },
    { x: 2300, y: 110, speed: 0.25, scale: 1.3 },
    { x: 2700, y: 50, speed: 0.12, scale: 0.7 },
    { x: 3100, y: 100, speed: 0.2, scale: 1.4 },
    { x: 3500, y: 80, speed: 0.15, scale: 1.0 },
];

// 4. Classes for Game Entities

// Player Class (Penguin with a Mario Cap)
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 32;
        this.height = 38;
        this.vx = 0;
        this.vy = 0;
        this.isOnGround = false;
        this.facingRight = true;
        this.walkFrame = 0;
        this.isSlidingFlag = false;
        this.isEnteringCastle = false;
    }

    update() {
        if (this.isSlidingFlag) {
            this.vy = 2.0;
            this.y += this.vy;
            const groundY = 10 * TILE_SIZE - this.height;
            if (this.y >= groundY) {
                this.y = groundY;
                this.vy = 0;
                this.isSlidingFlag = false;
                this.isEnteringCastle = true;
            }
            return;
        }

        if (this.isEnteringCastle) {
            this.vx = 1.5;
            this.x += this.vx;
            this.facingRight = true;
            this.walkFrame += 0.15;
            
            // Check if reached castle door
            if (castle && this.x >= castle.x + TILE_SIZE * 1.2) {
                this.vx = 0;
                this.x = castle.x + TILE_SIZE * 1.2;
                // Fade out or show victory screen
                showVictoryScreen();
            }
            return;
        }

        // Apply Keyboard Inputs
        if (keys['ArrowLeft'] || keys['KeyA'] || keys['a']) {
            this.vx -= WALK_SPEED;
            this.facingRight = false;
            if (this.isOnGround) this.walkFrame += 0.2;
        } else if (keys['ArrowRight'] || keys['KeyD'] || keys['d']) {
            this.vx += WALK_SPEED;
            this.facingRight = true;
            if (this.isOnGround) this.walkFrame += 0.2;
        } else {
            this.vx *= FRICTION;
            if (Math.abs(this.vx) < 0.1) this.vx = 0;
            this.walkFrame = 0;
        }

        // Speed Cap
        if (this.vx > MAX_WALK_SPEED) this.vx = MAX_WALK_SPEED;
        if (this.vx < -MAX_WALK_SPEED) this.vx = -MAX_WALK_SPEED;

        // Apply Gravity
        this.vy += GRAVITY;
        if (this.vy > 12) this.vy = 12; // Terminal velocity

        // Jump mechanics
        if ((keys['ArrowUp'] || keys['Space'] || keys['KeyW'] || keys['w']) && this.isOnGround) {
            this.vy = JUMP_FORCE;
            this.isOnGround = false;
            audio.playJump();
        }

        // Move horizontally
        this.x += this.vx;
        this.checkHorizontalCollisions();

        // Move vertically
        this.y += this.vy;
        this.checkVerticalCollisions();

        // Check bounds
        if (this.x < 0) this.x = 0;
        if (this.y > canvas.height + 100) {
            // Fell in a pit!
            this.die();
        }
    }

    checkHorizontalCollisions() {
        blocks.forEach(block => {
            if (this.collidesWith(block)) {
                if (this.vx > 0) { // Moving right
                    this.x = block.x - this.width;
                    this.vx = 0;
                } else if (this.vx < 0) { // Moving left
                    this.x = block.x + block.width;
                    this.vx = 0;
                }
            }
        });
    }

    checkVerticalCollisions() {
        this.isOnGround = false;
        blocks.forEach(block => {
            if (this.collidesWith(block)) {
                if (this.vy > 0) { // Falling
                    this.y = block.y - this.height;
                    this.vy = 0;
                    this.isOnGround = true;
                } else if (this.vy < 0) { // Jumping up
                    this.y = block.y + block.height;
                    this.vy = 0;
                    this.handleBlockHit(block);
                }
            }
        });
    }

    handleBlockHit(block) {
        if (block.type === 'question' && !block.hit) {
            block.hit = true;
            block.type = 'empty';
            score += 100;
            coins++;
            updateHUD();
            audio.playCoin();
            
            // Pop coin particle animation
            createCoinPopParticle(block.x + block.width / 2, block.y);
        }
    }

    collidesWith(rect) {
        return this.x < rect.x + rect.width &&
               this.x + this.width > rect.x &&
               this.y < rect.y + rect.height &&
               this.y + this.height > rect.y;
    }

    die() {
        lives--;
        updateHUD();
        
        // Flash screen red
        const el = document.getElementById('contenedor-principal');
        el.classList.add('screen-shake');
        setTimeout(() => el.classList.remove('screen-shake'), 400);

        if (lives <= 0) {
            audio.playGameOver();
            gameOver();
        } else {
            audio.playWrong();
            // Respawn at last safe ground
            this.vx = 0;
            this.vy = 0;
            // Search back for a safe ground spot
            let respawnX = Math.max(100, this.x - 200);
            this.x = respawnX;
            this.y = 100;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        // Flip image if looking left
        if (!this.facingRight) {
            ctx.translate(this.width, 0);
            ctx.scale(-1, 1);
        }

        const w = this.width;
        const h = this.height;

        // Penguin Feet (Walking Animation)
        const walkCycle = Math.sin(this.walkFrame) * 4;
        ctx.fillStyle = '#f97316'; // Orange feet
        
        if (this.isOnGround && Math.abs(this.vx) > 0.1) {
            // Walking feet
            ctx.beginPath();
            ctx.ellipse(8, h - 2, 6, 3, 0, 0, Math.PI * 2);
            ctx.ellipse(w - 8, h - 2 + walkCycle, 6, 3, 0, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Standing/Jumping feet
            ctx.beginPath();
            ctx.ellipse(8, h - 2, 6, 3, 0, 0, Math.PI * 2);
            ctx.ellipse(w - 8, h - 2, 6, 3, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // Penguin Body (Black back, white belly)
        // Outer black body
        ctx.fillStyle = '#1e293b'; // Dark slate/black
        ctx.beginPath();
        ctx.ellipse(w / 2, h / 2 + 2, w / 2, h / 2 - 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // White belly
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(w / 2 + 2, h / 2 + 5, w / 2 - 4, h / 2 - 7, 0, 0, Math.PI * 2);
        ctx.fill();

        // Penguin Wings
        ctx.fillStyle = '#1e293b';
        ctx.save();
        if (!this.isOnGround) {
            // Flapping up when jumping
            ctx.translate(2, h / 2);
            ctx.rotate(-Math.PI / 4);
            ctx.beginPath();
            ctx.ellipse(0, 0, 4, 10, 0, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Side wing
            ctx.translate(2, h / 2 + 2);
            ctx.rotate(Math.PI / 8 + Math.sin(this.walkFrame * 2) * 0.1);
            ctx.beginPath();
            ctx.ellipse(0, 0, 4, 11, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        // Head and Face
        // Beak (Orange triangle)
        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.moveTo(w - 2, h / 2 - 8);
        ctx.lineTo(w + 5, h / 2 - 5);
        ctx.lineTo(w - 2, h / 2 - 2);
        ctx.closePath();
        ctx.fill();

        // Eyes
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(w - 8, h / 2 - 10, 4, 0, Math.PI * 2);
        ctx.fill();
        // Pupil
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(w - 7, h / 2 - 10, 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Cute Red Mario-like Cap
        ctx.fillStyle = '#ef4444'; // Red cap
        ctx.beginPath();
        ctx.ellipse(w / 2 - 1, 6, w / 2 + 2, 6, 0, Math.PI, 0); // Cap dome
        ctx.fill();
        
        // Cap brim
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-2, 7);
        ctx.lineTo(w + 3, 5);
        ctx.stroke();

        // Cap White Emblem Badge
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(w / 2 - 2, 3, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Tiny "M" (or math "+" symbol) on the badge
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 5px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', w / 2 - 2, 3);

        ctx.restore();
    }
}

// Block / Platform Entity Class
class Block {
    constructor(x, y, width, height, type) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.type = type; // 'ground', 'brick', 'question', 'empty', 'pipe'
        this.hit = false;
    }

    draw() {
        ctx.save();
        if (this.type === 'ground') {
            // Snowy Ground Tiles
            ctx.fillStyle = '#1e3a8a'; // Deep blue brick
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            // Snow top cap
            ctx.fillStyle = '#f1f5f9'; // Snow white
            ctx.fillRect(this.x, this.y, this.width, 8);

            // Shading
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 1;
            ctx.strokeRect(this.x, this.y, this.width, this.height);
        } 
        else if (this.type === 'brick') {
            // Brick Block
            ctx.fillStyle = '#b45309'; // Reddish-brown brick
            ctx.fillRect(this.x, this.y, this.width, this.height);

            // Brick outline / mortar joints
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x, this.y, this.width, this.height);

            // Inner lines for individual bricks pattern
            ctx.strokeRect(this.x, this.y, this.width / 2, this.height / 2);
            ctx.strokeRect(this.x + this.width / 2, this.y + this.height / 2, this.width / 2, this.height / 2);
        }
        else if (this.type === 'question') {
            // Glowing Yellow Question Block
            const pulse = Math.sin(Date.now() / 150) * 1.5;
            ctx.fillStyle = '#eab308'; // Bright yellow
            ctx.fillRect(this.x, this.y, this.width, this.height);

            ctx.strokeStyle = '#ca8a04';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(this.x, this.y, this.width, this.height);

            // Question Mark
            ctx.fillStyle = '#78350f';
            ctx.font = `bold ${19 + pulse}px Poppins`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('?', this.x + this.width / 2, this.y + this.height / 2);

            // Tiny dots in corners
            ctx.fillStyle = '#78350f';
            ctx.fillRect(this.x + 3, this.y + 3, 2, 2);
            ctx.fillRect(this.x + this.width - 5, this.y + 3, 2, 2);
            ctx.fillRect(this.x + 3, this.y + this.height - 5, 2, 2);
            ctx.fillRect(this.x + this.width - 5, this.y + this.height - 5, 2, 2);
        }
        else if (this.type === 'empty') {
            // Hit Question Block (Brown solid tile)
            ctx.fillStyle = '#78350f'; // Dark solid brown
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.strokeStyle = '#451a03';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x, this.y, this.width, this.height);
            
            // Small diagonal corner bolts
            ctx.fillStyle = '#451a03';
            ctx.beginPath();
            ctx.arc(this.x + 4, this.y + 4, 1.5, 0, Math.PI*2);
            ctx.arc(this.x + this.width - 4, this.y + 4, 1.5, 0, Math.PI*2);
            ctx.arc(this.x + 4, this.y + this.height - 4, 1.5, 0, Math.PI*2);
            ctx.arc(this.x + this.width - 4, this.y + this.height - 4, 1.5, 0, Math.PI*2);
            ctx.fill();
        }
        else if (this.type === 'pipe') {
            // Green Pipe
            ctx.fillStyle = '#15803d'; // Green
            ctx.fillRect(this.x, this.y, this.width, this.height);

            // Pipe highlight
            ctx.fillStyle = '#22c55e';
            ctx.fillRect(this.x + 4, this.y, 8, this.height);

            ctx.strokeStyle = '#166534';
            ctx.lineWidth = 3;
            ctx.strokeRect(this.x, this.y, this.width, this.height);
        }
        ctx.restore();
    }
}

// Enemy Class (Blue Ice Monster patrolling back and forth)
class Enemy {
    constructor(x, y, rangeStart, rangeEnd, type = 'addition') {
        this.x = x;
        this.y = y;
        this.width = 34;
        this.height = 34;
        this.speed = 1.0;
        this.rangeStart = rangeStart;
        this.rangeEnd = rangeEnd;
        this.facingRight = false;
        this.type = type; // 'addition', 'subtraction', 'multiplication'
        this.walkFrame = 0;
    }

    update() {
        // Move back and forth in their platform range
        if (this.facingRight) {
            this.x += this.speed;
            if (this.x >= this.rangeEnd) {
                this.x = this.rangeEnd;
                this.facingRight = false;
            }
        } else {
            this.x -= this.speed;
            if (this.x <= this.rangeStart) {
                this.x = this.rangeStart;
                this.facingRight = true;
            }
        }
        this.walkFrame += 0.1;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        const w = this.width;
        const h = this.height;

        // Draw walking feet
        ctx.fillStyle = '#0284c7'; // Darker ice blue
        const footYOffset = Math.sin(this.walkFrame) * 3;
        ctx.fillRect(6, h - 4, 8, 4);
        ctx.fillRect(w - 14, h - 4 + footYOffset, 8, 4);

        // Body: Round ice block / spiky snowball
        // Set colors based on difficulty/type
        let bodyColor = '#67e8f9'; // Cyan for addition
        let borderHighlight = '#22d3ee';
        if (this.type === 'subtraction') {
            bodyColor = '#a78bfa'; // Purple for subtraction
            borderHighlight = '#8b5cf6';
        } else if (this.type === 'multiplication') {
            bodyColor = '#fda4af'; // Red/Pink for multiplication
            borderHighlight = '#f43f5e';
        }

        // Draw main body (rounded rectangle)
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.roundRect(0, 0, w, h - 4, 8);
        ctx.fill();

        // Draw some sharp ice shards/horns to look like a spiky monster
        ctx.fillStyle = borderHighlight;
        ctx.beginPath();
        // Top spikes
        ctx.moveTo(4, 0); ctx.lineTo(8, -5); ctx.lineTo(12, 0);
        ctx.moveTo(w - 12, 0); ctx.lineTo(w - 8, -5); ctx.lineTo(w - 4, 0);
        // Side spikes
        ctx.moveTo(0, 8); ctx.lineTo(-4, 12); ctx.lineTo(0, 16);
        ctx.moveTo(w, 8); ctx.lineTo(w + 4, 12); ctx.lineTo(w, 16);
        ctx.fill();

        // Spiky shell/ice outline
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(0, 0, w, h - 4, 8);
        ctx.stroke();

        // Angry Eyes
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(8, 12, 5, 0, Math.PI * 2);
        ctx.arc(w - 8, 12, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ef4444'; // Red pupil for anger
        ctx.beginPath();
        ctx.arc(8 + (this.facingRight ? 1 : -1), 12, 2, 0, Math.PI * 2);
        ctx.arc(w - 8 + (this.facingRight ? 1 : -1), 12, 2, 0, Math.PI * 2);
        ctx.fill();

        // Angry eyebrows
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(3, 7); ctx.lineTo(12, 10); // Left eyebrow slanted down
        ctx.moveTo(w - 3, 7); ctx.lineTo(w - 12, 10); // Right eyebrow slanted down
        ctx.stroke();

        // Small frowning mouth
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(w/2, 21, 4, Math.PI, 0, false);
        ctx.stroke();

        ctx.restore();
    }
}

// Coin Entity Class
class Coin {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 20;
        this.height = 28;
        this.baseY = y;
        this.hoverOffset = Math.random() * Math.PI;
    }

    update() {
        this.hoverOffset += 0.08;
        this.y = this.baseY + Math.sin(this.hoverOffset) * 5;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        
        // Spin effect
        const spin = Math.sin(Date.now() / 150);
        ctx.scale(spin, 1);

        // Gold coin body
        ctx.fillStyle = '#facc15'; // Gold
        ctx.beginPath();
        ctx.ellipse(0, 0, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Inner coin outline
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Embossed center line
        ctx.fillStyle = '#ca8a04';
        ctx.fillRect(-2, -this.height / 4, 3.5, this.height / 2);

        ctx.restore();
    }
}

// Particle Class for visual effects (explosions, coin pops, stars)
class Particle {
    constructor(x, y, vx, vy, color, size, life, type = 'star') {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
        this.size = size;
        this.maxLife = life;
        this.life = life;
        this.type = type; // 'star', 'spark', 'coin'
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2; // apply gravity to particles
        this.life--;
    }

    draw() {
        ctx.save();
        ctx.fillStyle = this.color;
        
        // Fade opacity out as life decays
        ctx.globalAlpha = this.life / this.maxLife;

        if (this.type === 'coin') {
            // Draw a tiny gold coin
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.type === 'star') {
            // Draw a mini diamond/star
            ctx.beginPath();
            ctx.moveTo(this.x, this.y - this.size);
            ctx.lineTo(this.x + this.size, this.y);
            ctx.lineTo(this.x, this.y + this.size);
            ctx.lineTo(this.x - this.size, this.y);
            ctx.closePath();
            ctx.fill();
        } else {
            // Simple spark circle
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

// Castle structure (drawn at level end)
class Castle {
    constructor(x, y) {
        this.x = x;
        this.y = y; // base y coordinate
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        // Draw Castle bricks
        ctx.fillStyle = '#64748b'; // Slate gray castle
        // Base main fort block (4 x 3 tiles wide/high)
        ctx.fillRect(0, 0, TILE_SIZE * 4, TILE_SIZE * 3);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.strokeRect(0, 0, TILE_SIZE * 4, TILE_SIZE * 3);

        // Crenellations (battlement spikes on top)
        ctx.fillStyle = '#475569';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(i * TILE_SIZE + 5, -12, TILE_SIZE - 10, 12);
        }

        // Center Tall Tower
        ctx.fillStyle = '#475569';
        ctx.fillRect(TILE_SIZE, -TILE_SIZE * 2, TILE_SIZE * 2, TILE_SIZE * 2);
        ctx.strokeRect(TILE_SIZE, -TILE_SIZE * 2, TILE_SIZE * 2, TILE_SIZE * 2);

        // Tower Roof Cone
        ctx.fillStyle = '#ef4444'; // Red cone roof
        ctx.beginPath();
        ctx.moveTo(TILE_SIZE, -TILE_SIZE * 2);
        ctx.lineTo(TILE_SIZE * 2, -TILE_SIZE * 3.5);
        ctx.lineTo(TILE_SIZE * 3, -TILE_SIZE * 2);
        ctx.closePath();
        ctx.fill();

        // Flag on Castle Top
        ctx.fillStyle = '#facc15';
        ctx.fillRect(TILE_SIZE * 2, -TILE_SIZE * 4, 2, TILE_SIZE * 0.6);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.moveTo(TILE_SIZE * 2, -TILE_SIZE * 4);
        ctx.lineTo(TILE_SIZE * 2 - 15, -TILE_SIZE * 4 + 4);
        ctx.lineTo(TILE_SIZE * 2, -TILE_SIZE * 4 + 8);
        ctx.closePath();
        ctx.fill();

        // Castle Doorway
        ctx.fillStyle = '#0f172a'; // Black door
        ctx.beginPath();
        ctx.roundRect(TILE_SIZE * 1.5, TILE_SIZE * 1.5, TILE_SIZE, TILE_SIZE * 1.5, [12, 12, 0, 0]);
        ctx.fill();

        ctx.restore();
    }
}

// Flagpole Entity
class FlagPole {
    constructor(x, y) {
        this.x = x;
        this.y = y; // Y coordinate for the top of the flag
        this.height = TILE_SIZE * 8;
        this.flagY = y + 20;
    }

    draw() {
        ctx.save();
        
        // Draw Pole
        ctx.fillStyle = '#cbd5e1'; // Metal pole gray
        ctx.fillRect(this.x + 18, this.y, 4, this.height);
        
        // Pole Ball Top
        ctx.fillStyle = '#16a34a'; // Green ball at the top
        ctx.beginPath();
        ctx.arc(this.x + 20, this.y, 8, 0, Math.PI * 2);
        ctx.fill();

        // Draw Flag
        ctx.fillStyle = '#ffffff'; // White flag
        ctx.fillRect(this.x + 22, this.flagY, 35, 25);
        
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(this.x + 22, this.flagY, 35, 25);

        // Draw Red Star in Flag Center
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        // Drawing a small star shape
        ctx.arc(this.x + 39, this.flagY + 12, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px Poppins';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', this.x + 39, this.flagY + 12);

        ctx.restore();
    }
}

// 5. Level Setup & Generation
function generateLevel() {
    blocks = [];
    coinsEntities = [];
    enemies = [];
    particles = [];

    // Create Ground Tiles across the level width
    // We divide the 4000px level into 100 columns (each column = TILE_SIZE = 40px)
    const totalCols = 100;

    for (let col = 0; col < totalCols; col++) {
        // Safe starting area: first 12 columns have solid ground
        // Empty columns/pits in specific regions
        const isGap = (col === 16 || col === 17 || 
                       col === 35 || col === 36 || col === 37 || 
                       col === 58 || col === 59 || 
                       col === 75 || col === 76);

        if (!isGap) {
            // Ground tiles (2 levels of brick height at the bottom)
            blocks.push(new Block(col * TILE_SIZE, 11 * TILE_SIZE, TILE_SIZE, TILE_SIZE, 'ground'));
            blocks.push(new Block(col * TILE_SIZE, 10 * TILE_SIZE, TILE_SIZE, TILE_SIZE, 'ground'));
        }
    }

    // Add Pipes (Green decorative & jump obstacles)
    // col 8: pipe of height 2
    addPipe(8, 2);
    // col 22: pipe of height 3
    addPipe(22, 3);
    // col 44: pipe of height 2
    addPipe(44, 2);
    // col 66: pipe of height 3
    addPipe(66, 3);

    // Add Floating Bricks & Question Blocks
    // Area 1: addition block section
    addBlocksRow(10, 14, 7, ['brick', 'question', 'brick', 'question', 'brick']);
    addCoinsRow(11, 13, 4);

    // Area 2: subtraction block section
    addBlocksRow(26, 31, 7, ['brick', 'brick', 'question', 'question', 'brick', 'brick']);
    addBlocksRow(28, 29, 4, ['question', 'question']);
    
    // Area 3: pyramid steps
    // Left step side of pit 35-37
    addStaircase(32, 10, 3, true); 
    // Right step side of pit
    addStaircase(38, 10, 3, false);

    // Area 4: long high platforms
    addBlocksRow(48, 55, 6, ['brick', 'brick', 'brick', 'question', 'question', 'brick', 'brick', 'brick']);
    addCoinsRow(49, 54, 3);

    // Area 5: staircase up to a high brick run
    addStaircase(70, 10, 4, true);
    addBlocksRow(74, 80, 5, ['brick', 'brick', 'brick', 'question', 'brick', 'brick', 'brick']);
    addCoinsRow(75, 79, 2);

    // Add Coins floating around
    coinsEntities.push(new Coin(500, 320));
    coinsEntities.push(new Coin(540, 320));
    coinsEntities.push(new Coin(1100, 320));
    coinsEntities.push(new Coin(1850, 240));
    coinsEntities.push(new Coin(2500, 200));
    coinsEntities.push(new Coin(2900, 320));
    
    // Add Monsters (Enemies) patrolling
    // Enemy 1: Addition (easy, near beginning)
    enemies.push(new Enemy(600, 10 * TILE_SIZE - 34, 450, 750, 'addition'));

    // Enemy 2: Subtraction (middle on ground)
    enemies.push(new Enemy(1050, 10 * TILE_SIZE - 34, 900, 1200, 'subtraction'));

    // Enemy 3: Subtraction (patrolling on floating blocks)
    enemies.push(new Enemy(1120, 7 * TILE_SIZE - 34, 1040, 1240, 'subtraction'));

    // Enemy 4: Multiplication (harder, on ground near col 48 platform)
    enemies.push(new Enemy(1800, 10 * TILE_SIZE - 34, 1600, 1950, 'multiplication'));

    // Enemy 5: Multiplication (on top of col 48 platform)
    enemies.push(new Enemy(2040, 6 * TILE_SIZE - 34, 1920, 2180, 'multiplication'));

    // Enemy 6: Combined (on ground before flagpole)
    enemies.push(new Enemy(2800, 10 * TILE_SIZE - 34, 2600, 3000, 'multiplication'));

    // Flagpole setup
    // Column 88 (X = 3520px)
    flagPole = new FlagPole(88 * TILE_SIZE, 2 * TILE_SIZE);

    // Castle setup
    // Column 92 (X = 3680px)
    castle = new Castle(92 * TILE_SIZE, 7 * TILE_SIZE);
    
    // Create castle base blocks to support it
    for (let c = 92; c < 97; c++) {
        blocks.push(new Block(c * TILE_SIZE, 10 * TILE_SIZE, TILE_SIZE, TILE_SIZE, 'ground'));
    }
}

// Helpers for level design
function addPipe(col, height) {
    const x = col * TILE_SIZE;
    // Top lip of pipe
    blocks.push(new Block(x - 2, (10 - height) * TILE_SIZE, TILE_SIZE + 4, 24, 'pipe'));
    // Shaft of pipe
    for (let h = 0; h < height; h++) {
        const y = (10 - height + 1 + h) * TILE_SIZE;
        blocks.push(new Block(x, y, TILE_SIZE, TILE_SIZE, 'pipe'));
    }
}

function addBlocksRow(startCol, endCol, row, pattern) {
    let pIdx = 0;
    for (let col = startCol; col <= endCol; col++) {
        const type = pattern[pIdx % pattern.length];
        blocks.push(new Block(col * TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE, type));
        pIdx++;
    }
}

function addCoinsRow(startCol, endCol, row) {
    for (let col = startCol; col <= endCol; col++) {
        coinsEntities.push(new Coin(col * TILE_SIZE + 10, row * TILE_SIZE + 6));
    }
}

function addStaircase(startCol, baseRow, height, stepUp = true) {
    for (let step = 0; step < height; step++) {
        const col = stepUp ? (startCol + step) : (startCol + step);
        const stairHeight = stepUp ? (step + 1) : (height - step);
        for (let h = 0; h < stairHeight; h++) {
            blocks.push(new Block(col * TILE_SIZE, (baseRow - h) * TILE_SIZE, TILE_SIZE, TILE_SIZE, 'brick'));
        }
    }
}

// 6. Particle Systems
function createCoinPopParticle(x, y) {
    // Collect animation: tiny coin flying up
    const coinP = new Particle(x, y - 20, 0, -4, '#facc15', 5, 20, 'coin');
    particles.push(coinP);

    // Star sparkles exploding
    for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 / 6) * i;
        const speed = 1.5 + Math.random() * 2;
        particles.push(new Particle(
            x, y - 10,
            Math.cos(angle) * speed, Math.sin(angle) * speed - 2,
            '#fef08a', 4, 30, 'star'
        ));
    }
}

function createEnemyExplosionParticles(x, y) {
    // Generate starburst particles
    for (let i = 0; i < 15; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.0 + Math.random() * 4.0;
        const size = 3 + Math.random() * 4;
        const colors = ['#a78bfa', '#67e8f9', '#ffffff', '#facc15'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particles.push(new Particle(
            x, y,
            Math.cos(angle) * speed, Math.sin(angle) * speed - 1.5,
            color, size, 40, 'star'
        ));
    }
}

// 7. Math Equation Generator
function generateMathEquation(enemyType) {
    let num1, num2, answer, operatorSymbol;
    let format = Math.floor(Math.random() * 2); // 0: A + ? = C, 1: ? + B = C

    if (enemyType === 'addition') {
        // Numbers under 10
        num1 = Math.floor(Math.random() * 8) + 2;
        num2 = Math.floor(Math.random() * 7) + 2;
        answer = num2;
        operatorSymbol = '+';
        // Equation displays num1 + num2 = C
        const sum = num1 + num2;
        
        if (format === 0) {
            return {
                text: `${num1} + [?] = ${sum}`,
                answer: answer,
                choices: generateMathChoices(answer, 20)
            };
        } else {
            return {
                text: `[?] + ${num2} = ${sum}`,
                answer: num1,
                choices: generateMathChoices(num1, 20)
            };
        }
    } 
    else if (enemyType === 'subtraction') {
        // Subtraction equations
        const topNum = Math.floor(Math.random() * 15) + 6; // 6 to 20
        num2 = Math.floor(Math.random() * (topNum - 3)) + 2; // 2 to topNum-1
        answer = topNum - num2;
        operatorSymbol = '-';

        if (format === 0) {
            return {
                text: `${topNum} - [?] = ${num2}`,
                answer: answer,
                choices: generateMathChoices(answer, 20)
            };
        } else {
            return {
                text: `[?] - ${answer} = ${num2}`,
                answer: topNum,
                choices: generateMathChoices(topNum, 25)
            };
        }
    } 
    else { // 'multiplication'
        // Single digit multiplication
        num1 = Math.floor(Math.random() * 6) + 2; // 2 to 7
        num2 = Math.floor(Math.random() * 7) + 2; // 2 to 8
        const product = num1 * num2;
        answer = num2;

        if (format === 0) {
            return {
                text: `${num1} × [?] = ${product}`,
                answer: answer,
                choices: generateMathChoices(answer, 12)
            };
        } else {
            return {
                text: `[?] × ${num2} = ${product}`,
                answer: num1,
                choices: generateMathChoices(num1, 12)
            };
        }
    }
}

function generateMathChoices(correctVal, maxRange) {
    const choices = new Set();
    choices.add(correctVal);

    while (choices.size < 3) {
        // Generate values close to correctVal to make it look realistic
        const offset = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const val = correctVal + (offset === 0 ? 3 : offset);
        if (val >= 0 && val <= maxRange) {
            choices.add(val);
        }
    }

    return Array.from(choices).sort(() => Math.random() - 0.5);
}

// 8. Game Loop & Core Engine
let animationFrameId = null;

function gameLoop(timestamp) {
    if (currentState === STATES.PLAYING || currentState === STATES.VICTORY) {
        updatePlayingState();
        drawPlayingState();
    } else if (currentState === STATES.BATTLE) {
        updateBattleState(timestamp);
        drawPlayingState(); // Background still rendered
    }
    
    animationFrameId = requestAnimationFrame(gameLoop);
}

function updatePlayingState() {
    // Update Player
    player.update();

    // Update camera centering
    const targetCamX = player.x - canvas.width / 3;
    cameraX += (targetCamX - cameraX) * 0.1;
    // Bound camera
    if (cameraX < 0) cameraX = 0;
    if (cameraX > levelWidth - canvas.width) cameraX = levelWidth - canvas.width;

    // Update Enemies
    if (currentState !== STATES.VICTORY) {
        enemies.forEach(enemy => enemy.update());
    }

    // Update Coins
    if (currentState !== STATES.VICTORY) {
        coinsEntities.forEach(coin => coin.update());
    }

    // Update Particles
    particles.forEach(p => p.update());
    // Remove dead particles
    particles = particles.filter(p => p.life > 0);

    if (currentState === STATES.VICTORY) {
        return;
    }

    // Collision check: Player & Coins
    coinsEntities = coinsEntities.filter(coin => {
        if (player.collidesWith(coin)) {
            score += 200;
            coins++;
            updateHUD();
            audio.playCoin();
            createCoinPopParticle(coin.x + coin.width/2, coin.y);
            return false;
        }
        return true;
    });

    // Collision check: Player & Enemies (Triggers Math Battle)
    enemies.forEach((enemy, index) => {
        if (player.collidesWith(enemy)) {
            // Trigger Math Battle!
            startMathBattle(enemy);
        }
    });

    // Collision check: Flagpole
    if (flagPole && player.x + player.width > flagPole.x + 18 && 
        player.x < flagPole.x + 22 && 
        !player.isSlidingFlag && !player.isEnteringCastle) {
        
        // Player touches flagpole!
        triggerVictory();
    }
}

function drawPlayingState() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    
    // Parallax Sky Background with Scrolling Clouds
    // Static blue background is styled on canvas wrapper, here we draw clouds
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    clouds.forEach(cloud => {
        // Scroll cloud based on parallax camera speed
        let cx = cloud.x - cameraX * cloud.speed;
        
        // Wrap around to loop clouds infinitely
        while (cx < -100 * cloud.scale) cx += levelWidth;
        
        ctx.save();
        ctx.translate(cx, cloud.y);
        ctx.scale(cloud.scale, cloud.scale);
        
        // Draw puff cloud path
        ctx.beginPath();
        ctx.arc(30, 20, 20, 0, Math.PI * 2);
        ctx.arc(50, 15, 23, 0, Math.PI * 2);
        ctx.arc(75, 20, 18, 0, Math.PI * 2);
        ctx.arc(50, 30, 20, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    });

    // Translate context by Camera position for entities scrolling
    ctx.translate(-cameraX, 0);

    // Draw Flagpole
    if (flagPole) flagPole.draw();

    // Draw Castle
    if (castle) castle.draw();

    // Draw Blocks
    blocks.forEach(block => block.draw());

    // Draw Coins
    coinsEntities.forEach(coin => coin.draw());

    // Draw Enemies
    enemies.forEach(enemy => enemy.draw());

    // Draw Particles
    particles.forEach(p => p.draw());

    // Draw Player
    player.draw();

    ctx.restore();
}

// 9. Math Battle Controls & System
function startMathBattle(enemy) {
    activeEnemy = enemy;
    currentState = STATES.BATTLE;
    
    audio.playBattleTransition();
    
    // Generate equation based on enemy type
    currentEquation = generateMathEquation(enemy.type);
    
    // Populate Overlay HTML
    document.getElementById('math-question').innerText = currentEquation.text;
    
    for (let i = 0; i < 3; i++) {
        const btn = document.getElementById(`option-${i}`);
        const valSpan = document.getElementById(`opt-${i}-val`);
        
        valSpan.innerText = currentEquation.choices[i];
        
        // Clear classes from previous answer feedback
        btn.className = 'math-btn';
    }
    
    // Show Modal overlay
    const overlay = document.getElementById('math-battle-screen');
    overlay.classList.remove('hidden');

    // Timer Setup
    mathTimerMax = 12000; // 12 seconds
    mathTimeRemaining = mathTimerMax;
    lastMathTime = performance.now();
}

function updateBattleState(timestamp) {
    const elapsed = timestamp - lastMathTime;
    lastMathTime = timestamp;

    if (mathTimeRemaining > 0) {
        mathTimeRemaining -= elapsed;
        if (mathTimeRemaining <= 0) {
            mathTimeRemaining = 0;
            handleMathAnswerTimeout();
        }
    }

    // Update timer bar width
    const percentage = (mathTimeRemaining / mathTimerMax) * 100;
    const bar = document.getElementById('math-timer-bar');
    if (bar) {
        bar.style.width = `${percentage}%`;
        // Change color based on remaining time
        if (percentage < 30) {
            bar.style.backgroundColor = '#ef4444'; // Red alert
        } else if (percentage < 60) {
            bar.style.backgroundColor = '#eab308'; // Yellow
        } else {
            bar.style.backgroundColor = '#8b5cf6'; // Purple
        }
    }
}

function submitMathAnswer(choiceIdx) {
    if (currentState !== STATES.BATTLE || !activeEnemy) return;

    const chosenVal = currentEquation.choices[choiceIdx];
    const isCorrect = chosenVal === currentEquation.answer;
    
    const clickedBtn = document.getElementById(`option-${choiceIdx}`);

    if (isCorrect) {
        clickedBtn.classList.add('correct');
        audio.playCorrect();

        // Increment Score
        score += 500;
        updateHUD();

        // Explosion particles at monster coordinates
        createEnemyExplosionParticles(activeEnemy.x + activeEnemy.width / 2, activeEnemy.y + activeEnemy.height / 2);

        // Remove enemy from level
        enemies = enemies.filter(e => e !== activeEnemy);

        // Pause state, show feedback, resume
        setTimeout(() => {
            closeMathBattle();
        }, 650);

    } else {
        clickedBtn.classList.add('wrong');
        
        // Damage player
        player.die();

        // If player has lives remaining, generate a new equation to fight the same enemy
        if (lives > 0) {
            setTimeout(() => {
                // Generate a fresh question
                startMathBattle(activeEnemy);
            }, 800);
        } else {
            // Player is dead, math screen closed automatically during game over transition
            closeMathBattle();
        }
    }
}

function handleMathAnswerTimeout() {
    if (currentState !== STATES.BATTLE || !activeEnemy) return;

    // Timeout is treated as a wrong answer
    player.die();

    if (lives > 0) {
        // Generate another equation
        startMathBattle(activeEnemy);
    } else {
        closeMathBattle();
    }
}

function closeMathBattle() {
    document.getElementById('math-battle-screen').classList.add('hidden');
    activeEnemy = null;
    
    // Check game status
    if (lives > 0) {
        currentState = STATES.PLAYING;
    }
}

// 10. Navigation, Victory & End States
function triggerVictory() {
    currentState = STATES.VICTORY;
    player.isSlidingFlag = true;
    player.vx = 0;
    
    // Slide flag down pole
    if (flagPole) {
        // Animate flag slide
        const slideInterval = setInterval(() => {
            if (flagPole.flagY < flagPole.y + flagPole.height - 35) {
                flagPole.flagY += 2;
            } else {
                clearInterval(slideInterval);
            }
        }, 16);
    }
    
    audio.playVictory();
}

function showVictoryScreen() {
    // Populate stats in UI card
    document.getElementById('vic-score').innerText = score;
    document.getElementById('vic-coins').innerText = coins;
    document.getElementById('vic-lives').innerText = lives;

    document.getElementById('victory-screen').classList.remove('hidden');
}

function gameOver() {
    currentState = STATES.GAMEOVER;
    closeMathBattle();
    
    document.getElementById('go-score').innerText = score;
    document.getElementById('go-coins').innerText = coins;
    
    document.getElementById('gameover-screen').classList.remove('hidden');
}

function resetGame() {
    // Hide screens
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('victory-screen').classList.add('hidden');
    document.getElementById('menu-screen').classList.add('hidden');
    document.getElementById('math-battle-screen').classList.add('hidden');

    // Reset statistics
    score = 0;
    coins = 0;
    lives = 3;
    cameraX = 0;
    updateHUD();

    // Create player at start position
    player = new Player(100, 100);

    // Setup level layout
    generateLevel();

    // Start playing
    currentState = STATES.PLAYING;
}

function updateHUD() {
    // Padding score: e.g., 001200
    const scoreStr = String(score).padStart(6, '0');
    document.getElementById('score-val').innerText = scoreStr;
    
    // Coin count
    document.getElementById('coins-val').innerText = `🪙 x${String(coins).padStart(2, '0')}`;

    // Lives display
    const hearts = document.querySelectorAll('#lives-container .corazon');
    hearts.forEach((heart, index) => {
        if (index < lives) {
            heart.classList.remove('lost');
        } else {
            heart.classList.add('lost');
        }
    });
}

// 11. Initializer & Event Listeners
window.addEventListener('load', () => {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');

    // Register Keyboard Handlers
    window.addEventListener('keydown', (e) => {
        keys[e.code] = true;
        
        // Prevent default space/arrow scrolling behavior in browser
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
            e.preventDefault();
        }

        // Keyboard bindings for Math Battle (Keys '1', '2', '3')
        if (currentState === STATES.BATTLE) {
            if (e.code === 'Digit1' || e.code === 'Numpad1') {
                submitMathAnswer(0);
            } else if (e.code === 'Digit2' || e.code === 'Numpad2') {
                submitMathAnswer(1);
            } else if (e.code === 'Digit3' || e.code === 'Numpad3') {
                submitMathAnswer(2);
            }
        }
    });

    window.addEventListener('keyup', (e) => {
        keys[e.code] = false;
    });

    // Register Button Event Handlers
    document.getElementById('btn-start').addEventListener('click', () => {
        audio.init();
        resetGame();
    });

    document.getElementById('go-retry-btn').addEventListener('click', () => {
        audio.init();
        resetGame();
    });

    document.getElementById('vic-retry-btn').addEventListener('click', () => {
        audio.init();
        resetGame();
    });

    // Math options click listeners
    for (let i = 0; i < 3; i++) {
        document.getElementById(`option-${i}`).addEventListener('click', () => {
            submitMathAnswer(i);
        });
    }

    // Start running the loop
    animationFrameId = requestAnimationFrame(gameLoop);
});

