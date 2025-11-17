import { Physics } from 'phaser';

export class Bird extends Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'bird-mid');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
    }

    moveUp() {
        this.setVelocityY(-300);
        this.anims.play('up', true);
        this.setGravityY(600);
    }
    
    idle() { 
        this.anims.create({
            key: 'idle',
            frames: [
                { key: 'bird-up' },
                { key: 'bird-mid' },
                { key: 'bird-down' }
            ],
            frameRate: 6.5,
            repeat: -1
        });
        this.setGravityY(0);
        this.setVelocityY(0);
        this.anims.play('idle', true);
    }

    stop() { 
        this.setVelocityY(0);
        this.setGravityY(0);
        this.anims.stop();
        this.anims.play('stop', true);
    }
}