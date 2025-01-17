export class Shop {
  constructor(gameEngine) {
    this.gameEngine = gameEngine;
    this.currentOffering = [];
    this.currentShopper = null;
  }

  startShoppingPhase() {
    this.currentShopper = this.determineFirstShopper();
    this.generateNewOffering();
    return {
      offering: this.currentOffering,
      currentShopper: this.currentShopper
    };
  }

  determineFirstShopper() {
    // Loser shops first
    const [p1Score, p2Score] = this.gameEngine.state.players.map(p => p.phaseScore);
    if (p1Score === p2Score) {
      return Math.floor(Math.random() * 2);
    }
    return p1Score < p2Score ? 0 : 1;
  }

  generateNewOffering() {
    while (this.currentOffering.length < 3) {
      const trait = this.generateTrait();
      if (!this.currentOffering.find(t => t.name === trait.name)) {
        this.currentOffering.push(trait);
      }
    }
  }

  generateTrait() {
    const traits = [
      {
        name: 'Kickstart',
        description: 'Adds a random Artifact to your potion at the start of each Phase.',
        cost: 300,
        type: 'kickstart',
        timing: 'phaseStart'
      },
      {
        name: 'Essence Hoarder',
        description: 'Adds a random Essence to your potion at the start of each turn.',
        cost: 250,
        type: 'essence-hoarder',
        timing: 'turnStart'
      },
      {
        name: 'Luminance Lover',
        description: 'Increases score by 10% for high-luminance potions (L ≥ 70).',
        cost: 200,
        type: 'luminance-lover',
        timing: 'scoring'
      },
      {
        name: 'Saturation Seeker',
        description: 'Increases score by 10% for high-saturation potions (S ≥ 70).',
        cost: 200,
        type: 'saturation-seeker',
        timing: 'scoring'
      },
      {
        name: 'Saturation Savant',
        description: 'Increases score by 15% for extreme saturation values (>90 or <10).',
        cost: 250,
        type: 'saturation-savant',
        timing: 'scoring'
      }
    ];

    const trait = {...traits[Math.floor(Math.random() * traits.length)]};
    // Add some price variance
    trait.cost = Math.floor(trait.cost * (0.8 + Math.random() * 0.4));
    return trait;
  }

  purchaseTrait(traitIndex) {
    const trait = this.currentOffering[traitIndex];
    const player = this.gameEngine.state.players[this.currentShopper];
    
    if (player.coins >= trait.cost) {
      player.coins -= trait.cost;
      player.traits.push({...trait});
      
      // Replace purchased trait
      this.currentOffering[traitIndex] = this.generateTrait();
      
      return true;
    }
    return false;
  }

  nextShopper() {
    if (this.currentShopper === 0) {
      this.currentShopper = 1;
      return true;
    }
    return false;
  }

  finishShopping() {
    this.currentOffering = [];
    this.currentShopper = null;
    return this.gameEngine.startNewPhase();
  }
}