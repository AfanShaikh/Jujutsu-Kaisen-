const endingCards = document.querySelectorAll('.ending-card');

endingCards.forEach(card => {
    const audio = card.querySelector('.audio-track');
    const playBtn = card.querySelector('.custom-play-btn');

    playBtn.addEventListener('click', () => {

        if (audio.paused) {
            pauseAllOtherTracks();
            audio.play();
            playBtn.textContent = '⏸';
            card.classList.add('is-playing'); 
            
        } else {
            audio.pause();
            playBtn.textContent = '▶';
            card.classList.remove('is-playing');
        }
    });
});

function pauseAllOtherTracks() {
    const allAudios = document.querySelectorAll('.audio-track');
    const allButtons = document.querySelectorAll('.custom-play-btn');
    const allCards = document.querySelectorAll('.ending-card');

    allAudios.forEach(track => track.pause());
    allButtons.forEach(btn => btn.textContent = '▶');
    allCards.forEach(card => card.classList.remove('is-playing'));
}