/* FORM VALIDATION */

function validateForm() {

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("dobError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";

    document.getElementById("emailError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";
    document.getElementById("addressError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("confirmPasswordError").innerHTML = "";
    document.getElementById("membershipError").innerHTML = "";
    document.getElementById("durationError").innerHTML = "";
    document.getElementById("termsError").innerHTML = "";

    let name = document.getElementById("name").value.trim();
    let dob = document.getElementById("dob").value;
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    let membership = document.getElementById("membership").value;
    let duration = document.getElementById("duration").value;
   
    let genderSelected = document.querySelector('input[name="gender"]:checked');
    let Valid = true;

    /* NAME */
    if (name === "") {
        document.getElementById("nameError").innerHTML = "Name is required";
        Valid = false;
    } else if (name.length < 3) {
        document.getElementById("nameError").innerHTML = "Name must be at least 3 characters";
        Valid = false;
    }

    /* DOB */
    if (dob === "") {
        document.getElementById("dobError").innerHTML = "Date of birth is required";
        Valid = false;
    }

    if (!genderSelected) {
        document.getElementById("genderError").innerHTML = "Please select your gender";
        Valid = false;
    }


    /* EMAIL */
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email is required";
        Valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Invalid email format";
        Valid = false;
    }

    /* PHONE */
    if (phone === "") {
        document.getElementById("phoneError").innerHTML = "Phone number is required";
        Valid = false;
    } else if (isNaN(phone)) {
        document.getElementById("phoneError").innerHTML = "Phone must contain digits only";
        Valid = false;
    } else if (phone.length !== 11) {
        document.getElementById("phoneError").innerHTML = "Phone number must be 11 digits";
        Valid = false;
    }

    /* ADDRESS */
    if (address.length < 10) {
        document.getElementById("addressError").innerHTML = "Address must be at least 10 characters";
        Valid = false;
    }

    /* PASSWORD */
    let hasLetter = /[a-zA-Z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSymbol = /[@#$%^&*!]/.test(password);

    if (password === "") {
        document.getElementById("passwordError").innerHTML = "Password is required";
        Valid = false;
    } else if (password.length < 8) {
        document.getElementById("passwordError").innerHTML = "Password must be at least 8 characters";
        Valid = false;
    } else if (!hasLetter) {
        document.getElementById("passwordError").innerHTML = "Password must contain a letter";
        Valid = false;
    } else if (!hasNumber) {
        document.getElementById("passwordError").innerHTML = "Password must contain a number";
        Valid = false;
    } else if (!hasSymbol) {
        document.getElementById("passwordError").innerHTML = "Password must contain a symbol";
        Valid = false;
    }

    /* CONFIRM PASSWORD */
    if (confirmPassword === "") {
        document.getElementById("confirmPasswordError").innerHTML = "Please confirm your password";
        Valid = false;
    } else if (password !== confirmPassword) {
        document.getElementById("confirmPasswordError").innerHTML = "Passwords do not match";
        Valid = false;
    }

    /* DROPDOWNS */
    if (membership === "") {
        document.getElementById("membershipError").innerHTML = "Select membership category";
        Valid = false;
    }

    if (duration === "") {
        document.getElementById("durationError").innerHTML = "Select subscription duration";
        Valid = false;
    }

    /* CHECKBOX querySelector */
    if (!document.querySelector("#terms").checked) {
        document.getElementById("termsError").innerHTML = "You must accept terms and conditions";
        Valid = false;
    }

     if (Valid) {
        alert("Your form submitted successfully!");
    }
       

    return Valid;
}



document.getElementById("password").addEventListener("keyup", passwordStrength);

function passwordStrength() {

    let password = document.getElementById("password").value;
    let message = document.getElementById("strengthMessage");
    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[@#$%^&*!]/.test(password)) strength++;

    if (password === "") {
        message.innerHTML = "please enter password";
        message.style.color = "black";
    } else if (strength <= 1) {
        message.innerHTML = "Weak Password";
        message.style.color = "red";
    } else if (strength <= 3) {
        message.innerHTML = "Medium Password";
        message.style.color = "orange";
    } else {
        message.innerHTML = "Strong Password";
        message.style.color = "green";
    }
}
