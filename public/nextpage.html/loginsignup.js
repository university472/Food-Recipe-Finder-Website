// DOM Elements
let signupbtn = document.querySelector('.signupbtn');
let signinbtn = document.querySelector('.signinbtn');
let title = document.querySelector('.title');
let underline = document.querySelector('.underline');

// Switch to Sign In state
signinbtn.addEventListener('click', () => {
    title.innerHTML = 'Sign In'; // Update title
    signupbtn.classList.remove('disable'); // Enable signup button
    signinbtn.classList.add('disable'); // Disable signin button
    underline.style.transform = 'translateX(35px)'; // Move underline
});

// Switch to Sign Up state
signupbtn.addEventListener('click', () => {
    title.innerHTML = 'Sign Up'; // Update title
    signupbtn.classList.add('disable'); // Disable signup button
    signinbtn.classList.remove('disable'); // Enable signin button
    underline.style.transform = 'translateX(0)'; // Reset underline
});

// Handle Sign Up
signupbtn.addEventListener('click', async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert('Please fill out all fields.');
        return;
    }

    try {
        const res = await fetch('/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        alert(data.message || data.error);

        if (res.status === 201 && data.message === 'User registered successfully') {
            setTimeout(() => {
                window.location.href = '/login'; // Redirect to login page
            }, 2000);
        }
    } catch (err) {
        console.error('Error during signup:', err);
        alert('An error occurred during signup. Please try again.');
    }
});

// Handle Sign In
signinbtn.addEventListener('click', async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert('Please enter your email and password.');
        return;
    }

    try {
        const res = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        alert(data.message || data.error);

        if (res.status === 200 && data.message === 'Login successful') {
            setTimeout(() => {
                window.location.href = '/nextpage.html'; // Redirect to main app page
            }, 2000);
        }
    } catch (err) {
        console.error('Error during login:', err);
        alert('An error occurred during login. Please try again.');
    }
});
