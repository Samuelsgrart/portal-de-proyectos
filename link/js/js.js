document.addEventListener("DOMContentLoaded", () => {

  const slides = document.querySelectorAll(".slide");
  if (slides.length > 0) {
    let currentSlide = 0;
    const slideInterval = 4000;

    function nextSlide() {
      slides[currentSlide].classList.remove("active");
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add("active");
    }

    setInterval(nextSlide, slideInterval);
  }
  const checkboxes = document.querySelectorAll('.opcion-multiple input[type="checkbox"]');
  const totalContador = document.getElementById('precio-total-contador');

  if (checkboxes.length > 0 && totalContador) {
    function calcularTotal() {
      let total = 0;
      checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
          total += parseFloat(checkbox.getAttribute('data-precio'));
        }
      });
      totalContador.textContent = `${total}€`;
    }

    checkboxes.forEach(checkbox => {
      checkbox.addEventListener('change', calcularTotal);
    });
  }


const correo = document.querySelector("#btn-correo");

function copiar(){
  navigator.clipboard.writeText("samuelsgrgr@gmail.com")
  correo.textContent = "¡Copiado con éxito! ✓";
  window.location.href = "mailto:samuelsgrgr@gmail.com";
  setTimeout(() => {
  correo.textContent = "samuelsgrgr@gmail.com";
}, 2000);
}

correo.addEventListener("click", copiar);


/*ANIMATION*/

const tarjetas = document.querySelectorAll(".tarjeta-proyecto");

const entrada = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1 
});
tarjetas.forEach((tarjeta) => entrada.observe(tarjeta));


});