import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    preload ()
    {
        this.load.setPath('assets');
        
        this.load.image('background-day', 'background-day.png');

        this.load.image('bird-down', 'yellowbird-downflap.png');
        this.load.image('bird-up', 'yellowbird-upflap.png');
        this.load.image('bird-mid', 'yellowbird-midflap.png');

        this.load.image('pipe-up', 'pipe-green-up.png');
        this.load.image('pipe-down', 'pipe-green-down.png');

        this.load.image('pipe-up-head', 'pipe-green-up-head.png');
        this.load.image('pipe-up-body', 'pipe-green-up-body.png');
        this.load.image('pipe-down-head', 'pipe-green-down-head.png');
        this.load.image('pipe-down-body', 'pipe-green-down-body.png');

        this.load.image('base', 'base.png');

    }

    create ()
    {
        this.scene.start('Game');
    }
}