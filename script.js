// REGISTER
function registerUser() {
    var name = rname.value;
    var email = remail.value;
    var pass = rpass.value;
    var cpass = rcpass.value;

    if (!name || !email || !pass || !cpass) {
        alert("All fields required");
        return;
    }

    if (pass !== cpass) {
        alert("Passwords not matching");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", pass);

    alert("Registration successful");
    window.location.href = "login.html";
}

// LOGIN
function loginUser() {
    var email = lemail.value;
    var pass = lpass.value;

    if (
        email === localStorage.getItem("email") &&
        pass === localStorage.getItem("password")
    ) {
        window.location.href = "details.html";
    } else {
        alert("Invalid login");
    }
}

// SHOW USER
function showUser() {
    document.getElementById("username").innerText =
        localStorage.getItem("name");
}

// LOGOUT
function logout() {
    window.location.href = "login.html";
}
function finalRegister() {
    var event = document.getElementById("event").value;
    var slot = document.getElementById("slot").value;

    alert(
        "Registration Successful!\n\n" +
        "Selected Event: " + event + "\n" +
        "Selected Slot: " + slot
    );
}