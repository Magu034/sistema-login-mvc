const loginForm = document.getElementById('loginForm');
const alertError = document.getElementById('alertError');
const alertSuccess = document.getElementById('alertSuccess');
const loginBtn = document.getElementById('loginBtn');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');

window.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('php/check_session.php');
        const data = await response.json();
        
        if (data.logged_in) {
            window.location.href = 'dashboard.html';
        }
    } catch (error) {
        console.log('Sin sesión activa');
    }
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
        showAlert('error', 'Por favor completa todos los campos');
        return;
    }


    loginBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    try {
        const response = await fetch('php/login.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            showAlert('success', data.message + ' Redirigiendo...');
            

            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            showAlert('error', data.message);
            resetButton();
        }

    } catch (error) {
        showAlert('error', 'Error al conectar con el servidor. Verifica que XAMPP/WAMP esté corriendo.');
        resetButton();
        console.error('Error:', error);
    }
});


function showAlert(type, message) {
    const alert = type === 'error' ? alertError : alertSuccess;
    alert.textContent = message;
    alert.style.display = 'block';
    
    setTimeout(() => {
        alert.style.display = 'none';
    }, 4000);
}


function resetButton() {
    loginBtn.disabled = false;
    btnText.style.display = 'inline';
    btnLoader.style.display = 'none';
}


document.getElementById('email').addEventListener('input', () => {
    alertError.style.display = 'none';
});

document.getElementById('password').addEventListener('input', () => {
    alertError.style.display = 'none';
});