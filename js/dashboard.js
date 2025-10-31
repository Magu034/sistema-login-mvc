const userName = document.getElementById('userName');
const userEmail = document.getElementById('userEmail');
const userId = document.getElementById('userId');
const logoutBtn = document.getElementById('logoutBtn');


window.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('php/check_session.php');
        const data = await response.json();
        
        if (!data.logged_in) {
            window.location.href = 'index.html';
            return;
        }

        userName.textContent = data.user.name;
        userEmail.textContent = data.user.email;
        userId.textContent = data.user.id;

        animateCards();
        
    } catch (error) {
        console.error('Error al verificar sesión:', error);
        window.location.href = 'index.html';
    }
});

logoutBtn.addEventListener('click', async () => {
    if (confirm('¿Estás seguro que deseas cerrar sesión?')) {
        try {
            const response = await fetch('php/logout.php');
            const data = await response.json();
            
            if (data.success) {
                window.location.href = 'index.html';
            }
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
            window.location.href = 'index.html';
        }
    }
});


function animateCards() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
}


function updateStats() {
    const statsElements = document.querySelectorAll('.card-value');
    
    setInterval(() => {
        statsElements.forEach(stat => {
            if (stat.textContent.includes('%')) {
                const currentValue = parseInt(stat.textContent);
                const change = Math.floor(Math.random() * 3) - 1;
                stat.textContent = `${currentValue + change}%`;
            }
        });
    }, 5000);
}


updateStats();

window.addEventListener('pageshow', async (event) => {
    if (event.persisted) {
        const response = await fetch('php/check_session.php');
        const data = await response.json();
        if (!data.logged_in) {
            window.location.href = 'index.html';
        }
    }
});