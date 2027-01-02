const form = document.querySelector("#registerForm")

var mass = [];

form.addEventListener("submit", (event)=>{
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (confirmPassword !== password) {
        alert("Паролі не співпадають");
        return;
    }

    if (password.length < 8) {
        alert("Пароль повинен містити не менше 8 символів");
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password
    }

    mass.push(newUser);

    console.log(name, email)

    alert("Реєстрація успішна!")

    form.reset();
})