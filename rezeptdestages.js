const rezepte = [
    'brotchen.html',
    'rico.html',
    'detlef.html',
    'ferhat.html',
    'rico.html',
    'detlef.html',
    'ferhat.html'                  
];  // Eine Datei pro Wochentag

function ladeRezeptDesTages() {
    const heute = new Date().getDay(); // Gibt einen Wert von 0 (Sonntag) bis 6 (Samstag) zurück
    const rezeptDesTages = rezepte[heute];
    window.location.href = rezeptDesTages; 
}

window.onload = ladeRezeptDesTages;