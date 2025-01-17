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
window.game = new Game();

// Add initial dev note
const devMessages = document.getElementById('dev-messages');
devMessages.innerHTML = `
  <p>Initial scaffolding established! Next steps:</p>
  <ul>
    <li>Implement basic game flow and state management</li>
    <li>Add visual feedback for ingredient selection</li>
    <li>Develop scoring system prototype</li>
    <li>Create basic flask visualization</li>
  </ul>
  <p>Key design considerations:</p>
  <ul>
    <li>Using modular architecture to support easy expansion</li>
    <li>Implementing robust state management</li>
    <li>Focusing on visual feedback for player actions</li>
  </ul>
`;