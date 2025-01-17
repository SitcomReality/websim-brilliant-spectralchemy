export class IngredientManager {
  constructor() {
    this.essenceGen = new EssenceGenerator();
    this.artifactGen = new ArtifactGenerator();
    this.infusionGen = new SpectralInfusionGenerator();
  }

  generateOffering() {
    return [
      ...Array(3).fill(null).map(() => this.essenceGen.generate()),
      ...Array(2).fill(null).map(() => this.artifactGen.generate()),
      this.infusionGen.generate()
    ];
  }

  replaceIngredient(index, offering) {
    if (index < 3) {
      offering[index] = this.essenceGen.generate();
    } else if (index < 5) {
      offering[index] = this.artifactGen.generate();
    } else {
      offering[index] = this.infusionGen.generate();
    }
    return offering;
  }
}

class EssenceGenerator {
  generate() {
    return {
      type: 'essence',
      volume: 2 + Math.floor(Math.random() * 6),
      hsl: {
        h: Math.random() * 360,
        s: 20 + Math.random() * 80,
        l: 20 + Math.random() * 60
      }
    };
  }
}

class ArtifactGenerator {
  generate() {
    const artifacts = [
      {
        name: 'Chameleon',
        effect: 'invert-hue',
        duration: 'instant'
      },
      {
        name: 'Amplifier',
        effect: 'double-next',
        duration: 'nextTurn'
      },
      {
        name: 'Time Warp',
        effect: 'undo-last',
        duration: 'instant'
      },
      {
        name: 'Echo',
        effect: 'duplicate-last',
        duration: 'instant'
      },
      {
        name: 'Saturation Stabilizer',
        effect: 'lock-saturation',
        duration: 'continuous'
      }
    ];
    
    return {
      type: 'artifact',
      volume: 5,
      ...artifacts[Math.floor(Math.random() * artifacts.length)]
    };
  }
}

class SpectralInfusionGenerator {
  generate() {
    const effects = ['multiply', 'set'];
    const components = ['h', 's', 'l'];
    
    // Randomly affect 1-3 components
    const numEffects = 1 + Math.floor(Math.random() * 3);
    const selectedComponents = this.shuffle(components).slice(0, numEffects);
    
    const modifiers = {};
    selectedComponents.forEach(component => {
      const effect = effects[Math.floor(Math.random() * effects.length)];
      modifiers[component] = {
        effect,
        value: effect === 'multiply' ? 
          0.5 + Math.random() * 1.5 : // multiply by 0.5-2
          Math.random() * 100 // set to 0-100
      };
    });

    return {
      type: 'spectral',
      volume: 10,
      modifiers
    };
  }

  shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }
}