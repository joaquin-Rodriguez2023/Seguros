document.addEventListener('DOMContentLoaded', () => {
  // --- Animación al hacer visible cada sección (tu código original) ---
  const secciones = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.2 });
  secciones.forEach(sec => observer.observe(sec));

  // --- Referencias principales ---
  const seccion1 = document.querySelector('#seccion1');   // Rubros
  const seccion2 = document.querySelector('#seccion2');   // ¿Dónde nos encontrás?

  const btnTopUbic = document.querySelector('.btn1');     // ¿Dónde nos encontras?
  const btnTopRubros = document.querySelector('.btn2');   // ¿Qué te ayudamos a proteger?

  const btnCordoba = document.querySelector('.cordoba');
  const btnSantaFe = document.querySelector('.santafe');
  const contCordoba = document.querySelector('#cordoba');
  const contSantaFe = document.querySelector('#santafe');

  // --- Helpers ---
  const ocultarTodo = () => {
    if (seccion1) seccion1.style.display = 'none';
    if (seccion2) seccion2.style.display = 'none';
  };
  const ocultarUbicaciones = () => {
    if (contCordoba) contCordoba.style.display = 'none';
    if (contSantaFe) contSantaFe.style.display = 'none';
  };

  // --- Estado inicial: nada visible ---
  ocultarTodo();
  ocultarUbicaciones();

  // --- Botones de la cabecera ---
  if (btnTopUbic) btnTopUbic.addEventListener('click', (e) => {
    e.preventDefault();
    ocultarTodo();
    seccion2.style.display = 'block';
    seccion2.scrollIntoView({ behavior: 'smooth' });
  });

  if (btnTopRubros) btnTopRubros.addEventListener('click', (e) => {
    e.preventDefault();
    ocultarTodo();
    seccion1.style.display = 'block';
    seccion1.scrollIntoView({ behavior: 'smooth' });
  });

  // --- Botones Córdoba / Santa Fe ---
  if (btnCordoba) btnCordoba.addEventListener('click', (e) => {
    e.preventDefault();
    ocultarUbicaciones();
    contCordoba.style.display = 'block';
    contCordoba.scrollIntoView({ behavior: 'smooth' });
  });

  if (btnSantaFe) btnSantaFe.addEventListener('click', (e) => {
    e.preventDefault();
    ocultarUbicaciones();
    contSantaFe.style.display = 'block';
    contSantaFe.scrollIntoView({ behavior: 'smooth' });
  });
});