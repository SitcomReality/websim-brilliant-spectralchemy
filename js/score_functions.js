export class ScoreCalculator {
  constructor() {
    this.scalingFactor = 30; // Adjust for scoring curve steepness
  }

  calculateScore(flask, targets, traits = []) {
    let baseScore = this.calculateBaseScore(flask, targets);
    return this.applyTraitModifiers(baseScore, flask, traits);
  }

  calculateBaseScore(flask, targets) {
    return targets.reduce((total, target) => {
      const distance = this.calculateDistance(flask.currentHSL, target);
      const targetScore = this.calculateTargetScore(distance, target.multiplier);
      return total + targetScore;
    }, 0);
  }

  calculateDistance(hsl1, hsl2) {
    // Calculate weighted distance between two HSL colors
    const hueDiff = Math.min(
      Math.abs(hsl1.h - hsl2.h),
      360 - Math.abs(hsl1.h - hsl2.h)
    );
    
    const satDiff = Math.abs(hsl1.s - hsl2.s);
    const lumDiff = Math.abs(hsl1.l - hsl2.l);
    
    return {
      h: hueDiff,
      s: satDiff,
      l: lumDiff
    };
  }

  calculateTargetScore(distance, multiplier) {
    const hueScore = 1 / (1 + (distance.h / this.scalingFactor));
    const satScore = 1 / (1 + (distance.s / this.scalingFactor));
    const lumScore = 1 / (1 + (distance.l / this.scalingFactor));
    
    return multiplier * hueScore * satScore * lumScore * 1000;
  }

  applyTraitModifiers(score, flask, traits) {
    let modifiedScore = score;

    traits.forEach(trait => {
      switch (trait.type) {
        case 'luminance-lover':
          if (flask.currentHSL.l >= 70) {
            modifiedScore *= 1.1;
          }
          break;
        case 'saturation-seeker':
          if (flask.currentHSL.s >= 70) {
            modifiedScore *= 1.1;
          }
          break;
        case 'saturation-savant':
          if (flask.currentHSL.s >= 90 || flask.currentHSL.s <= 10) {
            modifiedScore *= 1.15;
          }
          break;
        // Add more trait modifiers here
      }
    });

    return Math.floor(modifiedScore);
  }
}