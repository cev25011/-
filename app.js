class UserRepository {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('survival_game_users')) || [];
        // Ensure admin exists
        if (!this.getUser('admin')) {
            this.addUser('admin', 'admin123');
        }
    }

    getUser(username) {
        return this.users.find(u => u.username === username);
    }

    addUser(username, password) {
        if (this.getUser(username)) {
            return false; // User already exists
        }
        this.users.push({ username, password });
        this.save();
        return true;
    }

    save() {
        localStorage.setItem('survival_game_users', JSON.stringify(this.users));
    }
}

const userRepository = new UserRepository();
const messageBox = document.getElementById('messageBox');

function showMessage(msg, type) {
    messageBox.textContent = msg;
    messageBox.className = `message-box ${type}`;
    messageBox.classList.remove('hidden');

    setTimeout(() => {
        messageBox.classList.add('hidden');
    }, 3000);
}

document.getElementById('btnLogin').addEventListener('click', () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (!username || !password) {
        showMessage('Please enter both username and password.', 'error');
        return;
    }

    const user = userRepository.getUser(username);
    if (user && user.password === password) {
        showMessage('Login Successful! Entering the Wasteland...', 'success');
        // Store current user session
        localStorage.setItem('currentUser', username);
        // Redirect to Main Menu (we will create this next)
        setTimeout(() => {
            window.location.href = 'main_menu.html';
        }, 1000);
    } else {
        showMessage('Invalid credentials. Try again.', 'error');
    }
});

document.getElementById('btnRegister').addEventListener('click', () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (!username || !password) {
        showMessage('Please enter both username and password to register.', 'error');
        return;
    }

    if (userRepository.addUser(username, password)) {
        showMessage('Registration Successful! You can now login.', 'success');
    } else {
        showMessage('User already exists.', 'error');
    }
});
