    document.getElementById("registroPersonaje").addEventListener("submit", function (event) {
      event.preventDefault(); // evita que se recargue la página

    const datos = {
        nombre: document.querySelector("[name='nombre']").value,
        cantidadVida: parseInt(document.querySelector("[name='cantidadVida']").value),
        poderAtaque: parseInt(document.querySelector("[name='poderAtaque']").value),
        poderDefensa: parseInt(document.querySelector("[name='poderDefensa']").value),
        fotografia: document.querySelector("[name='fotografia']").value,
        vivo: document.querySelector("[name='vivo']").value === "true",
        muerto: document.querySelector("[name='muerto']").value === "true",
        villano: document.querySelector("[name='villano']").value === "true",
        heroe: document.querySelector("[name='heroe']").value === "true",
        fechaCreacion: document.querySelector("[name='fechaCreacion']").value
    };

    fetch("http://localhost:9090/personajes", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then(response => {
        if (!response.ok) {
        throw new Error("Error en la respuesta del servidor");
        }
        return response.json();
    })
    .then(data => {
        alert("✅ Personaje registrado correctamente");
        document.getElementById("registroPersonaje").reset();
    })
    .catch(error => {
        alert("❌ Error al registrar personaje: " + error.message);
    });
    });