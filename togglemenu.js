



function toggleMenu() {
    let box = document.getElementById("resp-menu-toggle");

    if (box.classList.contains("fade-in")) {
        // Menü wird gerade angezeigt – Fade-Out starten
        box.classList.remove("fade-in");
        box.classList.add("fade-out");

        // Nach der Animation auf display: none setzen
        setTimeout(() => {
            box.style.display = "none";
        }, 750); // entspricht der Dauer von fadeOut
    } else {
        // Menü einblenden
        box.style.display = "flex"; // damit es überhaupt sichtbar ist
        box.classList.remove("fade-out");
        box.classList.add("fade-in");
    }
}