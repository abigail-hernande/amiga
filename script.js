const formulario = document.getElementById("formAmiga");
const resultado = document.getElementById("resultado");
const premio = document.getElementById("premio");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const amor = document.getElementById("amor").value;

    if (amor === "si") {

        resultado.innerHTML = `
            ¡FELICIDADES, ${nombre.toUpperCase()}! 💗🥹
            <br><br>
            Has aprobado el examen de mejor amiga.
            <br>
            ¡Sabía que me querías muchísimo! 💕
            <br><br>
            Tu premio te está esperando...
        `;

        premio.classList.remove("oculto");

    } else {

        resultado.innerHTML = `
            ¿¿¿CÓMO QUE NO??? 😭💔
            <br><br>
            Respuesta incorrecta.
            <br>
            ¡Inténtalo otra vez! 😒
        `;

        premio.classList.add("oculto");
    }

});

premio.addEventListener("click", function() {

    resultado.innerHTML = `
        🎀 ¡PREMIO DESBLOQUEADO! 🎀
        <br><br>
        Tu premio es...
        <br>
        ¡SEGUIR SOPORTÁNDOME TODA LA VIDA! 💗😭
        <br><br>
        Gracias por ser mi mejor amiga.
        ¡TE QUIERO MUCHÍSIMO! 💕
    `;

    premio.classList.add("oculto");

});