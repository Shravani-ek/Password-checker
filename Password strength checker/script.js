const password = document.getElementById("password");
const bar = document.getElementById("strength-bar");
const text = document.getElementById("strength-text");

password.addEventListener("input", () => {
    let pass = password.value;

    // Regular expressions
    let weak = /^[A-Za-z]+$/;
    let medium = /^[A-Za-z0-9]+$/;
    let strong = /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z0-9@$!%*?&]{8,}$/;

    if (pass === "") {
        bar.style.width = "0%";
        text.innerHTML = "Strength:";
    }
    else if (strong.test(pass)) {
        bar.style.width = "100%";
        bar.style.background = "green";
        text.innerHTML = "Strength: Strong";
    }
    else if (medium.test(pass) && /[0-9]/.test(pass) && /[A-Za-z]/.test(pass)) {
        bar.style.width = "60%";
        bar.style.background = "orange";
        text.innerHTML = "Strength: Medium";
    }
    else if (weak.test(pass)) {
        bar.style.width = "30%";
        bar.style.background = "red";
        text.innerHTML = "Strength: Weak";
    }
    else {
        bar.style.width = "40%";
        bar.style.background = "red";
        text.innerHTML = "Strength: Invalid Pattern";
    }
});
