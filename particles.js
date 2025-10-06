const canvas = document.getElementById('weatherCanvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];
let weatherType = '';
let intensity = 1;
let windSpeed = 0;

// Resize canvas
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Particle class
class Particle {
  constructor(x, y, size, speedX, speedY, color) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.speedX = speedX;
    this.speedY = speedY;
    this.color = color;
  }

  update() {
    this.x += this.speedX + windSpeed * 0.5;
    this.y += this.speedY;

    if (this.y > canvas.height || this.x > canvas.width || this.x < 0) {
      this.x = Math.random() * canvas.width;
      this.y = weatherType === 'stars' ? Math.random() * canvas.height : -10;
      this.speedY = this.getSpeedY();
      this.speedX = this.getSpeedX();
    }
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    if(weatherType === 'rain') {
      ctx.rect(this.x, this.y, 2, this.size*5);
      ctx.fill();
    } else {
      ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
      ctx.fill();
    }
  }

  getSpeedY() {
    if (weatherType === 'snow') return Math.random() * 1 * intensity + 0.5;
    if (weatherType === 'rain') return Math.random() * 4 * intensity + 4;
    return 0;
  }

  getSpeedX() {
    if (weatherType === 'snow') return Math.random() * 0.5 - 0.25;
    return 0;
  }
}

// Initialize particles
function initParticles(type, level = 1, wind = 0) {
  weatherType = type;
  intensity = level;
  windSpeed = wind;
  particlesArray = [];
  let count = type === 'rain' ? 200*level : type === 'snow' ? 100*level : 100;

  for(let i=0;i<count;i++){
    let x = Math.random()*canvas.width;
    let y = Math.random()*canvas.height;
    let size = type === 'rain' ? 2 : type === 'snow' ? Math.random()*3+1 : Math.random()*2+1;
    let speedY = type==='rain'?Math.random()*4*level+4:Math.random()*1*level+0.5;
    let speedX = type==='snow'?Math.random()*0.5-0.25:0;
    let color = type==='rain'?'rgba(174,194,224,0.5)':type==='snow'?'white':'white';
    particlesArray.push(new Particle(x,y,size,speedX,speedY,color));
  }
}

// Animate
function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p=>{p.update(); p.draw();});
  requestAnimationFrame(animate);
}
animate();

// Set weather particles
function setWeatherParticles(condition, intensityLevel=1, wind=0){
  condition = condition.toLowerCase();
  if(condition.includes('rain')||condition.includes('drizzle')) initParticles('rain',intensityLevel, wind);
  else if(condition.includes('snow')) initParticles('snow',intensityLevel, wind);
  else initParticles('stars');
}

window.setWeatherParticles = setWeatherParticles;
