export class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.lastTime = performance.now();
  }

  addBubble(x, y) {
    this.particles.push({
      type: 'bubble',
      x,
      y,
      size: 2 + Math.random() * 4,
      speedY: -0.5 - Math.random(),
      wobbleSpeed: 0.02 + Math.random() * 0.03,
      wobblePos: Math.random() * Math.PI * 2,
      opacity: 0.6 + Math.random() * 0.4,
      life: 1
    });
  }

  addSparkle(x, y, color) {
    this.particles.push({
      type: 'sparkle',
      x,
      y,
      size: 1 + Math.random() * 2,
      color,
      opacity: 1,
      life: 1
    });
  }

  update() {
    const currentTime = performance.now();
    const deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;

    this.particles = this.particles.filter(particle => {
      particle.life -= deltaTime;
      
      if (particle.type === 'bubble') {
        particle.y += particle.speedY;
        particle.wobblePos += particle.wobbleSpeed;
        particle.x += Math.sin(particle.wobblePos) * 0.5;
      }
      
      return particle.life > 0;
    });
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach(particle => {
      this.ctx.globalAlpha = particle.opacity * particle.life;
      
      if (particle.type === 'bubble') {
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.fill();
      } else if (particle.type === 'sparkle') {
        this.ctx.fillStyle = particle.color;
        this.ctx.fillRect(
          particle.x - particle.size/2, 
          particle.y - particle.size/2,
          particle.size,
          particle.size
        );
      }
    });
    
    this.ctx.globalAlpha = 1;
  }
}