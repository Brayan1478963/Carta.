document.addEventListener('DOMContentLoaded', () => {

  const pantallas = {
    pregunta: document.getElementById('pantalla-pregunta'),
    celebracion: document.getElementById('pantalla-celebracion'),
    cartas: document.getElementById('pantalla-cartas'),
    cartaFinal: document.getElementById('pantalla-carta-final'),
    final: document.getElementById('pantalla-final')
  };

  const btnSi = document.getElementById('btn-si');
  const btnNo = document.getElementById('btn-no');
  const mensajeCorazon = document.getElementById('mensaje-corazon');
  const btnContinuar = document.getElementById('btn-continuar');
  const progresoTexto = document.getElementById('progreso-texto');
  const barraLlena = document.getElementById('barra-llena');
  const cartaFinalTexto = document.getElementById('carta-final-texto');
  const btnCerrarCarta = document.getElementById('btn-cerrar-carta');
  const carrusel = document.getElementById('carrusel');
  const carruselIndice = document.getElementById('carrusel-indice');
  const carruselPrev = document.getElementById('carrusel-prev');
  const carruselNext = document.getElementById('carrusel-next');
  const barraCierre = document.getElementById('barraCierre');
  const mensajeCierre = document.getElementById('mensajeCierre');
  const btnReiniciarAhora = document.getElementById('btn-reiniciar-ahora');

  // Textos sentimentales para las cartas
  const textosCartas = [
    "Todo comenzó con un problema de física. Nunca imaginé que la ecuación más difícil de resolver terminaría siendo cuánto podía llegar a amarte.",
    
    "Aún recuerdo el día en que me preguntaste cómo había resuelto aquel ejercicio; sin saberlo, ese fue el instante en que comenzó a cambiar mi vida.",
    
    "El 31 de octubre de 2022 no solo me aceptaste como tu enamorado; me regalaste uno de los recuerdos más felices que guardaré para siempre.",
    
    "Me enamoré de tus ojos, de tus labios y de esa forma tan única que tienes de hacer sentir especial a quien amas.",
    
    "Mi mayor error no fue dejar de amarte, porque jamás pasó; fue no saber controlar mis emociones cuando sentí que todo se derrumbaba.",
    
    "Siempre soñé con sorprenderte con rosas y esos ositos que dicen 'Patrona'; me duele saber que el tiempo nunca me permitió hacerlo.",
    
    "Creo que el momento en que más se rompió mi corazón fue cuando comenzaste a decirme que me odiabas.",
    
    "Aun así, nunca olvidaré aquella noche en la que aceptaste salir conmigo otra vez y pude conocer a tu hermana; fue como volver a respirar.",
    
    "Si pudiera regresar al pasado, volvería al instante en que te perdí por culpa de mis errores, solo para elegir amarte mejor.",
    
    "Te amo con una intensidad que quizás nunca supe demostrar correctamente, y aunque el tiempo pase, sigo deseando no perderte."
  ];

  // Texto completo para la carta final
  const textoCartaFinal = `Si llegaste hasta esta parte, es porque decidiste escuchar una vez más a este chico que nunca ha dejado de amarte.

La verdad es que nunca he sabido explicar con exactitud cuánto te amo. He intentado hacerlo con palabras, con tiempo, con paciencia y con todo lo que he podido dar y que estuvo a mi alcance, pero siento que el amor que siento por ti siempre ha sido más grande que cualquier forma de expresarlo.

Te amo porque eres tú. No porque seas perfecta, ni porque nuestra historia haya sido fácil. Te amo por la persona que eres, por tu forma de sentir, por tu manera de preocuparte por los demás, por tu sensibilidad, por tu sonrisa, por tus ojos, por tu voz y hasta por esas partes de ti que tú misma a veces no logras querer.

Desde que llegaste a mi vida, nunca he podido verte como una persona más. Siempre fuiste mi persona favorita. La persona con la que quería compartir mis alegrías, mis miedos, mis sueños y hasta mis peores momentos. Porque para mí, amar nunca fue estar solo cuando todo está bien, sino querer quedarse incluso cuando todo se vuelve difícil.

Nunca te vi como una carga. Nunca pensé que tus problemas fueran demasiado para mí. Al contrario, lo único que quería era poder estar a tu lado, abrazarte y decirte que no tenías que cargar con todo sola. Si llorabas, quería acompañarte. Si tenías miedo, quería darte seguridad. Si te caías, quería ayudarte a levantarte.

Tal vez muchas veces pensaste que lo mío eran solo palabras. Pero quiero que sepas que nunca fue así. Cada mensaje, cada desvelo, cada preocupación y cada vez que decidí quedarme, fueron reales. Mi manera de amar nace de todo aquello que me hizo falta en mi propia vida. Por eso, cuando amo a alguien, intento darle todo lo que a mí me hubiera gustado recibir: comprensión, paciencia, lealtad, cariño y la tranquilidad de saber que no está solo.

Nunca quise otra persona. Nunca busqué a alguien. Porque desde hace mucho tiempo, te elegí a ti. Y aunque la vida pueda cambiar muchas cosas, hay algo que nunca podrá cambiar: el hecho de que te he amado con la parte más sincera de mi corazón.

No sé qué decidirás después de leer esto. No sé qué pasará con nosotros. Pero sí quiero que recuerdes algo, aunque sea una sola vez en tu vida: hubo un hombre que te amó de verdad. Un hombre que te eligió incluso cuando era difícil. Un hombre que veía un futuro contigo y que, a pesar de todo, jamás se arrepentirá de haberte amado.

Porque si volviera a empezar mi vida y tuviera que elegir nuevamente a quién entregar mi corazón, volvería a elegirte a ti.`;

  let cartasVolteadas = 0;
  let cartaActual = 0;
  let indiceCarrusel = 0;
  const CARTAS_TOTALES = textosCartas.length;
  let cartasCarrusel = [];
  let temporizadorReinicio = null;

  // ========== 1. CORAZONES FLOTANDO EN PORTADA ==========
  function crearCorazonesFondo() {
    const contenedor = document.getElementById('fondoCorazones');
    const emojis = ['❤️', '💜', '💗', '🩷', '💕', '💖', '🌸', '✨'];
    for (let i = 0; i < 30; i++) {
      const el = document.createElement('span');
      el.className = 'corazon-fondo';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.top = Math.random() * 100 + '%';
      el.style.fontSize = (2 + Math.random() * 4) + 'rem';
      el.style.animationDuration = (6 + Math.random() * 10) + 's';
      el.style.animationDelay = (Math.random() * 8) + 's';
      contenedor.appendChild(el);
    }
  }
  crearCorazonesFondo();

  // ========== 2. PARTÍCULAS LILA ==========
  function crearParticulasLila() {
    const contenedor = document.getElementById('particulasPregunta');
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      p.className = 'particula-lila';
      const size = 10 + Math.random() * 40;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animationDuration = (12 + Math.random() * 20) + 's';
      p.style.animationDelay = (Math.random() * 15) + 's';
      contenedor.appendChild(p);
    }
  }
  crearParticulasLila();

  // ========== 3. PARTÍCULAS DORADAS ==========
  function crearParticulasDoradas() {
    const contenedor = document.getElementById('particulas-doradas');
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particula-dorada';
      const size = 8 + Math.random() * 30;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animationDuration = (10 + Math.random() * 18) + 's';
      p.style.animationDelay = (Math.random() * 12) + 's';
      contenedor.appendChild(p);
    }
  }
  crearParticulasDoradas();

  // ========== 4. BOTÓN "NO" ESCAPA ==========
  function moverBotonNo() {
    const pantalla = document.getElementById('pantalla-pregunta');
    const pantallaRect = pantalla.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    
    const margin = 20;
    const maxX = pantallaRect.width - btnRect.width - margin;
    const maxY = pantallaRect.height - btnRect.height - margin;
    
    if (maxX <= 0 || maxY <= 0) return;
    
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    
    btnNo.style.position = 'fixed';
    btnNo.style.left = (pantallaRect.left + x) + 'px';
    btnNo.style.top = (pantallaRect.top + y) + 'px';
    btnNo.style.zIndex = '1000';
  }

  function hacerSiMasGrande() {
    const actualSize = parseFloat(window.getComputedStyle(btnSi).fontSize);
    const maxSize = 3.5 * 16;
    if (actualSize < maxSize) {
      const newSize = Math.min(actualSize + 4, maxSize);
      btnSi.style.fontSize = newSize + 'px';
      btnSi.style.padding = `0.9rem ${3.5 + (newSize - 20) * 0.1}rem`;
    }
    
    const mensajes = [
      '💜 el corazón no se equivoca…',
      '💗 cada latido te espera…',
      '🩷 sabes que es verdad…',
      '💕 el amor siempre encuentra el camino…',
      '💖 tu respuesta está en tu corazón…',
      '✨ el destino nos quiere juntos…',
      '🌸 el amor florece cuando menos lo esperas…',
      '🌟 eres mi luz en la oscuridad…'
    ];
    mensajeCorazon.textContent = mensajes[Math.floor(Math.random() * mensajes.length)];
  }

  function activarEscapada() {
    btnNo.addEventListener('mouseenter', (e) => {
      if (!pantallas.pregunta.classList.contains('activa')) return;
      e.preventDefault();
      moverBotonNo();
      hacerSiMasGrande();
    });
    
    btnNo.addEventListener('touchstart', (e) => {
      if (!pantallas.pregunta.classList.contains('activa')) return;
      e.preventDefault();
      moverBotonNo();
      hacerSiMasGrande();
    });
    
    document.addEventListener('mousemove', (e) => {
      if (!pantallas.pregunta.classList.contains('activa')) return;
      const btnRect = btnNo.getBoundingClientRect();
      const centerX = btnRect.left + btnRect.width / 2;
      const centerY = btnRect.top + btnRect.height / 2;
      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + 
        Math.pow(e.clientY - centerY, 2)
      );
      if (distance < 150) {
        moverBotonNo();
        hacerSiMasGrande();
      }
    });
  }
  activarEscapada();

  // ========== 5. BOTÓN "SÍ" ==========
  btnSi.addEventListener('click', () => {
    if (!pantallas.pregunta.classList.contains('activa')) return;
    cambiarPantalla('celebracion');
    iniciarLluviaCorazones();
    actualizarURL('celebracion');
  });

  // ========== 6. CELEBRACIÓN ==========
  function iniciarLluviaCorazones() {
    const contenedor = document.getElementById('lluvia-corazones');
    contenedor.innerHTML = '';
    const emojis = ['❤️', '💜', '💗', '🩷', '💕', '💖', '✨', '🌟', '🌸'];
    for (let i = 0; i < 60; i++) {
      const el = document.createElement('span');
      el.className = 'corazon-flotante';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.fontSize = (1.5 + Math.random() * 3.5) + 'rem';
      el.style.animationDuration = (3.5 + Math.random() * 5) + 's';
      el.style.animationDelay = (Math.random() * 4) + 's';
      contenedor.appendChild(el);
    }
  }

  btnContinuar.addEventListener('click', () => {
    cambiarPantalla('cartas');
    inicializarCarrusel();
    actualizarURL('cartas');
  });

  // ========== 7. CARRUSEL DE CARTAS ==========
  function inicializarCarrusel() {
    carrusel.innerHTML = '';
    cartasCarrusel = [];
    indiceCarrusel = 0;
    cartasVolteadas = 0;
    cartaActual = 0;
    actualizarProgreso();

    for (let i = 0; i < CARTAS_TOTALES; i++) {
      const cartaDiv = document.createElement('div');
      cartaDiv.className = 'carta-carrusel bloqueada';
      cartaDiv.dataset.index = i;
      
      const interior = document.createElement('div');
      interior.className = 'carta-carrusel-interior';
      
      const numero = document.createElement('div');
      numero.className = 'numero-carta';
      numero.textContent = `CARTA ${i+1}`;
      
      const texto = document.createElement('div');
      texto.className = 'texto-carta';
      texto.textContent = textosCartas[i];
      
      const progreso = document.createElement('div');
      progreso.className = 'progreso-carta';
      progreso.textContent = `${i+1} / ${CARTAS_TOTALES}`;
      
      interior.appendChild(numero);
      interior.appendChild(texto);
      interior.appendChild(progreso);
      cartaDiv.appendChild(interior);
      carrusel.appendChild(cartaDiv);
      
      cartasCarrusel.push(cartaDiv);
      
      cartaDiv.addEventListener('click', () => {
        if (cartaDiv.classList.contains('bloqueada')) return;
        if (parseInt(cartaDiv.dataset.index) !== cartaActual) return;
        if (cartaDiv.classList.contains('leida')) return;
        
        cartaDiv.classList.add('leida');
        cartasVolteadas++;
        cartaActual++;
        actualizarProgreso();
        reproducirSonido();
        
        if (cartaActual < CARTAS_TOTALES) {
          const siguiente = cartasCarrusel[cartaActual];
          siguiente.classList.remove('bloqueada');
        }
        
        if (cartasVolteadas === CARTAS_TOTALES) {
          setTimeout(() => {
            mostrarCartaFinal();
          }, 900);
        }
        
        actualizarControles();
      });
    }
    
    cartasCarrusel[0].classList.remove('bloqueada');
    irACarta(0);
    actualizarControles();
  }

  function irACarta(index) {
    if (index < 0 || index >= cartasCarrusel.length) return;
    
    indiceCarrusel = index;
    cartasCarrusel.forEach((carta, i) => {
      carta.classList.remove('activa', 'izquierda', 'derecha');
      if (i === index) {
        carta.classList.add('activa');
      } else if (i < index) {
        carta.classList.add('izquierda');
      } else {
        carta.classList.add('derecha');
      }
    });
    
    carruselIndice.textContent = `${index + 1} / ${CARTAS_TOTALES}`;
    actualizarControles();
  }

  function actualizarControles() {
    carruselPrev.disabled = indiceCarrusel === 0;
    
    const cartaActualElement = cartasCarrusel[indiceCarrusel];
    const estaLeida = cartaActualElement && cartaActualElement.classList.contains('leida');
    const haySiguiente = indiceCarrusel < CARTAS_TOTALES - 1;
    
    carruselNext.disabled = !(estaLeida && haySiguiente);
  }

  carruselPrev.addEventListener('click', () => {
    if (indiceCarrusel > 0) {
      irACarta(indiceCarrusel - 1);
    }
  });

  carruselNext.addEventListener('click', () => {
    if (indiceCarrusel < CARTAS_TOTALES - 1) {
      const cartaActualElement = cartasCarrusel[indiceCarrusel];
      if (cartaActualElement && cartaActualElement.classList.contains('leida')) {
        irACarta(indiceCarrusel + 1);
      }
    }
  });

  function actualizarProgreso() {
    progresoTexto.textContent = `${cartasVolteadas} / ${CARTAS_TOTALES}`;
    const porcentaje = (cartasVolteadas / CARTAS_TOTALES) * 100;
    barraLlena.style.width = porcentaje + '%';
  }

  // ========== 8. SONIDO ==========
  function reproducirSonido() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600 + Math.random() * 400, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } catch (e) {}
  }

  // ========== 9. CARTA FINAL ==========
  function mostrarCartaFinal() {
    cartaFinalTexto.textContent = textoCartaFinal;
    cambiarPantalla('cartaFinal');
    actualizarURL('cartaFinal');
  }

  btnCerrarCarta.addEventListener('click', () => {
    cambiarPantalla('final');
    actualizarURL('final');
    iniciarReinicioAutomatico();
  });

  // ========== 10. REINICIO AUTOMÁTICO ==========
  function reiniciarPagina() {
    // Limpiar el parámetro de la URL para que vuelva al inicio
    const url = new URL(window.location);
    url.searchParams.delete('pantalla');
    window.location.href = url.toString();
  }

  function iniciarReinicioAutomatico() {
    // Limpiar temporizador anterior si existe
    if (temporizadorReinicio) {
      clearInterval(temporizadorReinicio);
      temporizadorReinicio = null;
    }
    
    let tiempoRestante = 5; // 5 segundos
    barraCierre.style.width = '0%';
    mensajeCierre.textContent = '💜 Reiniciando en 5 segundos... 💜';
    
    temporizadorReinicio = setInterval(() => {
      tiempoRestante -= 0.1;
      const porcentaje = ((5 - tiempoRestante) / 5) * 100;
      barraCierre.style.width = Math.min(porcentaje, 100) + '%';
      
      if (tiempoRestante <= 0) {
        clearInterval(temporizadorReinicio);
        temporizadorReinicio = null;
        reiniciarPagina();
      }
    }, 100);
  }

  // Botón para reiniciar inmediatamente
  btnReiniciarAhora.addEventListener('click', () => {
    if (temporizadorReinicio) {
      clearInterval(temporizadorReinicio);
      temporizadorReinicio = null;
    }
    reiniciarPagina();
  });

  // ========== 11. NAVEGACIÓN POR URL ==========
  function actualizarURL(pantalla) {
    if (window.history && window.history.pushState) {
      const url = new URL(window.location);
      url.searchParams.set('pantalla', pantalla);
      window.history.pushState({ pantalla: pantalla }, '', url);
    }
  }

  function manejarNavegacion() {
    const params = new URLSearchParams(window.location.search);
    const pantalla = params.get('pantalla');
    
    if (pantalla && pantallas[pantalla]) {
      const pantallaActual = document.querySelector('.pantalla.activa');
      if (pantallaActual && pantallaActual.dataset.pantalla !== pantalla) {
        if (pantalla === 'cartaFinal') {
          cartaFinalTexto.textContent = textoCartaFinal;
          cambiarPantalla('cartaFinal');
        } else if (pantalla === 'final') {
          cambiarPantalla('final');
          setTimeout(() => iniciarReinicioAutomatico(), 100);
        } else if (pantalla === 'cartas') {
          cambiarPantalla('cartas');
          setTimeout(() => inicializarCarrusel(), 100);
        } else if (pantalla === 'celebracion') {
          cambiarPantalla('celebracion');
          setTimeout(() => iniciarLluviaCorazones(), 100);
        } else if (pantalla === 'pregunta') {
          cambiarPantalla('pregunta');
        }
      }
    }
  }

  window.addEventListener('popstate', () => {
    manejarNavegacion();
  });

  // ========== 12. CAMBIO DE PANTALLA ==========
  function cambiarPantalla(id) {
    Object.keys(pantallas).forEach(key => {
      pantallas[key].classList.remove('activa');
    });
    pantallas[id].classList.add('activa');
  }

  // ========== 13. INICIO ==========
  const params = new URLSearchParams(window.location.search);
  const pantallaInicial = params.get('pantalla');
  
  if (pantallaInicial && pantallas[pantallaInicial]) {
    if (pantallaInicial === 'cartaFinal') {
      cartaFinalTexto.textContent = textoCartaFinal;
      cambiarPantalla('cartaFinal');
    } else if (pantallaInicial === 'final') {
      cambiarPantalla('final');
      setTimeout(() => iniciarReinicioAutomatico(), 100);
    } else if (pantallaInicial === 'cartas') {
      cambiarPantalla('cartas');
      setTimeout(() => inicializarCarrusel(), 100);
    } else if (pantallaInicial === 'celebracion') {
      cambiarPantalla('celebracion');
      setTimeout(() => iniciarLluviaCorazones(), 100);
    } else {
      cambiarPantalla(pantallaInicial);
    }
  } else {
    cambiarPantalla('pregunta');
  }
  
  setTimeout(() => {
    btnNo.style.position = 'relative';
    btnNo.style.left = '0';
    btnNo.style.top = '0';
  }, 100);

});