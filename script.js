document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('playBtn');
    const infoBtn = document.getElementById('infoBtn');

    playBtn.addEventListener('click', () => {
        alert('Avvio della riproduzione in corso...');
    });

    infoBtn.addEventListener('click', () => {
        alert('Apertura della schermata con le informazioni dettagliate.');
    });
});