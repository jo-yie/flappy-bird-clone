import { Scene } from 'phaser';
import { Bird } from '../gameObjects/Bird.js';
import { Physics } from 'phaser';

export class Game extends Scene
{
    constructor ()
    {
        super('Game');
    }

    preload() { 
    }

    create () {
        // reset flags 
        this.gameStart = false;
        this.score = 0;
        this.gameSpeed = 200; // pixels per second

        // background
        this.background = this.add.tileSprite
            (0, 250, this.game.config.width, this.game.config.height, 'background-day')
            .setOrigin(0, 0);

        this.scoreText = this.add.text(16, 730, 'Score: 0', { fontSize: '48px' })
            .setDepth(2);
        this.speedText = this.add.text(16, 650, `Speed: ${this.gameSpeed}`, { fontSize: '24px' })
            .setDepth(2);

        // base
        this.base = this.add.tileSprite
            (0, this.game.config.height - 112, this.game.config.width, 112, 'base')
            .setOrigin(0, 0)
            .setDepth(1);
        this.physics.add.existing(this.base, true); 

        // bird
        this.bird = new Bird(this, 400, 400);
        this.bird.idle();

        this.physics.add.collider(this.bird, this.base, this.gameOver, null, this);

        // input 
        this.cursors = this.input.keyboard.createCursorKeys();

        // pipes 
        this.pipes = this.physics.add.group();
        this.physics.add.collider(this.bird, this.pipes, this.gameOver, null, this);

        // pipe timer
        this.pipeTimer = this.time.addEvent({
            delay: 1500, 
            callback: this.generatePipes,
            callbackScope: this,
            loop: true, 
            paused: true
        });

    }

    update(time, delta) { 
        if (this.gameStart) {
            // this.background.tilePositionX += 0.5;
            // this.base.tilePositionX += 200 * (delta / 1000);
            this.base.tilePositionX += this.gameSpeed * (delta / 1000);
        }

        if (this.cursors.up.isDown) {
            if (!this.gameStart) {
                this.gameStart = true;
                this.pipeTimer.paused = false;
            }
            this.bird.moveUp();
        }

        this.pipes.getChildren().forEach(pipe => {
            if (!pipe.scored && pipe.texture.key === 'pipe-up' && pipe.x + pipe.width < this.bird.x) {
                pipe.scored = true;
                this.increaseScore();
            }
        });
    }

    // flying tofu with chomping pipes

    generatePipes() {
        // sensible gap for a Flappy-style game (tweak to taste)
        const gap = 200;

        // spawn just off the right edge so pipes enter smoothly
        const pipeX = this.game.config.width + 50;

        // choose a center Y for the gap — keep the gap fully inside the play area
        const minCenterY = 100 + gap / 2;
        const maxCenterY = this.game.config.height - 112 - 100 - gap / 2;
        const centerY = Phaser.Math.Between(minCenterY, maxCenterY);

        // TOP pipe: its BOTTOM should sit at (centerY - gap/2)
        // Use the texture that visually points *downwards* for the top pipe.
        // If your key is named 'pipe-down' (opening faces down) use that here.
        const pipeTop = this.pipes.create(pipeX, centerY - gap / 2, 'pipe-down')
            .setOrigin(0, 1)   // origin = bottom-left -> y coordinate is the bottom of this sprite
            .setImmovable(true);

        // BOTTOM pipe: its TOP should sit at (centerY + gap/2)
        // Use the texture that visually points *upwards* for the bottom pipe.
        const pipeBottom = this.pipes.create(pipeX, centerY + gap / 2, 'pipe-up')
            .setOrigin(0, 0)   // origin = top-left -> y coordinate is the top of this sprite
            .setImmovable(true);

        // ensure they don't fall (no gravity) and move left
        pipeTop.body.allowGravity = false;
        pipeBottom.body.allowGravity = false;
        pipeTop.body.velocity.x = -this.gameSpeed;
        pipeBottom.body.velocity.x = -this.gameSpeed;

        pipeTop.checkWorldBounds = true;
        pipeTop.outOfBoundsKill = true;
        pipeBottom.checkWorldBounds = true;
        pipeBottom.outOfBoundsKill = true;

    }

    increaseScore() {
        this.score += 1;
        this.scoreText.setText('Score: ' + this.score);

        if (this.score % 5 == 0) {
            // increase game speed 
            this.gameSpeed += 10;
            this.speedText.setText(`Speed: ${ this.gameSpeed }`);

            // update pipe velocity 
            this.pipes.getChildren().forEach(pipe => {
                pipe.body.velocity.x = -this.gameSpeed;
            });

            // adjust spawn interval (shorter as speed increases)
            const pipeInterval = Math.max(700, 1500 - this.gameSpeed);
            this.pipeTimer.delay = pipeInterval;
        }

    }

    gameOver() { 
        this.physics.pause();
        this.scene.pause()

        this.bird.setTint(0xff0000);
        this.pipeTimer.paused = true;
        this.bird.stop();

        this.scene.launch('GameOver', { score: this.score });
    }

}
