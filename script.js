document.getElementById("prijava").addEventListener("submit", function(event) {
    event.preventDefault();

    let ime = document.getElementById("ime");
    let koda = document.getElementById("koda");
    let obvestilo = document.getElementById("obvestilo");

    if (ime.value.trim() === "" || koda.value === "") {
        obvestilo.textContent = "Please fill in all fields!";
    }
    else {
        obvestilo.textContent = "Incorrect account name or password.";
    }

    koda.value = "";
    if (!document.getElementById("checkbox").checked) {
        ime.value = "";
    }
});
