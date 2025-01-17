import { FlaskRenderer } from './gui_flask.js';

export class IngredientOfferingGUI {
  constructor(container, gameEngine) {
    this.container = container;
    this.gameEngine = gameEngine;
    this.grid = container.querySelector('.ingredients-grid');
    this.setupEventListeners();
  }

  update() {
    const currentPlayer = this.gameEngine.state.players[
      this.gameEngine.state.currentPlayer
    ];

    this.grid.innerHTML = this.gameEngine.state.currentIngredients
      .map((ingredient, index) => {
        const preview = this.calculatePreview(ingredient, currentPlayer);
        return `
          <div class="ingredient-card tooltipped" data-index="${index}"
               data-tooltip="${this.getIngredientTooltip(ingredient, preview)}">
            ${this.formatIngredient(ingredient)}
            <div class="preview-effect">
              ${this.formatPreview(preview)}
            </div>
          </div>
        `;
      }).join('');
  }

  calculatePreview(ingredient, player) {
    // Create a deep copy of player's flask state
    const previewState = {
      contents: [...player.flask.contents],
      currentHSL: {...player.flask.currentHSL},
      volume: player.flask.volume
    };

    // Simulate adding the ingredient
    this.gameEngine.simulateIngredient(previewState, ingredient);

    // Calculate new score
    const newScore = this.gameEngine.calculateScore(
      previewState, 
      this.gameEngine.state.targets
    );

    return {
      hsl: previewState.currentHSL,
      volume: previewState.volume,
      scoreDelta: newScore - player.phaseScore
    };
  }

  formatIngredient(ingredient) {
    switch(ingredient.type) {
      case 'essence':
        return `
          <div class="essence-preview" 
               style="background-color: hsl(${ingredient.hsl.h}, 
                                           ${ingredient.hsl.s}%, 
                                           ${ingredient.hsl.l}%)">
          </div>
          <div>${ingredient.volume}mL Essence</div>
        `;
      case 'artifact':
        return `
          <div class="artifact-preview">
            ${this.getArtifactIcon(ingredient)}
          </div>
          <div>${ingredient.name}</div>
        `;
      case 'spectral':
        return `
          <div class="spectral-preview">
            ${this.getSpectralIcon(ingredient)}
          </div>
          <div>Spectral Infusion</div>
        `;
    }
  }

  getArtifactIcon(artifact) {
    // Return SVG icon based on artifact type
    const icons = {
      'invert-hue': `<svg>...</svg>`, // Actual SVG content here
      'double-next': `<svg>...</svg>`,
      'undo-last': `<svg>...</svg>`,
      'duplicate-last': `<svg>...</svg>`,
      'lock-saturation': `<svg>...</svg>`
    };
    return icons[artifact.effect] || `<svg>...</svg>`;
  }

  getSpectralIcon(spectral) {
    return `<svg class="spectral-icon">
      <defs>
        <radialGradient id="spectralGrad">
          <stop offset="0%" stop-color="white"/>
          <stop offset="100%" stop-color="purple"/>
        </radialGradient>
      </defs>
      <circle cx="25" cy="25" r="20" fill="url(#spectralGrad)">
        <animate attributeName="r" values="18;22;18" 
                 dur="2s" repeatCount="indefinite"/>
      </circle>
    </svg>`;
  }

  formatPreview(preview) {
    return `
      <div>New HSL: ${Math.round(preview.hsl.h)}°, 
                     ${Math.round(preview.hsl.s)}%, 
                     ${Math.round(preview.hsl.l)}%</div>
      <div>Volume: ${preview.volume}mL</div>
      <div class="score-preview ${preview.scoreDelta >= 0 ? 'positive' : 'negative'}">
        Score: ${preview.scoreDelta >= 0 ? '+' : ''}${preview.scoreDelta}
      </div>
    `;
  }

  getIngredientTooltip(ingredient, preview) {
    let tooltip = '<div class="ingredient-tooltip">';
    
    switch(ingredient.type) {
      case 'essence':
        tooltip += `
          <h4>${ingredient.volume}mL Essence</h4>
          <p>HSL: ${Math.round(ingredient.hsl.h)}°, 
                  ${Math.round(ingredient.hsl.s)}%, 
                  ${Math.round(ingredient.hsl.l)}%</p>
        `;
        break;
      case 'artifact':
        tooltip += `
          <h4>${ingredient.name} Artifact</h4>
          <p>${this.getArtifactDescription(ingredient)}</p>
        `;
        break;
      case 'spectral':
        tooltip += `
          <h4>Spectral Infusion</h4>
          <p>${this.getSpectralDescription(ingredient)}</p>
        `;
        break;
    }

    tooltip += `
      <div class="preview-section">
        <h5>Effect Preview:</h5>
        <p>New HSL: ${Math.round(preview.hsl.h)}°, 
                    ${Math.round(preview.hsl.s)}%, 
                    ${Math.round(preview.hsl.l)}%</p>
        <p>New Volume: ${preview.volume}mL</p>
        <p>Score Change: ${preview.scoreDelta >= 0 ? '+' : ''}${preview.scoreDelta}</p>
      </div>
    </div>`;

    return tooltip;
  }

  setupEventListeners() {
    this.grid.addEventListener('click', e => {
      const card = e.target.closest('.ingredient-card');
      if (card) {
        const index = parseInt(card.dataset.index);
        this.gameEngine.selectIngredient(index);
      }
    });

    this.container.querySelector('#shuffle-ingredients')
      .addEventListener('click', () => {
        this.gameEngine.shuffleIngredients();
      });
  }

  getArtifactDescription(artifact) {
    // Add this method to return a description of the artifact
    // For example:
    switch (artifact.effect) {
      case 'invert-hue':
        return 'Inverts the hue of the flask contents.';
      case 'double-next':
        return 'Doubles the effect of the next ingredient.';
      case 'undo-last':
        return 'Reverts the last ingredient addition.';
      case 'duplicate-last':
        return 'Duplicates the last ingredient addition.';
      case 'lock-saturation':
        return 'Locks the saturation of the flask contents.';
      default:
        return 'Unknown artifact effect.';
    }
  }

  getSpectralDescription(spectral) {
    // Add this method to return a description of the spectral infusion
    // For example:
    return 'A spectral infusion that affects the flask contents.';
  }
}