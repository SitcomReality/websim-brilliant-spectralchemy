import { GameEngine } from './game_engine.js';
import { GUI } from './gui_main.js';

class Game {
  constructor() {
    this.engine = new GameEngine();
    this.gui = new GUI(this.engine);
    this.initialize();
  }

  initialize() {
    // Set up event listeners
    document.getElementById('start-game').addEventListener('click', () => this.startNewGame());
  }

  startNewGame() {
    const maxScore = parseInt(document.getElementById('max-score').value);
    const flaskCapacity = parseInt(document.getElementById('flask-capacity').value);
    
    this.engine.startNewGame({
      maxScore,
      flaskCapacity
    });
    
    document.getElementById('new-game-panel').classList.add('hidden');
    document.getElementById('game-area').classList.remove('hidden');
    
    this.gui.refreshDisplay();
  }
}

// Start the game
window.addEventListener('DOMContentLoaded', () => {
  window.game = new Game();
});

// Add initial dev note
const devMessages = document.getElementById('dev-messages');
devMessages.innerHTML = `
  <p>Initial scaffolding established! Next steps:</p>
  <ul>
    <li>Implementation of basic ingredient generation</li>
    <li>Integration of scoring system</li>
    <li>Adding visual feedback for ingredient selection</li>
    <li>Enhanced flask visualization with particle effects</li>
  </ul>
  <p>Current Status:</p>
  <ul>
    <li>Basic game flow structure implemented</li>
    <li>Player areas and ingredient offering areas set up</li>
    <li>Module architecture in place for extensibility</li>
  </ul>
`;