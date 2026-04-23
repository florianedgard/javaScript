function afficherDate() {
    const maintenant = new Date();

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const dateTexte = maintenant.toLocaleDateString('fr-FR', options);
    const heure = maintenant.toLocaleTimeString('fr-FR');

    document.getElementById("date").textContent =
        dateTexte + " – " + heure;
}

afficherDate();
setInterval(afficherDate, 1000);