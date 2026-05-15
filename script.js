var ww = window.innerWidth,
    wh = window.innerHeight;
var c = document.createElement("canvas");
c.id = "fire_effect";
c.width=ww;
c.height=wh;
document.body.appendChild(c);

  var ctx = c.getContext('2d');

  function between(min, max) {
    return Math.random() * (max - min) + min;
  }

  var particles = [];
  for (i = 0; i < 25; i++) {
    particles.push(new createP);
  }

  function createP() {
    this.x = between(ww * 0.1, ww * 0.9);
    this.y = between(wh * 0.9, wh * 1);

    this.size = Math.random() * 2.5;

    this.vx = Math.random() * 1 - 0.5;
    this.vy = between(-0.5, -0.75);

    this.g = -0.001 * Math.random() * 10;

    this.life = between(wh / 2, wh);

    var one = '#e74c3c';
    var two = '#c0392b';
    var three = '#e67e22';
    var array = [one, two, three];
    this.color = array[Math.floor(Math.random() * 3)];

    this.reset = function() {
      this.x = between(ww * 0.1, ww * 0.9);
      this.y = between(wh * 0.9, wh * 1);

      this.size = Math.random() * 2.5;

      this.vx = Math.random() * 1 - 0.5;
      this.vy = between(-0.5, -0.75);

      this.g = -0.001 * Math.random() * 10;

      this.life = between(wh / 2, wh);

      var one = '#e74c3c';
      var two = '#c0392b';
      var three = '#e67e22';
      var array = [one, two, three];
      this.color = array[Math.floor(Math.random() * 3)];
    }
  }

  var draw = function() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, ww, wh);

    for (t = 0; t < particles.length; t++) {
      var p = particles[t];

      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.arc(p.x, p.y, p.size, p.size, Math.PI * 10, false);
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy += p.g;

      p.life--;

      if (p.life < 25) {
        p.color = '#191919';
      }
      if (p.life < 1) {
        p.reset();
      }
    }
  }

  setInterval(draw);