export class TargetGenerator {
  constructor() {
    this.targetTemplates = [
      {
        name: 'Vibrant Elixir',
        h: 120,
        s: { min: 80, max: 100 },
        l: { min: 80, max: 100 },
        baseMultiplier: 2
      },
      {
        name: 'Mystic Shade',
        h: 240,
        s: { min: 70, max: 100 },
        l: { target: 50, tolerance: 5 },
        baseMultiplier: 1.5
      },
      {
        name: 'Dusky Potion',
        h: 0,
        s: { max: 30 },
        l: { max: 40 },
        baseMultiplier: 1.8
      }
      // More templates can be added here
    ];
  }

  generateTargets(phase, count = 3) {
    // Shuffle and select templates
    const selectedTemplates = this.shuffle([...this.targetTemplates])
      .slice(0, count);
    
    // Generate variations based on templates
    return selectedTemplates.map((template, index) => {
      const rank = count - index; // Higher index = lower rank
      return this.generateTarget(template, phase, rank);
    });
  }

  generateTarget(template, phase, rank) {
    const variance = 15; // Degrees of hue variance
    
    return {
      name: template.name,
      hsl: {
        h: this.varyValue(template.h, variance),
        s: this.resolveRange(template.s),
        l: this.resolveRange(template.l)
      },
      multiplier: template.baseMultiplier * (1 + (rank * 0.2)),
      tolerance: {
        h: template.hTolerance || 10,
        s: template.sTolerance || 5,
        l: template.lTolerance || 5
      }
    };
  }

  varyValue(base, variance) {
    return (base + (Math.random() * 2 - 1) * variance + 360) % 360;
  }

  resolveRange(range) {
    if (range.target !== undefined) {
      return {
        target: range.target,
        min: range.target - (range.tolerance || 0),
        max: range.target + (range.tolerance || 0)
      };
    }
    
    return {
      min: range.min || 0,
      max: range.max || 100,
      target: (range.min + range.max) / 2
    };
  }

  shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }
}