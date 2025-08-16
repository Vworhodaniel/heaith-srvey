const users = JSON.parse(localStorage.getItem('users')) || {};

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (users[username] && users[username] === password) {
        localStorage.setItem('loggedInUser', username);
        window.location.href = 'index.html'; // Redirect to survey
    } else {
        const loginMessage = document.getElementById('loginMessage');
        loginMessage.innerText = 'Invalid username or password.';
        loginMessage.classList.remove('hidden');
    }
});

// Show the signup form
document.getElementById('showSignup').addEventListener('click', function() {
    document.body.innerHTML = `
        <header>
            <h1>Sign Up for Health Survey</h1>
        </header>
        <main>
            <form id="signupForm">
                <label for="newUsername">Username:</label>
                <input type="text" id="newUsername" required>

                <label for="newPassword">Password:</label>
                <input type="password" id="newPassword" required>

                <button type="submit">Sign Up</button>
            </form>
            <div id="signupMessage" class="hidden"></div>
            <p>Already have an account? <a href="#" id="showLogin">Sign In</a></p>
        </main>
        <script src="login.js"></script>
    `;

    // Handle signup form submission
    document.getElementById('signupForm').addEventListener('submit', function(event) {
        event.preventDefault();

        const newUsername = document.getElementById('newUsername').value;
        const newPassword = document.getElementById('newPassword').value;

        if (!users[newUsername]) {
            users[newUsername] = newPassword;
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('loggedInUser', newUsername);
            window.location.href = 'index.html'; // Redirect to survey
        } else {
            const signupMessage = document.getElementById('signupMessage');
            signupMessage.innerText = 'Username already exists.';
            signupMessage.classList.remove('hidden');
        }
    });

    // Show login form
    document.getElementById('showLogin').addEventListener('click', function() {
        window.location.href = 'login.html';
    });
});