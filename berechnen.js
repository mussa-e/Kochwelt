



function berechneZutaten() {
    let portionen = document.querySelector('.personen').value;

    // Prüfen, ob eine Zahl >= 1 eingegeben wurde
    if (!portionen || isNaN(portionen) || portionen < 1 || portionen > 20) {
        zeigePopup("Bitte eine gültige Zahl zwischen 1 und 20 eingeben.");
        return;
    }

    document.querySelectorAll('.zutaten-menge').forEach(menge => {
        let original = menge.dataset.original || (menge.dataset.original = menge.textContent);
        if (!isNaN(original)) {
            let wert = original * portionen;
            menge.textContent = parseFloat(wert.toFixed(2)).toString();
        }
    });
}

function zeigePopup(nachricht) {
    document.getElementById("popup-text").textContent = nachricht;
    document.getElementById("popup-overlay").style.display = "flex";
}

function schließePopup() {
    document.getElementById("popup-overlay").style.display = "none";
}
