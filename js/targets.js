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
    const target = {
      name: template.name,
      h: Math.round(this.varyValue(template.h, variance)),
      s: this.resolveRange(template.s),
      l: this.resolveRange(template.l),
      multiplier: template.baseMultiplier * (1 + (rank * 0.2))
    };

    // Ensure s and l are within valid ranges
    target.s = Math.max(0, Math.min(100, target.s));
    target.l = Math.max(0, Math.min(100, target.l));

    return target;
  }

  varyValue(base, variance) {
    return (base + (Math.random() * 2 - 1) * variance + 360) % 360;
  }

  resolveRange(range) {
    if (range.target !== undefined) {
      const value = range.target;
      return Math.max(0, Math.min(100, Math.round(value)));
    }
    
    const min = range.min || 0;
    const max = range.max || 100;
    return Math.max(0, Math.min(100, Math.round(min + Math.random() * (max - min))));
  }

  shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }
}