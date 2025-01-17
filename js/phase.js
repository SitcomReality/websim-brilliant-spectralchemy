import { TargetGenerator } from './targets.js';

export class PhaseManager {
  constructor(gameEngine) {
    this.gameEngine = gameEngine;
    this.targetGenerator = new TargetGenerator();
    this.currentPhase = 0;
  }

  startNewPhase() {
    this.currentPhase++;
    
    // Generate new targets
    const targets = this.targetGenerator.generateTargets(this.currentPhase);
    
    // Reset player phase states
    this.gameEngine.state.players.forEach(player => {
      player.phaseScore = 0;
      player.flask.contents = [];
      player.flask.currentHSL = { h: 0, s: 0, l: 0 };
      player.flask.volume = 0;
    });

    // Apply start-of-phase traits
    this.applyPhaseStartTraits();

    // Update game state
    this.gameEngine.state.targets = targets;
    this.gameEngine.state.currentPlayer = this.determineFirstPlayer();
    
    return {
      targets,
      currentPlayer: this.gameEngine.state.currentPlayer
    };
  }

  applyPhaseStartTraits() {
    this.gameEngine.state.players.forEach(player => {
      player.traits.forEach(trait => {
        if (trait.timing === 'phaseStart') {
          this.applyTrait(player, trait);
        }
      });
    });
  }

  applyTrait(player, trait) {
    switch (trait.type) {
      case 'kickstart':
        const artifact = this.gameEngine.ingredientManager.artifactGen.generate();
        this.gameEngine.addIngredientToFlask(player, artifact);
        break;
      // Add more trait applications as needed
    }
  }

  determineFirstPlayer() {
    if (this.currentPhase === 1) {
      return Math.floor(Math.random() * 2); // Random first player in first phase
    }
    
    // Find the player with lower score from last phase
    const [p1Score, p2Score] = this.gameEngine.state.players.map(p => p.phaseScore);
    if (p1Score === p2Score) {
      return Math.floor(Math.random() * 2); // Random on tie
    }
    return p1Score < p2Score ? 0 : 1;
  }

  checkPhaseEnd() {
    const currentPlayer = this.gameEngine.state.players[
      this.gameEngine.state.currentPlayer
    ];
    
    if (currentPlayer.flask.volume >= this.gameEngine.state.flaskCapacity) {
      this.endPhase();
      return true;
    }
    return false;
  }

  endPhase() {
    // Convert phase scores to coins
    this.gameEngine.state.players.forEach(player => {
      const coins = Math.floor(player.phaseScore / 100);
      player.coins += coins;
      player.totalScore += player.phaseScore;
    });

    // Check if game should end
    if (this.gameEngine.state.players.some(
      player => player.totalScore >= this.gameEngine.state.maxScore
    )) {
      this.gameEngine.endGame();
    } else {
      this.gameEngine.startShoppingPhase();
    }
  }
}