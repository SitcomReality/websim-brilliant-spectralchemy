import { FlaskRenderer } from './gui_flask.js';

export class PlayerAreaGUI {
  constructor(container, playerIndex, gameEngine) {
    this.container = container;
    this.playerIndex = playerIndex;
    this.gameEngine = gameEngine;
    this.flaskRenderer = new FlaskRenderer(
      container.querySelector('.flask')
    );
    this.setupEventListeners();
  }

  update() {
    const player = this.gameEngine.state.players[this.playerIndex];
    
    // Update active player highlight
    this.container.classList.toggle('active', 
      this.playerIndex === this.gameEngine.state.currentPlayer);

    // Update HSL display
    const hslDisplay = this.container.querySelector('.hsl-display');
    const {h, s, l} = player.flask.currentHSL;
    hslDisplay.innerHTML = `
      <div>Hue: ${Math.round(h)}°</div>
      <div>Saturation: ${Math.round(s)}%</div>
      <div>Luminance: ${Math.round(l)}%</div>
    `;

    // Update scores
    this.container.querySelector('.total-score').textContent = 
      `Total Score: ${player.totalScore}`;
    this.container.querySelector('.phase-score').textContent = 
      `Phase Score: ${player.phaseScore}`;
    this.container.querySelector('.coins').textContent = 
      `Coins: ${player.coins}`;

    // Update flask visualization
    this.flaskRenderer.updateContents(
      player.flask.currentHSL,
      player.flask.volume,
      player.flask.contents.filter(i => i.type === 'artifact')
    );

    // Update ingredients history
    const history = this.container.querySelector('.ingredients-history');
    history.innerHTML = player.flask.contents.map(ingredient => {
      return `<div class="ingredient-history-item">
        ${this.formatIngredientHistory(ingredient)}
      </div>`;
    }).join('');

    // Update traits
    const traitsList = this.container.querySelector('.traits-list');
    traitsList.innerHTML = player.traits.map(trait => {
      return `<div class="trait-item tooltipped" 
        data-tooltip="${this.gameEngine.traitManager.getTraitTooltip(trait)}">
        ${trait.name}
      </div>`;
    }).join('');
  }

  formatIngredientHistory(ingredient) {
    switch(ingredient.type) {
      case 'essence':
        return `${ingredient.volume}mL (H:${Math.round(ingredient.hsl.h)}° 
          S:${Math.round(ingredient.hsl.s)}% L:${Math.round(ingredient.hsl.l)}%)`;
      case 'artifact':
        return `${ingredient.name} Artifact`;
      case 'spectral':
        return 'Spectral Infusion: ' + 
          Object.entries(ingredient.modifiers)
            .map(([key, mod]) => 
              `${key.toUpperCase()} ${mod.effect} ${Math.round(mod.value)}`)
            .join(', ');
      default:
        return 'Unknown ingredient';
    }
  }

  setupEventListeners() {
    // Set up tooltip functionality
    this.container.addEventListener('mouseover', e => {
      const tooltipped = e.target.closest('.tooltipped');
      if (tooltipped) {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.innerHTML = tooltipped.dataset.tooltip;
        document.body.appendChild(tooltip);
        
        const rect = tooltipped.getBoundingClientRect();
        tooltip.style.left = `${rect.left}px`;
        tooltip.style.top = `${rect.bottom + 5}px`;
        
        tooltipped.addEventListener('mouseout', () => tooltip.remove(), 
          { once: true });
      }
    });
  }
}