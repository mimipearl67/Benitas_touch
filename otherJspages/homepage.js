const currentUser = JSON.parse(localStorage.getItem('currentUser'));

const welcomeMessage = document.getElementById('welcomeMessage');

if (currentUser) {
    const firstName = currentUser.fullName.split(" ")[0];

    welcomeMessage.innerHTML = ` ${firstName}!`;
}


const logoutBtn = document.getElementById('logoutBtn');
const logoutOverlay = document.getElementById('logoutOverlay');

const yesLogout = document.getElementById('yesLogout');
const noStay = document.getElementById('noStay');

// Display confirmation modal
logoutBtn.addEventListener('click', () => {
    logoutOverlay.style.display = "flex";
});

// If user clicks YES
yesLogout.addEventListener('click', () => {
    localStorage.removeItem('currentUser');

    window.location.href = './otherhtmlpages/login.html';
});

// If user clicks NO
noStay.addEventListener('click', () => {
    logoutOverlay.style.display = "none";
});

