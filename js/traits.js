export class TraitManager {
  constructor(gameEngine) {
    this.gameEngine = gameEngine;
  }

  applyTraits(player, timing, context = {}) {
    return player.traits
      .filter(trait => trait.timing === timing)
      .reduce((result, trait) => {
        return this.applyTrait(result, trait, context);
      }, context);
  }

  applyTrait(result, trait, context) {
    switch(trait.type) {
      case 'kickstart':
        if (!context.processedKickstart) {
          const artifact = this.gameEngine.ingredientManager.artifactGen.generate();
          this.gameEngine.addIngredientToFlask(
            this.gameEngine.state.players[context.playerIndex], 
            artifact
          );
          context.processedKickstart = true;
        }
        break;

      case 'essence-hoarder':
        if (!context.processedHoarder) {
          const essence = this.gameEngine.ingredientManager.essenceGen.generate();
          this.gameEngine.addIngredientToFlask(
            this.gameEngine.state.players[context.playerIndex], 
            essence
          );
          context.processedHoarder = true;
        }
        break;

      case 'luminance-lover':
        if (context.scoring && context.flask.currentHSL.l >= 70) {
          result.score *= 1.1;
        }
        break;

      case 'saturation-seeker':
        if (context.scoring && context.flask.currentHSL.s >= 70) {
          result.score *= 1.1;
        }
        break;

      case 'saturation-savant':
        if (context.scoring && 
            (context.flask.currentHSL.s >= 90 || 
             context.flask.currentHSL.s <= 10)) {
          result.score *= 1.15;
        }
        break;
    }
    return result;
  }

  getTraitTooltip(trait) {
    let tooltip = `<div class="trait-tooltip">
      <h4>${trait.name}</h4>
      <p>${trait.description}</p>
      <div class="trait-stats">
        <span>Cost: ${trait.cost} coins</span>
        <span>Timing: ${trait.timing}</span>
      </div>
    </div>`;
    return tooltip;
  }
}