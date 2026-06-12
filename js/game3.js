/**
 * Penguin Math Bros - Game Engine (Level 3: Night Theme)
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
        osc.frequency.setValueAtTime(987.77, now);
        osc.frequency.setValueAtTime(1318.51, now + 0.08);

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
        const notes = [523.25, 659.25, 783.99, 1046.50];
        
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
        osc.frequency.setValueAtTime(130, now);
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
        const notes = [392.00, 349.23, 311.13, 246.94];
        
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
        const notes = [
            { f: 523.25, d: 0.1 },
            { f: 659.25, d: 0.1 },
            { f: 783.99, d: 0.1 },
            { f: 1046.50, d: 0.1 },
            { f: 1318.51, d: 0.1 },
            { f: 1567.98, d: 0.3 },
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

const audio = new RetroAudio();

// 2. Constants & Configuration
const TILE_SIZE = 40;
const GRAVITY = 0.5;
const FRICTION = 0.85;
const WALK_SPEED = 0.45;
const MAX_WALK_SPEED = 4.0;
const JUMP_FORCE = -11.5;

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
let levelWidth = 4000;
let particles = [];

let player;
let blocks = [];
let coinsEntities = [];
let enemies = [];
let flagPole = null;
let castle = null;

let activeEnemy = null;
let currentEquation = {};
let mathTimer = 0;
let mathTimerMax = 12000;
let lastMathTime = 0;
let mathTimeRemaining = 0;

// Parallax background stars instead of clouds
let clouds = [
    { x: 100, y: 80, speed: 0.05, size: 2 },
    { x: 250, y: 40, speed: 0.03, size: 3 },
    { x: 400, y: 120, speed: 0.04, size: 2 },
    { x: 600, y: 70, speed: 0.02, size: 1.5 },
    { x: 750, y: 150, speed: 0.06, size: 3 },
    { x: 900, y: 90, speed: 0.03, size: 2 },
    { x: 1100, y: 50, speed: 0.05, size: 2.5 },
    { x: 1300, y: 130, speed: 0.04, size: 1.5 },
    { x: 1500, y: 60, speed: 0.02, size: 3 },
    { x: 1750, y: 110, speed: 0.05, size: 2 },
    { x: 2000, y: 80, speed: 0.03, size: 2.5 },
    { x: 2300, y: 140, speed: 0.06, size: 2 },
    { x: 2600, y: 50, speed: 0.02, size: 3 },
    { x: 2900, y: 100, speed: 0.04, size: 1.5 },
    { x: 3200, y: 70, speed: 0.03, size: 2.5 },
    { x: 3500, y: 120, speed: 0.05, size: 2 },
    { x: 3800, y: 60, speed: 0.02, size: 3 }
];

// 4. Classes for Game Entities

// Player Class (Penguin with a Cyan Cap)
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
            
            if (castle && this.x >= castle.x + TILE_SIZE * 1.2) {
                this.vx = 0;
                this.x = castle.x + TILE_SIZE * 1.2;
                showVictoryScreen();
            }
            return;
        }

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

        if (this.vx > MAX_WALK_SPEED) this.vx = MAX_WALK_SPEED;
        if (this.vx < -MAX_WALK_SPEED) this.vx = -MAX_WALK_SPEED;

        this.vy += GRAVITY;
        if (this.vy > 12) this.vy = 12;

        if ((keys['ArrowUp'] || keys['Space'] || keys['KeyW'] || keys['w']) && this.isOnGround) {
            this.vy = JUMP_FORCE;
            this.isOnGround = false;
            audio.playJump();
        }

        this.x += this.vx;
        this.checkHorizontalCollisions();

        this.y += this.vy;
        this.checkVerticalCollisions();

        if (this.x < 0) this.x = 0;
        if (this.y > canvas.height + 100) {
            this.die();
        }
    }

    checkHorizontalCollisions() {
        blocks.forEach(block => {
            if (this.collidesWith(block)) {
                if (this.vx > 0) {
                    this.x = block.x - this.width;
                    this.vx = 0;
                } else if (this.vx < 0) {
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
                if (this.vy > 0) {
                    this.y = block.y - this.height;
                    this.vy = 0;
                    this.isOnGround = true;
                } else if (this.vy < 0) {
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
        
        const el = document.getElementById('contenedor-principal');
        el.classList.add('screen-shake');
        setTimeout(() => el.classList.remove('screen-shake'), 400);

        if (lives <= 0) {
            audio.playGameOver();
            gameOver();
        } else {
            audio.playWrong();
            this.vx = 0;
            this.vy = 0;
            let respawnX = Math.max(100, this.x - 200);
            this.x = respawnX;
            this.y = 100;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        if (!this.facingRight) {
            ctx.translate(this.width, 0);
            ctx.scale(-1, 1);
        }

        const w = this.width;
        const h = this.height;

        const walkCycle = Math.sin(this.walkFrame) * 4;
        ctx.fillStyle = '#0284c7'; // Dark blue/cyan feet
        
        if (this.isOnGround && Math.abs(this.vx) > 0.1) {
            ctx.beginPath();
            ctx.ellipse(8, h - 2, 6, 3, 0, 0, Math.PI * 2);
            ctx.ellipse(w - 8, h - 2 + walkCycle, 6, 3, 0, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.ellipse(8, h - 2, 6, 3, 0, 0, Math.PI * 2);
            ctx.ellipse(w - 8, h - 2, 6, 3, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#0f172a'; // Extra dark body
        ctx.beginPath();
        ctx.ellipse(w / 2, h / 2 + 2, w / 2, h / 2 - 3, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(w / 2 + 2, h / 2 + 5, w / 2 - 4, h / 2 - 7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.save();
        if (!this.isOnGround) {
            ctx.translate(2, h / 2);
            ctx.rotate(-Math.PI / 4);
            ctx.beginPath();
            ctx.ellipse(0, 0, 4, 10, 0, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.translate(2, h / 2 + 2);
            ctx.rotate(Math.PI / 8 + Math.sin(this.walkFrame * 2) * 0.1);
            ctx.beginPath();
            ctx.ellipse(0, 0, 4, 11, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        ctx.fillStyle = '#ea580c'; // Beak
        ctx.beginPath();
        ctx.moveTo(w - 2, h / 2 - 8);
        ctx.lineTo(w + 5, h / 2 - 5);
        ctx.lineTo(w - 2, h / 2 - 2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(w - 8, h / 2 - 10, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(w - 7, h / 2 - 10, 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Glowing Cyan Cap
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.ellipse(w / 2 - 1, 6, w / 2 + 2, 6, 0, Math.PI, 0);
        ctx.fill();
        
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-2, 7);
        ctx.lineTo(w + 3, 5);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(w / 2 - 2, 3, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0284c7';
        ctx.font = 'bold 5px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('×', w / 2 - 2, 3); // Level 3 multiplication badge symbol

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
        this.type = type;
        this.hit = false;
    }

    draw() {
        ctx.save();
        if (this.type === 'ground') {
            // Dark night stones
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            // Glowing cyan cap
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(this.x, this.y, this.width, 8);

            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1;
            ctx.strokeRect(this.x, this.y, this.width, this.height);
        } 
        else if (this.type === 'brick') {
            ctx.fillStyle = '#334155'; // Charcoal Brick
            ctx.fillRect(this.x, this.y, this.width, this.height);

            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x, this.y, this.width, this.height);

            ctx.strokeRect(this.x, this.y, this.width / 2, this.height / 2);
            ctx.strokeRect(this.x + this.width / 2, this.y + this.height / 2, this.width / 2, this.height / 2);
        }
        else if (this.type === 'question') {
            const pulse = Math.sin(Date.now() / 150) * 1.5;
            ctx.fillStyle = '#0284c7'; // Sky blue glowing block
            ctx.fillRect(this.x, this.y, this.width, this.height);

            ctx.strokeStyle = '#0369a1';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(this.x, this.y, this.width, this.height);

            ctx.fillStyle = '#e2e8f0';
            ctx.font = `bold ${19 + pulse}px Poppins`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('?', this.x + this.width / 2, this.y + this.height / 2);

            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(this.x + 3, this.y + 3, 2, 2);
            ctx.fillRect(this.x + this.width - 5, this.y + 3, 2, 2);
            ctx.fillRect(this.x + 3, this.y + this.height - 5, 2, 2);
            ctx.fillRect(this.x + this.width - 5, this.y + this.height - 5, 2, 2);
        }
        else if (this.type === 'empty') {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x, this.y, this.width, this.height);
            
            ctx.fillStyle = '#020617';
            ctx.beginPath();
            ctx.arc(this.x + 4, this.y + 4, 1.5, 0, Math.PI*2);
            ctx.arc(this.x + this.width - 4, this.y + 4, 1.5, 0, Math.PI*2);
            ctx.arc(this.x + 4, this.y + this.height - 4, 1.5, 0, Math.PI*2);
            ctx.arc(this.x + this.width - 4, this.y + this.height - 4, 1.5, 0, Math.PI*2);
            ctx.fill();
        }
        else if (this.type === 'pipe') {
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(this.x, this.y, this.width, this.height);

            ctx.fillStyle = '#334155';
            ctx.fillRect(this.x + 4, this.y, 8, this.height);

            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 3;
            ctx.strokeRect(this.x, this.y, this.width, this.height);
        }
        ctx.restore();
    }
}

// Enemy Class (Blue Ice Monster patrolling back and forth)
class Enemy {
    constructor(x, y, rangeStart, rangeEnd, type = 'multiplication') {
        this.x = x;
        this.y = y;
        this.width = 34;
        this.height = 34;
        this.speed = 1.3; // Speed increased for final level
        this.rangeStart = rangeStart;
        this.rangeEnd = rangeEnd;
        this.facingRight = false;
        this.type = type;
        this.walkFrame = 0;
    }

    update() {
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

        ctx.fillStyle = '#0f172a';
        const footYOffset = Math.sin(this.walkFrame) * 3;
        ctx.fillRect(6, h - 4, 8, 4);
        ctx.fillRect(w - 14, h - 4 + footYOffset, 8, 4);

        let bodyColor = '#fda4af'; // Pink/Red for multiplication focus
        let borderHighlight = '#f43f5e';
        if (this.type === 'subtraction') {
            bodyColor = '#a78bfa';
            borderHighlight = '#8b5cf6';
        } else if (this.type === 'addition') {
            bodyColor = '#67e8f9';
            borderHighlight = '#06b6d4';
        }

        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.roundRect(0, 0, w, h - 4, 8);
        ctx.fill();

        ctx.fillStyle = borderHighlight;
        ctx.beginPath();
        ctx.moveTo(4, 0); ctx.lineTo(8, -5); ctx.lineTo(12, 0);
        ctx.moveTo(w - 12, 0); ctx.lineTo(w - 8, -5); ctx.lineTo(w - 4, 0);
        ctx.moveTo(0, 8); ctx.lineTo(-4, 12); ctx.lineTo(0, 16);
        ctx.moveTo(w, 8); ctx.lineTo(w + 4, 12); ctx.lineTo(w, 16);
        ctx.fill();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(0, 0, w, h - 4, 8);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(8, 12, 5, 0, Math.PI * 2);
        ctx.arc(w - 8, 12, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(8 + (this.facingRight ? 1 : -1), 12, 2, 0, Math.PI * 2);
        ctx.arc(w - 8 + (this.facingRight ? 1 : -1), 12, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(3, 7); ctx.lineTo(12, 10);
        ctx.moveTo(w - 3, 7); ctx.lineTo(w - 12, 10);
        ctx.stroke();

        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(w/2, 21, 4, Math.PI, 0, false);
        ctx.stroke();

        ctx.restore();
    }
}

// Coin Entity Class (Silver/Cyan Theme)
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
        
        const spin = Math.sin(Date.now() / 150);
        ctx.scale(spin, 1);

        ctx.fillStyle = '#e2e8f0'; // Silver metallic
        ctx.beginPath();
        ctx.ellipse(0, 0, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#38bdf8'; // Glowing cyan center detail
        ctx.fillRect(-2, -this.height / 4, 3.5, this.height / 2);

        ctx.restore();
    }
}

// Particle Class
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
        this.type = type;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2;
        this.life--;
    }

    draw() {
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life / this.maxLife;

        if (this.type === 'coin') {
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.type === 'star') {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y - this.size);
            ctx.lineTo(this.x + this.size, this.y);
            ctx.lineTo(this.x, this.y + this.size);
            ctx.lineTo(this.x - this.size, this.y);
            ctx.closePath();
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

// Castle structure
class Castle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        ctx.fillStyle = '#1e293b'; // Slate dark castle
        ctx.fillRect(0, 0, TILE_SIZE * 4, TILE_SIZE * 3);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.strokeRect(0, 0, TILE_SIZE * 4, TILE_SIZE * 3);

        ctx.fillStyle = '#0f172a';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(i * TILE_SIZE + 5, -12, TILE_SIZE - 10, 12);
        }

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(TILE_SIZE, -TILE_SIZE * 2, TILE_SIZE * 2, TILE_SIZE * 2);
        ctx.strokeRect(TILE_SIZE, -TILE_SIZE * 2, TILE_SIZE * 2, TILE_SIZE * 2);

        ctx.fillStyle = '#38bdf8'; // Glowing cyan roof
        ctx.beginPath();
        ctx.moveTo(TILE_SIZE, -TILE_SIZE * 2);
        ctx.lineTo(TILE_SIZE * 2, -TILE_SIZE * 3.5);
        ctx.lineTo(TILE_SIZE * 3, -TILE_SIZE * 2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(TILE_SIZE * 2, -TILE_SIZE * 4, 2, TILE_SIZE * 0.6);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(TILE_SIZE * 2, -TILE_SIZE * 4);
        ctx.lineTo(TILE_SIZE * 2 - 15, -TILE_SIZE * 4 + 4);
        ctx.lineTo(TILE_SIZE * 2, -TILE_SIZE * 4 + 8);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#020617';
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
        this.y = y;
        this.height = TILE_SIZE * 8;
        this.flagY = y + 20;
    }

    draw() {
        ctx.save();
        
        ctx.fillStyle = '#475569';
        ctx.fillRect(this.x + 18, this.y, 4, this.height);
        
        ctx.fillStyle = '#0ea5e9'; // Blue ball
        ctx.beginPath();
        ctx.arc(this.x + 20, this.y, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1e293b'; // Slate dark flag
        ctx.fillRect(this.x + 22, this.flagY, 35, 25);
        
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(this.x + 22, this.flagY, 35, 25);

        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(this.x + 39, this.flagY + 12, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 10px Poppins';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('×', this.x + 39, this.flagY + 12);

        ctx.restore();
    }
}

// 5. Level Setup & Generation
function generateLevel() {
    blocks = [];
    coinsEntities = [];
    enemies = [];
    particles = [];

    const totalCols = 100;

    for (let col = 0; col < totalCols; col++) {
        // More pits for Level 3
        const isGap = (col === 15 || col === 16 || 
                       col === 30 || col === 31 || col === 32 || 
                       col === 50 || col === 51 || 
                       col === 70 || col === 71 || col === 72);

        if (!isGap) {
            blocks.push(new Block(col * TILE_SIZE, 11 * TILE_SIZE, TILE_SIZE, TILE_SIZE, 'ground'));
            blocks.push(new Block(col * TILE_SIZE, 10 * TILE_SIZE, TILE_SIZE, TILE_SIZE, 'ground'));
        }
    }

    // Add Pipes
    addPipe(9, 2);
    addPipe(24, 3);
    addPipe(40, 2);
    addPipe(65, 3);

    // Add Floating Bricks & Question Blocks
    addBlocksRow(11, 14, 7, ['brick', 'question', 'brick', 'question']);
    addCoinsRow(12, 13, 4);

    addBlocksRow(26, 29, 6, ['question', 'brick', 'brick', 'question']);
    
    // Pyramid steps
    addStaircase(27, 10, 3, true); 
    addStaircase(33, 10, 3, false);

    addBlocksRow(45, 49, 7, ['brick', 'question', 'question', 'brick']);
    addCoinsRow(46, 48, 4);

    addStaircase(68, 10, 4, true);
    addBlocksRow(74, 80, 5, ['brick', 'question', 'brick', 'question', 'brick']);
    addCoinsRow(75, 79, 2);

    // Add Coins
    coinsEntities.push(new Coin(500, 320));
    coinsEntities.push(new Coin(540, 320));
    coinsEntities.push(new Coin(1150, 280));
    coinsEntities.push(new Coin(1800, 240));
    coinsEntities.push(new Coin(2500, 200));
    coinsEntities.push(new Coin(2900, 320));
    
    // Level 3 Enemies (Mostly Multiplication/Hard Subtraction)
    enemies.push(new Enemy(600, 10 * TILE_SIZE - 34, 450, 750, 'multiplication'));
    enemies.push(new Enemy(1100, 10 * TILE_SIZE - 34, 950, 1200, 'subtraction'));
    enemies.push(new Enemy(1200, 6 * TILE_SIZE - 34, 1050, 1300, 'multiplication'));
    enemies.push(new Enemy(1850, 10 * TILE_SIZE - 34, 1700, 2000, 'multiplication'));
    enemies.push(new Enemy(2050, 6 * TILE_SIZE - 34, 1900, 2150, 'multiplication'));
    enemies.push(new Enemy(2850, 10 * TILE_SIZE - 34, 2650, 3000, 'multiplication'));

    flagPole = new FlagPole(88 * TILE_SIZE, 2 * TILE_SIZE);
    castle = new Castle(92 * TILE_SIZE, 7 * TILE_SIZE);
    
    for (let c = 92; c < 97; c++) {
        blocks.push(new Block(c * TILE_SIZE, 10 * TILE_SIZE, TILE_SIZE, TILE_SIZE, 'ground'));
    }
}

// Helpers
function addPipe(col, height) {
    const x = col * TILE_SIZE;
    blocks.push(new Block(x - 2, (10 - height) * TILE_SIZE, TILE_SIZE + 4, 24, 'pipe'));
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
        const col = startCol + step;
        const stairHeight = stepUp ? (step + 1) : (height - step);
        for (let h = 0; h < stairHeight; h++) {
            blocks.push(new Block(col * TILE_SIZE, (baseRow - h) * TILE_SIZE, TILE_SIZE, TILE_SIZE, 'brick'));
        }
    }
}

// Particle Systems
function createCoinPopParticle(x, y) {
    const coinP = new Particle(x, y - 20, 0, -4, '#e2e8f0', 5, 20, 'coin');
    particles.push(coinP);

    for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 / 6) * i;
        const speed = 1.5 + Math.random() * 2;
        particles.push(new Particle(
            x, y - 10,
            Math.cos(angle) * speed, Math.sin(angle) * speed - 2,
            '#38bdf8', 4, 30, 'star'
        ));
    }
}

function createEnemyExplosionParticles(x, y) {
    for (let i = 0; i < 15; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.0 + Math.random() * 4.0;
        const size = 3 + Math.random() * 4;
        const colors = ['#38bdf8', '#0ea5e9', '#ffffff', '#e2e8f0'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particles.push(new Particle(
            x, y,
            Math.cos(angle) * speed, Math.sin(angle) * speed - 1.5,
            color, size, 40, 'star'
        ));
    }
}

// Math Equation Generator
function generateMathEquation(enemyType) {
    let num1, num2, answer;
    let format = Math.floor(Math.random() * 2);

    if (enemyType === 'addition') {
        num1 = Math.floor(Math.random() * 15) + 5;
        num2 = Math.floor(Math.random() * 12) + 4;
        answer = num2;
        const sum = num1 + num2;
        
        if (format === 0) {
            return {
                text: `${num1} + [?] = ${sum}`,
                answer: answer,
                choices: generateMathChoices(answer, 30)
            };
        } else {
            return {
                text: `[?] + ${num2} = ${sum}`,
                answer: num1,
                choices: generateMathChoices(num1, 30)
            };
        }
    } 
    else if (enemyType === 'subtraction') {
        const topNum = Math.floor(Math.random() * 25) + 15;
        num2 = Math.floor(Math.random() * (topNum - 5)) + 4;
        answer = topNum - num2;

        if (format === 0) {
            return {
                text: `${topNum} - [?] = ${num2}`,
                answer: answer,
                choices: generateMathChoices(answer, 40)
            };
        } else {
            return {
                text: `[?] - ${answer} = ${num2}`,
                answer: topNum,
                choices: generateMathChoices(topNum, 40)
            };
        }
    } 
    else { // 'multiplication' focus (tables up to 9)
        num1 = Math.floor(Math.random() * 8) + 2; // 2 to 9
        num2 = Math.floor(Math.random() * 8) + 2; // 2 to 9
        const product = num1 * num2;
        answer = num2;

        if (format === 0) {
            return {
                text: `${num1} × [?] = ${product}`,
                answer: answer,
                choices: generateMathChoices(answer, 15)
            };
        } else {
            return {
                text: `[?] × ${num2} = ${product}`,
                answer: num1,
                choices: generateMathChoices(num1, 15)
            };
        }
    }
}

function generateMathChoices(correctVal, maxRange) {
    const choices = new Set();
    choices.add(correctVal);

    while (choices.size < 3) {
        const offset = Math.floor(Math.random() * 6) - 3;
        const val = correctVal + (offset === 0 ? 4 : offset);
        if (val >= 0 && val <= maxRange) {
            choices.add(val);
        }
    }

    return Array.from(choices).sort(() => Math.random() - 0.5);
}

// Game Loop & Core Engine
let animationFrameId = null;

function gameLoop(timestamp) {
    if (currentState === STATES.PLAYING || currentState === STATES.VICTORY) {
        updatePlayingState();
        drawPlayingState();
    } else if (currentState === STATES.BATTLE) {
        updateBattleState(timestamp);
        drawPlayingState();
    }
    
    animationFrameId = requestAnimationFrame(gameLoop);
}

function updatePlayingState() {
    player.update();

    const targetCamX = player.x - canvas.width / 3;
    cameraX += (targetCamX - cameraX) * 0.1;
    if (cameraX < 0) cameraX = 0;
    if (cameraX > levelWidth - canvas.width) cameraX = levelWidth - canvas.width;

    if (currentState !== STATES.VICTORY) {
        enemies.forEach(enemy => enemy.update());
    }

    if (currentState !== STATES.VICTORY) {
        coinsEntities.forEach(coin => coin.update());
    }

    particles.forEach(p => p.update());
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

    // Collision: Player & Enemies
    enemies.forEach((enemy, index) => {
        if (player.collidesWith(enemy)) {
            startMathBattle(enemy);
        }
    });

    // Collision: Flagpole
    if (flagPole && player.x + player.width > flagPole.x + 18 && 
        player.x < flagPole.x + 22 && 
        !player.isSlidingFlag && !player.isEnteringCastle) {
        triggerVictory();
    }
}

function drawPlayingState() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    
    // Parallax Night Stars with twinkle effect
    ctx.fillStyle = '#ffffff';
    clouds.forEach(star => {
        let sx = star.x - cameraX * star.speed;
        while (sx < -50) sx += levelWidth;

        const twinkle = Math.sin(Date.now() / 200 + star.x) * 0.4 + 0.6;
        ctx.save();
        ctx.globalAlpha = twinkle;

        ctx.beginPath();
        ctx.moveTo(sx, star.y - star.size * 1.5);
        ctx.lineTo(sx + star.size * 1.5, star.y);
        ctx.lineTo(sx, star.y + star.size * 1.5);
        ctx.lineTo(sx - star.size * 1.5, star.y);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
    });

    ctx.translate(-cameraX, 0);

    if (flagPole) flagPole.draw();
    if (castle) castle.draw();
    blocks.forEach(block => block.draw());
    coinsEntities.forEach(coin => coin.draw());
    enemies.forEach(enemy => enemy.draw());
    particles.forEach(p => p.draw());
    player.draw();

    ctx.restore();
}

// Math Battle Controls & System
function startMathBattle(enemy) {
    activeEnemy = enemy;
    currentState = STATES.BATTLE;
    
    audio.playBattleTransition();
    currentEquation = generateMathEquation(enemy.type);
    
    document.getElementById('math-question').innerText = currentEquation.text;
    
    for (let i = 0; i < 3; i++) {
        const btn = document.getElementById(`option-${i}`);
        const valSpan = document.getElementById(`opt-${i}-val`);
        valSpan.innerText = currentEquation.choices[i];
        btn.className = 'math-btn';
    }
    
    const overlay = document.getElementById('math-battle-screen');
    overlay.classList.remove('hidden');

    mathTimerMax = 12000;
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

    const percentage = (mathTimeRemaining / mathTimerMax) * 100;
    const bar = document.getElementById('math-timer-bar');
    if (bar) {
        bar.style.width = `${percentage}%`;
        if (percentage < 30) {
            bar.style.backgroundColor = '#ef4444';
        } else if (percentage < 60) {
            bar.style.backgroundColor = '#0ea5e9';
        } else {
            bar.style.backgroundColor = '#38bdf8';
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

        score += 500;
        updateHUD();
        createEnemyExplosionParticles(activeEnemy.x + activeEnemy.width / 2, activeEnemy.y + activeEnemy.height / 2);
        enemies = enemies.filter(e => e !== activeEnemy);

        setTimeout(() => {
            closeMathBattle();
        }, 650);

    } else {
        clickedBtn.classList.add('wrong');
        player.die();

        if (lives > 0) {
            setTimeout(() => {
                startMathBattle(activeEnemy);
            }, 800);
        } else {
            closeMathBattle();
        }
    }
}

function handleMathAnswerTimeout() {
    if (currentState !== STATES.BATTLE || !activeEnemy) return;
    player.die();
    if (lives > 0) {
        startMathBattle(activeEnemy);
    } else {
        closeMathBattle();
    }
}

function closeMathBattle() {
    document.getElementById('math-battle-screen').classList.add('hidden');
    activeEnemy = null;
    
    if (lives > 0) {
        currentState = STATES.PLAYING;
    }
}

function triggerVictory() {
    currentState = STATES.VICTORY;
    player.isSlidingFlag = true;
    player.vx = 0;
    
    if (flagPole) {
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

// Stats and screen loading
function showVictoryScreen() {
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
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('victory-screen').classList.add('hidden');
    document.getElementById('menu-screen').classList.add('hidden');
    document.getElementById('math-battle-screen').classList.add('hidden');

    score = 0;
    coins = 0;
    lives = 3;
    cameraX = 0;
    updateHUD();

    player = new Player(100, 100);
    generateLevel();
    currentState = STATES.PLAYING;
}

function updateHUD() {
    const scoreStr = String(score).padStart(6, '0');
    document.getElementById('score-val').innerText = scoreStr;
    document.getElementById('coins-val').innerText = `🪙 x${String(coins).padStart(2, '0')}`;

    const hearts = document.querySelectorAll('#lives-container .corazon');
    hearts.forEach((heart, index) => {
        if (index < lives) {
            heart.classList.remove('lost');
        } else {
            heart.classList.add('lost');
        }
    });
}

// Initializer & Event Listeners
window.addEventListener('load', () => {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');

    window.addEventListener('keydown', (e) => {
        keys[e.code] = true;
        
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
            e.preventDefault();
        }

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

    for (let i = 0; i < 3; i++) {
        document.getElementById(`option-${i}`).addEventListener('click', () => {
            submitMathAnswer(i);
        });
    }

    animationFrameId = requestAnimationFrame(gameLoop);
});
