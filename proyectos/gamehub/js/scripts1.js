const loginForm = document.getElementById('loginForm');
const errorLogin = document.getElementById('errorLogin');
errorLogin.style.display = 'none';

loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const usuario = document.getElementById('usuario').value;
    const clave = document.getElementById('clave').value;
    if (usuario === 'mari' && clave === '123') {
        window.location.href = `admin.html?user=${usuario}`;
    } else {
        errorLogin.style.display = 'block';
    }
});
