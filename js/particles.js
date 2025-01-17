export class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.lastUpdate = performance.now();
  }

  update() {
    const now = performance.now();
    const dt = (now - this.lastUpdate) / 1000;
    this.lastUpdate = now;

    // Remove dead particles
    this.particles = this.particles.filter(p => p.life > 0);

    // Update remaining particles
    this.particles.forEach(particle => {
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.radius += particle.growth * dt;
    });

    // Randomly add new bubbles
    if (Math.random() < 0.1) {
      this.addBubble();
    }
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach(particle => {
      this.ctx.globalAlpha = particle.life;
      this.ctx.fillStyle = particle.color;
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fill();
    });
  }

  addBubble() {
    this.particles.push({
      x: Math.random() * this.canvas.width,
      y: this.canvas.height,
      vx: (Math.random() - 0.5) * 10,
      vy: -20 - Math.random() * 20,
      radius: 1 + Math.random() * 2,
      growth: 0.5,
      life: 1,
      color: 'rgba(255, 255, 255, 0.5)'
    });
  }

  addSplash(x, y, color) {
    for (let i = 0; i < 20; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const speed = 50 + Math.random() * 100;
      
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 2 + Math.random() * 3,
        life: 1,
        color,
        growth: -1
      });
    }
  }
}