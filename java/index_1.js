function calcularEdad() {
    const añoActual = 2026;
    const añoNacimiento = document.getElementById("añoNacimiento"). value;

    const edad = añoActual - añoNacimiento;

    console.log("tengo" + edad + "años");
    document.getElementById("resultado"). textContent = "tengo " + edad + " años ";
}