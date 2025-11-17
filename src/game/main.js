import { Preloader } from './scenes/Preloader';
import { Game as MainGame } from './scenes/Game';
import { GameOver } from './scenes/GameOver';
import { AUTO, Scale,Game } from 'phaser';

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config = {
    type: AUTO,
    // width: 1280,
    // height: 720,
    width: 800, 
    height: 800,
    parent: 'game-container',
    backgroundColor: '#4dc2cb',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 }, 
            debug: false
        }
    },
    scale: {
        // mode: Scale.FIT,
        mode: Scale.Center,
        autoCenter: Scale.CENTER_BOTH
    },
    scene: [
        Preloader,
        MainGame, 
        GameOver
    ]
};

const StartGame = (parent) => {
    return new Game({ ...config, parent });
}

export default StartGame;
