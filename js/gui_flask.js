import { ParticleSystem } from './particles.js';

export class FlaskRenderer {
  constructor(container, dimensions = {width: 150, height: 200}) {
    this.container = container;
    this.dimensions = dimensions;
    this.setup();
  }

  setup() {
    // Create main flask SVG
    this.flaskSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.flaskSvg.setAttribute("width", this.dimensions.width);
    this.flaskSvg.setAttribute("height", this.dimensions.height);
    
    // Create liquid canvas
    this.liquidCanvas = document.createElement("canvas");
    this.liquidCanvas.width = this.dimensions.width;
    this.liquidCanvas.height = this.dimensions.height;
    
    // Create particle canvas
    this.particleCanvas = document.createElement("canvas");
    this.particleCanvas.width = this.dimensions.width;
    this.particleCanvas.height = this.dimensions.height;
    
    // Set up flask mask
    this.setupFlaskMask();
    
    // Add all elements to container
    this.container.appendChild(this.flaskSvg);
    this.container.appendChild(this.liquidCanvas);
    this.container.appendChild(this.particleCanvas);
    
    // Initialize particle system
    this.particles = new ParticleSystem(this.particleCanvas);
    
    // Start animation loop
    this.animate();
  }

  setupFlaskMask() {
    const mask = document.createElementNS("http://www.w3.org/2000/svg", "mask");
    mask.id = `flask-mask-${Math.random().toString(36).substr(2, 9)}`;
    
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", this.generateFlaskPath());
    path.setAttribute("fill", "white");
    
    mask.appendChild(path);
    this.flaskSvg.appendChild(mask);
    
    this.liquidCanvas.style.mask = `url(#${mask.id})`;
    this.particleCanvas.style.mask = `url(#${mask.id})`;
  }

  generateFlaskPath() {
    const w = this.dimensions.width;
    const h = this.dimensions.height;
    return `M${w*0.2},0 L${w*0.8},0 L${w*0.8},${h*0.6} 
            Q${w*0.8},${h} ${w*0.5},${h} 
            Q${w*0.2},${h} ${w*0.2},${h*0.6} Z`;
  }

  updateContents(hsl, volume, artifacts = []) {
    this.drawLiquid(hsl, volume);
    this.drawArtifacts(artifacts);
  }

  drawLiquid(hsl, volume) {
    const ctx = this.liquidCanvas.getContext('2d');
    const height = (volume / 100) * this.dimensions.height;
    
    ctx.clearRect(0, 0, this.dimensions.width, this.dimensions.height);
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 
      this.dimensions.height - height, 
      0, 
      this.dimensions.height);
    
    gradient.addColorStop(0, `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`);
    gradient.addColorStop(1, `hsl(${hsl.h}, ${hsl.s}%, ${Math.max(hsl.l - 10, 0)}%)`);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, this.dimensions.height - height, 
                 this.dimensions.width, height);
  }

  drawArtifacts(artifacts) {
    // Implementation for drawing floating artifacts
    artifacts.forEach(artifact => {
      // Simple placeholder visualization
      const ctx = this.liquidCanvas.getContext('2d');
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath();
      ctx.arc(
        this.dimensions.width/2, 
        this.dimensions.height/2, 
        10, 
        0, 
        Math.PI * 2
      );
      ctx.fill();
    });
  }

  addIngredient(ingredient) {
    // Create splash effect
    const centerX = this.dimensions.width / 2;
    const centerY = this.dimensions.height / 2;
    
    // Add particles
    if (ingredient.type === 'essence') {
      this.particles.addSplash(
        centerX,
        centerY,
        `hsl(${ingredient.hsl.h}, ${ingredient.hsl.s}%, ${ingredient.hsl.l}%)`
      );
    }
    
    // Add visual splash effect
    const splash = document.createElement('div');
    splash.className = 'flask-splash';
    splash.style.left = `${centerX}px`;
    splash.style.top = `${centerY}px`;
    this.container.appendChild(splash);
    
    // Remove splash element after animation
    setTimeout(() => splash.remove(), 500);
  }

  animate() {
    this.particles.update();
    this.particles.render();
    requestAnimationFrame(() => this.animate());
  }
}