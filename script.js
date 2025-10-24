// 🎵 Música
const musica = document.getElementById("musica");
musica.volume = 0.7;
window.addEventListener("load", () => {
  const intento = setInterval(() => {
    musica.play().then(() => clearInterval(intento)).catch(() => {});
  }, 500);
});

const velas = document.querySelectorAll('.vela');

function lanzarConfetiArcoiris(x, y) {
  const cantidad = 20; // más confeti por vela
  for (let i = 0; i < cantidad; i++) {
    const c = document.createElement('div');
    c.classList.add('confeti-arcoiris');

    // tamaño aleatorio
    const size = 4 + Math.random() * 6;
    c.style.width = size + "px";
    c.style.height = size + "px";

    // posición inicial en la vela
    c.style.left = x + Math.random()*20 - 10 + "px"; 
    c.style.top = y + Math.random()*10 - 5 + "px";

    // color arcoíris
    const colores = ['#ff0000','#ff9900','#ffff00','#33cc33','#3399ff','#9933ff','#ff33cc'];
    c.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];

    // dirección aleatoria
    c.style.setProperty('--dirX', (Math.random()*2-1).toFixed(2));
    c.style.setProperty('--dirY', (-Math.random()).toFixed(2));

    document.body.appendChild(c);

    // desaparecer después de la animación
    setTimeout(() => c.remove(), 2500 + Math.random()*500);
  }
}

velas.forEach(vela => {
  const fuego = vela.querySelector('.fuego');
  vela.addEventListener('click', () => {
    fuego.style.display = fuego.style.display === 'none' ? 'block' : 'none';
    if(fuego.style.display === 'none'){
      // lanzar confeti arcoíris al apagar la vela
      lanzarConfetiArcoiris(vela.offsetLeft + 10, vela.offsetTop);
    }
  });
});
// 💬 Frases automáticas
const mensaje = document.getElementById('mensaje');
const frases = [
  "🎈 ¡HOY TODO BRILLA POR TI, ANGELLO!💖🌸",
  "🎂 QUE NUNCA TE FALTE UNA SONRISA 💖🌸",
  "🌟 HOY CELEBRAMOS TU HISTORIA Y TUS SUEÑOS 🌸✨",
  "🎁 ESPERO QUE LA PASES BIEN CON TU FAMILIA EN ESTE DIA IMPORTANTE🌸💫",
  "💐 QUE ESTE DIA ESTE LLENO DE MAGIA PARA TI Y TU FAMILIA💖🎉"
];
let indice = 0;

// ✅ Mostrar la primera frase desde el inicio
mensaje.textContent = frases[indice];
mensaje.style.opacity = 1;

setInterval(() => {
  indice = (indice + 1) % frases.length;
  mensaje.textContent = frases[indice];
  mensaje.style.opacity = 1;
  setTimeout(() => mensaje.style.opacity = 0, 4000);
}, 5000);

// 🎈 Globos infinitos y uniformes
const contenedor = document.querySelector('.globos');

function randomColor() {
  const colores = ['#ff007f', '#00ffff', '#ffff00', '#ff6600', '#66ff66', '#ff00ff', '#ff1493', '#00ff99'];
  return colores[Math.floor(Math.random() * colores.length)];
}

function crearGlobo(x, y) {
  const globo = document.createElement('div');
  globo.classList.add('globo');
  globo.style.left = x + 'px';
  globo.style.top = y + 'px';
  globo.style.background = randomColor();

  // ⚡ Tamaño uniforme y más grande
  const ancho = 70; // ancho fijo
  const alto = 90;  // alto fijo
  globo.style.width = ancho + "px";
  globo.style.height = alto + "px";

  contenedor.appendChild(globo);

  // Explota con pop visual después de 3s
  setTimeout(() => {
    crearPop(x + ancho/2, y + alto/2); 
    globo.remove();
  }, 3000);
}

// Genera globos más seguido y por todos lados
setInterval(() => {
  const cantidad = 12; // cantidad de globos
  for (let i = 0; i < cantidad; i++) {
    setTimeout(() => {
      const x = Math.random() * (window.innerWidth - 70); // ancho del globo
      const y = window.innerHeight - 50;
      crearGlobo(x, y);
    }, i * 200);
  }
}, 2000);

// 🖼️ Imágenes flotantes
const imagenes = [
  "WhatsApp Image 2025-10-22 at 1.28.32 PM.jpeg",
  "WhatsApp Image 2025-10-21 at 1.28.32 PM.jpeg"
];

function crearImagenTemporal() {
  const img = document.createElement("img");
  img.src = imagenes[Math.floor(Math.random() * imagenes.length)];
  img.classList.add("img-generada");

  img.style.left = Math.random() * (window.innerWidth - 400) + "px";
  img.style.top = Math.random() * (window.innerHeight - 350) + "px";

  let dx = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 3);
  let dy = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 3);

  document.body.appendChild(img);

  const animar = () => {
    let x = parseFloat(img.style.left);
    let y = parseFloat(img.style.top);
    x += dx;
    y += dy;
    if (x < 0 || x > window.innerWidth - img.width) dx *= -1;
    if (y < 0 || y > window.innerHeight - img.height) dy *= -1;
    img.style.left = x + "px";
    img.style.top = y + "px";
    if (document.body.contains(img)) requestAnimationFrame(animar);
  };
  animar();

  setTimeout(() => {
    img.style.transition = "opacity 1s";
    img.style.opacity = 0;
    setTimeout(() => img.remove(), 1000);
  }, 4000);
}

setInterval(crearImagenTemporal, 2000);

// ✨ Estrellas grandes
document.addEventListener("mousemove", (e) => {
  const estrella = document.createElement("div");
  estrella.classList.add("estrella");
  estrella.style.left = e.pageX + "px";
  estrella.style.top = e.pageY + "px";
  document.body.appendChild(estrella);
  setTimeout(() => estrella.remove(), 1000);
});

// 💥 Fuegos artificiales múltiples al mismo tiempo
function crearFuegosArtificialesSimultaneos(){
  const explosiones = 5; // cuántos fuegos se generan cada vez
  for(let e=0;e<explosiones;e++){
    const cantidad = 30 + Math.floor(Math.random()*20); // partículas por explosión
    const x = Math.random()*window.innerWidth;
    const y = Math.random()*window.innerHeight/2;
    for(let i=0;i<cantidad;i++){
      const p = document.createElement('div');
      p.classList.add('fuego-artificial');
      p.style.left = x + "px";
      p.style.top = y + "px";
      p.style.backgroundColor = ['#ff0','#f00','#0ff','#f0f','#ff6600','#ff1493','#00ff99'][Math.floor(Math.random()*7)];
      
      // tamaño y dirección aleatoria
      const size = 4 + Math.random()*6;
      p.style.width = size + "px";
      p.style.height = size + "px";

      const angulo = Math.random()*2*Math.PI;
      const distancia = 50 + Math.random()*120;
      p.animate([
        { transform: `translate(0px,0px) scale(1)` },
        { transform: `translate(${Math.cos(angulo)*distancia}px, ${Math.sin(angulo)*distancia}px) scale(0)` }
      ], { duration: 1200, easing: "ease-out" });

      document.body.appendChild(p);
      setTimeout(()=>p.remove(),1200);
    }
  }
}

// intervalos más frecuentes para verlos constantemente
setInterval(crearFuegosArtificialesSimultaneos, 1500);

// 🎊 Función para crear confeti dinámico
function crearConfetiGlobal() {
  const cantidad = 30; // cantidad de confeti por "explosión"
  for(let i=0;i<cantidad;i++){
    const c = document.createElement('div');
    c.classList.add('confeti');
    c.style.left = Math.random()*window.innerWidth + "px";
    c.style.top = (-10 - Math.random()*50) + "px"; // empieza por arriba
    c.style.width = 4 + Math.random()*6 + "px";
    c.style.height = 4 + Math.random()*6 + "px";
    c.style.backgroundColor = ['#ff0','#ff3f3f','#00ffcc','#ff66ff','#ffff00','#ff00ff','#00ff99'][Math.floor(Math.random()*7)];
    document.body.appendChild(c);
    setTimeout(()=>c.remove(), 3500); // eliminar al final de la animación
  }
}

// Crear confeti cada 0.8 segundos para lluvia continua
setInterval(crearConfetiGlobal, 800);

//function lanzarConfetiArcoiris(x, y) {
  const colores = ['#ff0','#ff3f3f','#00ffcc','#ff66ff','#ffff00','#ff1493','#00ff99'];
  
  for (let i = 0; i < 20; i++) {  // 20 confetis por vela
    const confeti = document.createElement('div');
    confeti.classList.add('confeti-arcoiris');
    
    // posición inicial
    confeti.style.left = x + 'px';
    confeti.style.top = y + 'px';
    
    // color aleatorio
    confeti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
    
    // variables para la animación (dirección aleatoria)
    const dirX = (Math.random() * 100 - 50) + 'px'; // -50 a +50 px
    const dirY = (Math.random() * -100 - 50) + 'px'; // -50 a -150 px (hacia arriba)
    confeti.style.setProperty('--x', dirX);
    confeti.style.setProperty('--y', dirY);
    
    document.body.appendChild(confeti);
    
    // eliminar después de animación
    setTimeout(() => confeti.remove(), 2000);
  }

velas.forEach(vela => {
  const fuego = vela.querySelector('.fuego');
  vela.addEventListener('click', () => {
    if (fuego.style.display !== 'none') {
      fuego.style.display = 'none';
      lanzarConfetiArcoiris(vela.offsetLeft + 10, vela.offsetTop);
    }
  });
});


