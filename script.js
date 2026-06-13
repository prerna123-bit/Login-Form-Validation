let form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");

    emailError.innerText = "";
    passwordError.innerText = "";

    let isValid = true;
    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === ""){
        emailError.innerText =
        "Please enter an email address";
        isValid = false;
    }
    else if(!emailPattern.test(email)){
        emailError.innerText =
        "Please enter a valid email address";
        isValid = false;
    }

    if(password === ""){
        passwordError.innerText =
        "Password is required";
        isValid = false;
    }
    else if(password.length < 6){
        passwordError.innerText =
        "Password must be at least 6 characters";
        isValid = false;
    }

    if(isValid){
        alert("Login Successful!");
    }

});