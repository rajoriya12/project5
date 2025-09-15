// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Select DOM Elements ---
    const form = document.querySelector('form');
    const usernameInput = document.querySelector('input[name="username"]');
    const emailInput = document.querySelector('input[name="email"]');
    const passwordInput = document.querySelector('input[name="password"]');

    // --- Add Submit Event Listener ---
    form.addEventListener('submit', (event) => {
        // Prevent the form from submitting by default
        event.preventDefault();

        // Validate the inputs and check if the form is valid
        const isFormValid = validateInputs();

        if (isFormValid) {
            // If the form is valid, show a success message
            alert('Sign up successful!');
            // In a real application, you would now send the data to a server.
            // For this example, we can reset the form.
            form.reset();
        }
    });

    // --- Validation Function ---
    function validateInputs() {
        // Get the trimmed values from inputs
        const usernameValue = usernameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value.trim();
        let allValid = true;

        // --- Username Validation ---
        if (usernameValue === '') {
            setError(usernameInput, 'Username is required');
            allValid = false;
        } else {
            setSuccess(usernameInput);
        }

        // --- Email Validation ---
        if (emailValue === '') {
            setError(emailInput, 'Email is required');
            allValid = false;
        } else if (!isValidEmail(emailValue)) {
            setError(emailInput, 'Provide a valid email address');
            allValid = false;
        } else {
            setSuccess(emailInput);
        }

        // --- Password Validation ---
        if (passwordValue === '') {
            setError(passwordInput, 'Password is required');
            allValid = false;
        } else if (passwordValue.length < 8) {
            setError(passwordInput, 'Password must be at least 8 characters long');
            allValid = false;
        } else {
            setSuccess(passwordInput);
        }

        return allValid;
    }

    // --- Helper Functions to Show Error/Success ---
    function setError(inputElement, message) {
        const inputContainer = inputElement.parentElement;
        const errorDisplay = inputContainer.querySelector('.error-message');

        errorDisplay.innerText = message;
        inputContainer.classList.add('error');
        inputContainer.classList.remove('success');
    }

    function setSuccess(inputElement) {
        const inputContainer = inputElement.parentElement;
        const errorDisplay = inputContainer.querySelector('.error-message');

        errorDisplay.innerText = '';
        inputContainer.classList.add('success');
        inputContainer.classList.remove('error');
    }

    // --- Regex for Email Validation ---
    function isValidEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});