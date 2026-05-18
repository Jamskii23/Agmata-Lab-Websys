const loginForm = document.getElementById('loginForm');
const passwordInput = document.getElementById('password');
const wrongPasswordScreen = document.getElementById('wrong-password-screen');
const loginContainer = document.querySelector('.login-container');

const CORRECT_PASSWORD = "1234";

loginForm.addEventListener('submit', function(event) {
	event.preventDefault();

	const enteredPassword = passwordInput.value;

	if (enteredPassword !== CORRECT_PASSWORD) {
		triggerWrongPasswordEffect();
	} else {
		window.location.href = "success.html";
	}
});

function triggerWrongPasswordEffect() {
	wrongPasswordScreen.classList.add('show');
	loginContainer.classList.add('hide');

	setTimeout(() => {
		wrongPasswordScreen.classList.remove('show');
		loginContainer.classList.remove('hide');

		passwordInput.value = '';
		passwordInput.focus();
	}, 2500);
}