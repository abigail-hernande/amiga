
const formulario = document.getElementById("formAmiga");
const resultado = document.getElementById("resultado");
const premio = document.getElementById("premio");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const felicitacion = document.getElementById("felicitacion").value;
    const deseo = document.getElementById("deseo").value;
    const cualidad = document.getElementById("cualidad").value;

    resultado.innerHTML = `
        🎀 ¡MUCHAS GRACIAS, ${nombre.toUpperCase()}! 🎀
        <br><br>
        Tu felicitación para Melany Sofía ha sido recibida. 💗
        <br><br>
        <strong>Tu mensaje:</strong>
        <br>
        "${felicitacion}"
        <br><br>
        <strong>Tu deseo para Melany:</strong>
        <br>
        ${deseo}
        <br><br>
        <strong>Lo que sientes:</strong>
        <br>
        ${cualidad}
        <br><br>
        ¡Gracias por compartir tanto amor en este día tan especial! 🌸
    `;

    premio.classList.remove("oculto");

});

premio.addEventListener("click", function() {

    const consejo = document.getElementById("consejo").value;

    resultado.innerHTML = `
        🎀 ¡SORPRESA ESPECIAL! 🎀
        <br><br>
        ¡BIENVENIDA AL MUNDO, MELANY SOFÍA! 👶🏻💗
        <br><br>
        Que tu vida esté llena de amor,
        felicidad, salud y momentos maravillosos.
        <br><br>
        Que nunca te falten motivos para sonreír
        y personas que te quieran muchísimo.
        <br><br>
        <strong>Un consejito para cuando crezcas:</strong>
        <br>
        "${consejo}"
        <br><br>
        🌸 ¡TE DESEAMOS UNA VIDA MARAVILLOSA! 🌸
        <br><br>
        Con muchísimo cariño. 💕
    `;

    premio.classList.add("oculto");

});
