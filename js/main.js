import { GameEngine } from './game_engine.js';
import { GUI } from './gui_main.js';

class Game {
  constructor() {
    this.engine = new GameEngine();
    this.gui = new GUI(this.engine);
    this.initialize();
    this.updateDevNotes();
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

  updateDevNotes() {
    const devMessages = document.getElementById('dev-messages');
    devMessages.innerHTML = `
      <div class="dev-note">
        <h4>Current Status:</h4>
        <ul>
          <li>✓ Basic game flow structure</li>
          <li>✓ Player areas and ingredient offering areas</li>
          <li>✓ Basic ingredient selection</li>
          <li>✓ Flask visualization</li>
        </ul>
        
        <h4>Next Up:</h4>
        <ul>
          <li>Enhance particle effects for ingredient additions</li>
          <li>Implement artifact and spectral infusion effects</li>
          <li>Add proper win condition check</li>
          <li>Enhance shop phase implementation</li>
        </ul>

        <h4>Known Issues:</h4>
        <ul>
          <li>Score calculation needs refinement</li>
          <li>Shopping phase needs more polish</li>
          <li>Need better visual feedback for actions</li>
        </ul>

        <h4>Design Questions:</h4>
        <ul>
          <li>Should we show target ranges visually?</li>
          <li>Would a mixture preview be helpful?</li>
          <li>Consider adding undo button for misclicks?</li>
        </ul>
      </div>
    `;
  }
}

// Start the game
window.addEventListener('DOMContentLoaded', () => {
  window.game = new Game();
});