import { ScoreCalculator } from './score_functions.js';
import { IngredientManager } from './ingredients.js';
import { PhaseManager } from './phase.js';
import { TraitManager } from './traits.js';
import { Shop } from './shop.js';

export class GameEngine {
  constructor() {
    this.state = {
      maxScore: 0,
      flaskCapacity: 0,
      currentPhase: 0,
      currentPlayer: 0,
      players: [
        {
          name: "Player 1",
          totalScore: 0,
          phaseScore: 0,
          coins: 0,
          traits: [],
          flask: {
            contents: [],
            currentHSL: { h: 0, s: 0, l: 0 },
            volume: 0
          }
        },
        {
          name: "Player 2",
          totalScore: 0,
          phaseScore: 0,
          coins: 0,
          traits: [],
          flask: {
            contents: [],
            currentHSL: { h: 0, s: 0, l: 0 },
            volume: 0
          }
        }
      ],
      currentIngredients: [],
      targets: []
    };
    
    this.ingredientManager = new IngredientManager();
    this.scoreCalculator = new ScoreCalculator();
    this.phaseManager = new PhaseManager(this);
    this.traitManager = new TraitManager(this);
    this.shop = new Shop(this);
    this.gui = null;
  }

  startNewGame(config) {
    this.state.maxScore = config.maxScore;
    this.state.flaskCapacity = config.flaskCapacity;
    this.startNewPhase();
  }

  startNewPhase() {
    const phaseState = this.phaseManager.startNewPhase();
    this.state.currentIngredients = this.ingredientManager.generateOffering();
    if (this.gui) this.gui.refreshDisplay();
    return phaseState;
  }

  selectIngredient(index) {
    const currentPlayer = this.state.players[this.state.currentPlayer];
    const selectedIngredient = this.state.currentIngredients[index];
    
    // Add ingredient to flask
    this.addIngredientToFlask(currentPlayer, selectedIngredient);
    
    // Replace selected ingredient
    this.state.currentIngredients = this.ingredientManager.replaceIngredient(
      index, 
      this.state.currentIngredients
    );
    
    // Calculate new score
    currentPlayer.phaseScore = this.calculateScore(
      currentPlayer.flask,
      this.state.targets,
      currentPlayer.traits
    );
    
    // Check if phase should end
    if (this.phaseManager.checkPhaseEnd()) {
      return;
    }
    
    // Switch to next player
    this.state.currentPlayer = (this.state.currentPlayer + 1) % 2;
    
    // Update display
    if (this.gui) this.gui.refreshDisplay();
  }

  shuffleIngredients() {
    this.state.currentIngredients = this.ingredientManager.generateOffering();
    this.state.currentPlayer = (this.state.currentPlayer + 1) % 2;
    if (this.gui) this.gui.refreshDisplay();
  }

  simulateIngredient(flaskState, ingredient) {
    switch(ingredient.type) {
      case 'essence':
        // Update flask HSL and volume
        const newVolume = flaskState.volume + ingredient.volume;
        const ratio = ingredient.volume / newVolume;
        
        flaskState.currentHSL = {
          h: this.interpolateHue(flaskState.currentHSL.h, ingredient.hsl.h, ratio),
          s: this.interpolateLinear(flaskState.currentHSL.s, ingredient.hsl.s, ratio),
          l: this.interpolateLinear(flaskState.currentHSL.l, ingredient.hsl.l, ratio)
        };
        
        flaskState.volume = newVolume;
        break;
      
      case 'artifact':
        flaskState.volume += 5; // Artifacts take up 5mL
        break;
        
      case 'spectral':
        flaskState.volume += 10; // Spectral infusions take up 10mL
        Object.entries(ingredient.modifiers).forEach(([component, mod]) => {
          if (mod.effect === 'multiply') {
            flaskState.currentHSL[component] *= mod.value;
          } else if (mod.effect === 'set') {
            flaskState.currentHSL[component] = mod.value;
          }
        });
        break;
    }

    flaskState.contents.push(ingredient);
  }

  addIngredientToFlask(player, ingredient) {
    this.simulateIngredient(player.flask, ingredient);
  }

  interpolateHue(h1, h2, ratio) {
    const diff = h2 - h1;
    if (Math.abs(diff) <= 180) {
      return h1 + diff * ratio;
    } else {
      if (diff > 0) {
        return (h1 + (diff - 360) * ratio + 360) % 360;
      } else {
        return (h1 + (diff + 360) * ratio + 360) % 360;
      }
    }
  }

  interpolateLinear(v1, v2, ratio) {
    return v1 + (v2 - v1) * ratio;
  }

  calculateScore(flask, targets, traits) {
    return this.scoreCalculator.calculateScore(flask, targets, traits);
  }

  setGUI(gui) {
    this.gui = gui;
  }
}