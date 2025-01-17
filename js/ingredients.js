export class IngredientManager {
  constructor() {
    this.essenceGen = {
      generate: () => ({
        type: 'essence',
        volume: Math.floor(2 + Math.random() * 6), 
        hsl: {
          h: Math.floor(Math.random() * 360),
          s: Math.floor(20 + Math.random() * 80), 
          l: Math.floor(20 + Math.random() * 60)  
        }
      })
    };

    this.artifactGen = {
      generate: () => ({
        type: 'artifact',
        name: 'Test Artifact',
        effect: 'none',
        duration: 'instant'
      })
    };

    this.infusionGen = {
      generate: () => ({
        type: 'spectral',
        modifiers: {
          h: { effect: 'multiply', value: 1 + Math.random() * 0.5 },
          s: { effect: 'multiply', value: 1 + Math.random() * 0.5 },
          l: { effect: 'multiply', value: 1 + Math.random() * 0.5 }
        }
      })
    };
  }

  generateOffering() {
    return [
      ...Array(3).fill(null).map(() => this.essenceGen.generate()),
      ...Array(2).fill(null).map(() => this.artifactGen.generate()),
      this.infusionGen.generate()
    ];
  }

  replaceIngredient(index, offering) {
    const newOffering = [...offering];
    if (index < 3) {
      newOffering[index] = this.essenceGen.generate();
    } else if (index < 5) {
      newOffering[index] = this.artifactGen.generate();
    } else {
      newOffering[index] = this.infusionGen.generate();
    }
    return newOffering;
  }
}