document.addEventListener("DOMContentLoaded", () => {
    const tipoSelect = document.getElementById("tipo");
    const seccionExtra = document.getElementById("seccionExtra");

    tipoSelect.addEventListener("change", () => {
        const tipo = tipoSelect.value;
        seccionExtra.innerHTML = ""; // Limpiar campos anteriores

        if (tipo === "dinero") {
            seccionExtra.innerHTML = `
        <div class="form-floating mb-5">
            <input type="number" id="monto" class="form-control" placeholder="Monto de donación" min="100" step="50" required>
            <label for="monto">Monto de donación (ARS)</label>
        </div>
        <div class="form-floating mb-5">
            <select id="tipoAporte" class="form-select" required>
                <option value="">Seleccioná una opción</option>
                <option value="unico">Único</option>
                <option value="mensual">Mensual</option>
            </select>
            <label for="tipoAporte">Tipo de aporte</label>
        </div>
        <div class="form-floating mb-5">
            <select id="medioPago" class="form-select" required>
                <option value="">Seleccioná un medio</option>
                <option value="mercadopago">MercadoPago</option>
                <option value="transferencia">Transferencia bancaria</option>
                <option value="efectivo">Efectivo</option>
            </select>
            <label for="medioPago">Medio de pago</label>
        </div>
    `;
        } 
        else if (tipo === "trabajo") {
    seccionExtra.innerHTML = `
        <div class="mb-5">
            <label for="rol" class="form-label">Rol que te gustaría desempeñar</label>
            <select id="rol" class="form-select" required>
                <option value="" selected disabled>Selecciona un rol</option>
                <option value="staff">Staff</option>
                <option value="jugador">Jugador</option>
                <option value="donacion">Donación</option>
            </select>
        </div>
        <div class="mb-5">
            <label for="disponibilidad" class="form-label">Disponibilidad horaria</label>
            <select id="disponibilidad" class="form-select" required>
                <option value="" selected disabled>Selecciona horario</option>
                <option value="mañana">Mañana</option>
                <option value="tarde">Tarde</option>
            </select>
        </div>
        <div class="form-floating mb-5">
            <input type="text" id="zona" class="form-control" placeholder="Zona o ciudad" required>
            <label for="zona">Zona o ciudad</label>
        </div>
        <div class="form-floating mb-5">
            <input type="text" id="plataforma" class="form-control" placeholder="Juego o plataforma preferida" required>
            <label for="plataforma">Juego o plataforma preferida</label>
        </div>
    `;
}

 else if (tipo === "difusion") {
            seccionExtra.innerHTML = `
               <div class="mb-4">
                    <label for="redes" class="form-label">Redes sociales donde difundir</label>
                    <input type="text" id="redes" class="form-control" placeholder="Ej: Instagram, Twitter" required>
                </div>
               <div class="mb-4">
                    <label for="frecuencia" class="form-label">Frecuencia de difusión</label>
                    <select id="frecuencia" class="form-select" required>
                        <option value="">Seleccioná una opción</option>
                        <option value="diaria">Diaria</option>
                        <option value="semanal">Semanal</option>
                        <option value="mensual">Mensual</option>
                    </select>
                </div>
            <div class="mb-4">
            <label class="form-label" for="kit">Descargar kit de prensa</label><br>
            <a href="./multimedia/kit_prensa.zip" download class="btn btn-info mt-2">Descargar</a>
        </div>
            `;
        }
    });

    // Manejar envío del formulario
    const form = document.getElementById("colaborarForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("¡Gracias por tu colaboración! Pronto nos pondremos en contacto.");
        form.reset();
        seccionExtra.innerHTML = "";
    });
});
