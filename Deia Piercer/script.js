/* ================= CARROSSEL ================= */
const carousel = document.getElementById("carousel");
const gap = 20;
let isMoving = false;

function moverCarousel() {
    if (isMoving) return;
    isMoving = true;

    const first = carousel.children[0];
    const width = first.offsetWidth + gap;

    carousel.style.transform = `translateX(-${width}px)`;

    setTimeout(() => {
        carousel.appendChild(first);
        carousel.style.transition = "none";
        carousel.style.transform = "translateX(0)";
        carousel.offsetHeight;
        carousel.style.transition = "transform 0.5s ease";
        isMoving = false;
    }, 500);
}

setInterval(moverCarousel, 2500);

/* ================= CARDS 3D ================= */
document.querySelectorAll(".joia-card").forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * 6;
        const rotateY = ((x - centerX) / centerX) * -6;

        card.style.transform = `
            translateY(-10px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });

    // Mobile touch simples
    card.addEventListener("touchstart", () => card.style.transform = "translateY(-5px)");
    card.addEventListener("touchend", () => card.style.transform = "translateY(0)");
});

/* ================= FORMULÁRIO WHATSAPP ================= */
const form = document.querySelector(".formulario");
const btnWhats = document.querySelector(".btn-whatsapp");

form.addEventListener("submit", event => {
    event.preventDefault();

    btnWhats.innerHTML = "Enviando...";
    btnWhats.style.background = "#128C7E";

    const nome = document.getElementById("nome").value;
    const tipo = document.getElementById("tipo").value;
    const furacao = document.getElementById("furacao").value;
    const mensagem = document.getElementById("mensagem").value;

    const texto =
`Olá, vim pelo site, me chamo ${nome}
*• Interesse:* ${tipo || "Não informado"}
*• Perfuração / Joia:* ${furacao || "Não informado"}

*• Mensagem adicional:*
${mensagem || "-"}
`;

    const telefone = "5541988218716";
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");

    // Reset botão após abrir WhatsApp
    setTimeout(() => {
        btnWhats.innerHTML = 'Enviar pelo WhatsApp';
        btnWhats.style.background = ''; // volta para gradiente original
    }, 2000);
});

document.addEventListener("DOMContentLoaded", () => {

  const frases = document.querySelectorAll(".frase");
  const intro = document.querySelector(".intro-impacto");

  // segurança: se não existir intro, não quebra o site
  if (!frases.length || !intro) return;

  frases.forEach((frase, index) => {
    setTimeout(() => {
      frase.style.opacity = "1";
      frase.style.transform = "translateY(0)";
    }, index * 900);
  });

  setTimeout(() => {
    intro.style.opacity = "0";
    intro.style.transition = "opacity 1s ease";

    setTimeout(() => {
      intro.remove();
    }, 1000);
  }, frases.length * 900 + 1500);

});
