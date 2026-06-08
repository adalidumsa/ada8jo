async function obtenerClima(event) {
    event.preventDefault(); 

    var ciudad = document.getElementById("ciudad").value.trim();
    const pantalla = document.getElementById("resultado");
    
    // Tu API key integrada
    var apikeyparte1 = "cc655e876bbc5105cb0acaf73589f222"; 
    var apikeyparte2 = "cb0acaf73589f222"
    var apikey = parte1 + parte2

    if (ciudad === "") {
        pantalla.style.backgroundColor = "#ff3366"; 
        pantalla.style.color = "#ffffff";
        pantalla.innerHTML = "¡Por favor, escribe una ciudad!";
        return;
    }

    var url = "https://api.openweathermap.org/data/2.5/weather?q=" + ciudad + "&appid=" + apikey + "&units=metric&lang=es";

    try {
        var respuesta = await fetch(url);
        
        if (!respuesta.ok) {
            throw new Error("Ciudad no encontrada");
        }

        var datos = await respuesta.json();
        
        var temperatura = datos.main.temp;
        var descripcion = datos.weather[0].description;
        pantalla.style.backgroundColor = "var(--cyber-green)"; 
        pantalla.style.color = "#000000";
        
        pantalla.innerHTML = "En " + ciudad + ": " + descripcion.toUpperCase() + " | " + temperatura + "°C";

    } catch (error) {
        pantalla.style.backgroundColor = "#ff3366";
        pantalla.style.color = "#ffffff";
        pantalla.innerHTML = "Error: " + error.message;
    }
}