let signupbtn = document.querySelector('.signupbtn');
let signinbtn = document.querySelector('.signinbtn');
let namefield = document.querySelector('.namefield');
let title = document.querySelector('.title');
let underline = document.querySelector('.underline');
let inputGroup = document.querySelector('.input-group'); // for name field group

// Switch to Sign In state
signinbtn.addEventListener('click', () => {
    document.getElementById('username').style.display = 'none'; // Hide the name input field
    inputGroup.style.display = 'none'; // Hide the name field group
    document.getElementById('email').focus(); // Focus on the email field
    title.innerHTML = 'Sign In'; // Update title
    signupbtn.classList.remove('disable'); // Enable signup button
    signinbtn.classList.add('disable'); // Disable signin button
    underline.style.transform = 'translateX(35px)'; // Adjust underline position
    signinbtn.style.transform = 'scale(1.1)'; // 3D effect for signin button
    signupbtn.style.transform = 'scale(1)'; // Reset 3D effect for signup button
});

// Switch to Sign Up state
signupbtn.addEventListener('click', () => {
    document.getElementById('username').style.display = 'block'; // Show the name input field
    inputGroup.style.display = 'block'; // Show the name field group
    document.getElementById('username').focus(); // Focus on the name field
    title.innerHTML = 'Sign Up'; // Update title
    signupbtn.classList.add('disable'); // Disable signup button
    signinbtn.classList.remove('disable'); // Enable signin button
    underline.style.transform = 'translateX(0)'; // Reset underline position
    signupbtn.style.transform = 'scale(1.1)'; // 3D effect for signup button
    signinbtn.style.transform = 'scale(1)'; // Reset 3D effect for signin button
});

// Signup button click listener
document.querySelector('.signupbtn').addEventListener('click', async () => {
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!username || !email || !password) {
        alert('Please fill out all fields.');
        return;
    }

    try {
        const res = await fetch('/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password }),
        });

        const data = await res.json();
        alert(data.message || data.error);

        // If signup is successful, redirect to login page
        if (res.status === 201 && data.message === 'User registered successfully') {
            setTimeout(() => {
                window.location.href = '/login'; // Redirect to the login page
            }, 2000);
        }
    } catch (err) {
        console.error('Error during signup:', err);
        alert('An error occurred during signup. Please try again.');
    }
});

// Signin button click listener
document.querySelector('.signinbtn').addEventListener('click', async () => {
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

        // If login is successful, redirect to the food recipe page
        if (res.status === 200 && data.message === 'Login successful') {
            setTimeout(() => {
                window.location.href = '/foodrecipe'; // Redirect to the food recipe page
            }, 2000);
        }
    } catch (err) {
        console.error('Error during login:', err);
        alert('An error occurred during login. Please try again.');
    }
});
