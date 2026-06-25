document.addEventListener("DOMContentLoaded", function () {
    // Buscamos el formulario específico de suscripción. 
    // Si no tiene id="subscription-form", usa el primer formulario de la página.
    const form = document.getElementById("subscription-form") || document.querySelector("form");
    const formTitle = document.getElementById("form-title") || document.querySelector("h2");

    const fullNameInput = document.getElementById("full-name") || document.getElementById("nombre");
    const emailInput = document.getElementById("email-sub") || document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirm-password");
    const ageInput = document.getElementById("age") || document.getElementById("edad");
    const phoneInput = document.getElementById("phone") || document.getElementById("telefono");
    const addressInput = document.getElementById("address") || document.getElementById("direccion");
    const cityInput = document.getElementById("city") || document.getElementById("ciudad");
    const zipCodeInput = document.getElementById("zip-code") || document.getElementById("codigo-postal");
    const dniInput = document.getElementById("dni");

    let errors = {};

    // LOCALSTORAGE 

    const datosGuardados = localStorage.getItem('datosSuscripcion');
    if (datosGuardados && fullNameInput) {
        const datos = JSON.parse(datosGuardados);
        if (fullNameInput) fullNameInput.value = datos.name || '';
        if (emailInput) emailInput.value = datos.email || '';
        if (passwordInput) passwordInput.value = datos.password || '';
        if (confirmPasswordInput) confirmPasswordInput.value = datos.password || '';
        if (ageInput) ageInput.value = datos.age || '';
        if (phoneInput) phoneInput.value = datos.phone || '';
        if (addressInput) addressInput.value = datos.address || '';
        if (cityInput) cityInput.value = datos.city || '';
        if (zipCodeInput) zipCodeInput.value = datos.zipCode || '';
        if (dniInput) dniInput.value = datos.dni || '';
        
        if (fullNameInput.value) {
            formTitle.textContent = "HOLA " + fullNameInput.value.toUpperCase();
        }
    }

    // FUNCIONES DEL MODAL

    function mostrarModal(titulo, mensaje) {
        const modal = document.getElementById('miModal');
        const modalTitulo = document.getElementById('modalTitulo');
        const modalMensaje = document.getElementById('modalMensaje');
        
        if (modal && modalTitulo && modalMensaje) {
            modalTitulo.innerText = titulo;
            modalMensaje.innerHTML = mensaje;
            modal.classList.remove('modal-oculto');
        } else {
            // Backup por si no encuentra el modal en el HTML
            alert(titulo + "\n" + mensaje.replace(/<[^>]*>/g, ''));
        }
    }

    const btnCerrarModal = document.getElementById('btnCerrarModal');
    if (btnCerrarModal) {
        btnCerrarModal.addEventListener('click', function() {
            document.getElementById('miModal').classList.add('modal-oculto');
        });
    }

    function setEventError(input, idError, message) {
        if (!input) return;
        const errorSpan = document.getElementById(idError);
        if (message) {
            if (errorSpan) errorSpan.textContent = message;
            errors[input.id] = message; 
        } else {
            if (errorSpan) errorSpan.textContent = "";
            delete errors[input.id]; 
        }
    }

    // --- REGLAS DE VALIDACIÓN ---

    function validateFullName() {
    if (!fullNameInput) return "";
    const val = fullNameInput.value.trim();
    if (val === "") return "El campo es obligatorio.";
    if (val.length < 3) return "Debe tener al menos 3 caracteres.";
    if (!val.includes(" ")) return "Debe incluir nombre y apellido separados por un espacio.";
    return "";
}

    function validateEmail() {
        if (!emailInput) return "";
        const val = emailInput.value.trim();
        if (val === "") return "El campo es obligatorio.";
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(val)) return "Formato de email inválido.";
        return "";
    }

    function validatePassword() {
        if (!passwordInput) return "";
        const val = passwordInput.value;
        if (val === "") return "El campo es obligatorio.";
        if (val.length < 8) return "Al menos 8 caracteres.";
        if (!/[a-zA-Z]/.test(val) || !/[0-9]/.test(val)) return "Debe contener letras y números.";
        return "";
    }

    function validateConfirmPassword() {
        if (!confirmPasswordInput || !passwordInput) return "";
        if (confirmPasswordInput.value === "") return "El campo es obligatorio.";
        if (confirmPasswordInput.value !== passwordInput.value) return "Las contraseñas no coinciden.";
        return "";
    }

    function validateAge() {
        if (!ageInput) return "";
        if (ageInput.value === "") return "El campo es obligatorio.";
        const val = Number(ageInput.value);
        if (isNaN(val) || val < 18 || !Number.isInteger(val)) return "Debe ser un número entero mayor o igual a 18.";
        return "";
    }

    function validatePhone() {
        if (!phoneInput) return "";
        const val = phoneInput.value.trim();
        if (val === "") return "El campo es obligatorio.";
        if (val.length < 7) return "Debe tener al menos 7 dígitos.";
        if (/[^0-9]/.test(val)) return "Solo números, sin espacios ni guiones.";
        return "";
    }

    function validateAddress() {
        if (!addressInput) return "";
        const val = addressInput.value.trim();
        if (val === "") return "El campo es obligatorio.";
        if (val.length < 5) return "Mínimo 5 caracteres.";
        if (!/[a-zA-Z]/.test(val) || !/[0-9]/.test(val) || !val.includes(" ")) {
            return "Debe contener letras, números y un espacio.";
        }
        return "";
    }

    function validateCity() {
        if (!cityInput) return "";
        const val = cityInput.value.trim();
        if (val === "") return "El campo es obligatorio.";
        if (val.length < 3) return "Al menos 3 caracteres.";
        return "";
    }

    // ASIGNACIÓN DE EVENTOS

    function setupEvents(input, idError, validationFunc) {
        if (!input) return;
        input.addEventListener("blur", function () {
            setEventError(input, idError, validationFunc());
        });
        input.addEventListener("focus", function () {
            setEventError(input, idError, "");
        });
    }

    setupEvents(fullNameInput, "error-full-name", validateFullName);
    setupEvents(emailInput, "error-email", validateEmail);
    setupEvents(passwordInput, "error-password", validatePassword);
    setupEvents(confirmPasswordInput, "error-confirm-password", validateConfirmPassword);
    setupEvents(ageInput, "error-age", validateAge);
    setupEvents(phoneInput, "error-phone", validatePhone);
    setupEvents(addressInput, "error-address", validateAddress);
    setupEvents(cityInput, "error-city", validateCity);

    if (fullNameInput && formTitle) {
        const updateTitle = () => {
            formTitle.textContent = fullNameInput.value.trim() === "" ? "HOLA" : "HOLA " + fullNameInput.value.toUpperCase();
        };
        fullNameInput.addEventListener("keyup", updateTitle);
    }

    // EVENTO SUBMIT (ENVÍO CON FETCH)

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // 🛑 Frena el reinicio de la pantalla

            errors = {};

            // Validamos todo antes de mandar
            if(fullNameInput) setEventError(fullNameInput, "error-full-name", validateFullName());
            if(emailInput) setEventError(emailInput, "error-email", validateEmail());
            if(passwordInput) setEventError(passwordInput, "error-password", validatePassword());
            if(confirmPasswordInput) setEventError(confirmPasswordInput, "error-confirm-password", validateConfirmPassword());
            if(ageInput) setEventError(ageInput, "error-age", validateAge());
            if(phoneInput) setEventError(phoneInput, "error-phone", validatePhone());
            if(addressInput) setEventError(addressInput, "error-address", validateAddress());
            if(cityInput) setEventError(cityInput, "error-city", validateCity());

            const errorKeys = Object.keys(errors);

            if (errorKeys.length > 0) {
                let errorMsg = "<p style='color:red;'>Campos incorrectos:</p><ul>";
                errorKeys.forEach(function (key) {
                    errorMsg += `<li><strong>${key}</strong>: ${errors[key]}</li>`;
                });
                errorMsg += "</ul>";
                mostrarModal("Validación Incorrecta ❌", errorMsg);
            } else {
                const urlBase = "https://jsonplaceholder.typicode.com/posts";
                const params = new URLSearchParams({
                    name: fullNameInput ? fullNameInput.value : '',
                    email: emailInput ? emailInput.value : '',
                    password: passwordInput ? passwordInput.value : '',
                    age: ageInput ? ageInput.value : '',
                    phone: phoneInput ? phoneInput.value : '',
                    address: addressInput ? addressInput.value : '',
                    city: cityInput ? cityInput.value : ''
                });

                fetch(`${urlBase}?${params.toString()}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                })
                .then(res => {
                    if (!res.ok) throw new Error("Código: " + res.status);
                    return res.json();
                })
                .then(data => {
                    const datosA_Guardar = {
                        name: fullNameInput.value, email: emailInput.value,
                        password: passwordInput.value, age: ageInput.value,
                        phone: phoneInput.value, address: addressInput.value, city: cityInput.value
                    };
                    localStorage.setItem('datosSuscripcion', JSON.stringify(datosA_Guardar));

                    let resFormateada = "<p>¡Éxito! Respuesta de la API:</p>";
                    resFormateada += `<pre style="text-align:left; background:#f4f4f4; padding:5px; font-size:11px;">${JSON.stringify(data, null, 2)}</pre>`;
                    mostrarModal("¡Suscripción Completada! ✅", resFormateada);
                })
                .catch(error => {
                    mostrarModal("Fallo en la Suscripción ⚠️", `<p>Detalle: ${error.message}</p>`);
                });
            }
        });
    }
});