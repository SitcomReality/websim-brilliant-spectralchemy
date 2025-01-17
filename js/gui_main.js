export class GUI {
  constructor(gameEngine) {
    this.engine = gameEngine;
    this.playerAreas = [
      new PlayerAreaGUI(document.getElementById('player1-area'), 0, gameEngine),
      new PlayerAreaGUI(document.getElementById('player2-area'), 1, gameEngine)
    ];
    this.ingredientOffering = new IngredientOfferingGUI(
      document.getElementById('ingredients-offering'),
      gameEngine
    );
  }

  refreshDisplay() {
    // Update player areas
    this.playerAreas.forEach(area => area.update());
    
    // Update ingredient offering
    this.ingredientOffering.update();
    
    // Update targets display
    this.refreshTargets();
  }

  refreshTargets() {
    const targetsDisplay = document.getElementById('targets-display');
    targetsDisplay.innerHTML = this.engine.state.targets.map(target => `
      <div class="target-container">
        <div class="target-color" 
             style="background-color: hsl(${target.hsl.h}, ${target.hsl.s}%, ${target.hsl.l}%)">
        </div>
        <div class="target-info">
          <div class="target-name">${target.name}</div>
          <div class="target-hsl">
            H: ${Math.round(target.hsl.h)}° 
            S: ${Math.round(target.hsl.s)}% 
            L: ${Math.round(target.hsl.l)}%
          </div>
          <div class="target-multiplier">×${target.multiplier}</div>
        </div>
      </div>
    `).join('');
  }
}