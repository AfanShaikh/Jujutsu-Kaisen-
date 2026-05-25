// 1. Grab all the opening cards on the page
const openingCards = document.querySelectorAll('.opening-card');

openingCards.forEach(card => {
    // Find the specific audio element and button inside THIS card
    const audio = card.querySelector('.audio-track');
    const playBtn = card.querySelector('.custom-play-btn');

    playBtn.addEventListener('click', () => {
        
        // Check if this specific audio is already playing
        if (audio.paused) {
            
            // OPTIONAL: Pause any other audio playing on the page first (Spotify style)
            pauseAllOtherTracks();
            
            // Play the audio and update the button look
            audio.play();
            playBtn.textContent = '⏸';
            card.classList.add('is-playing'); // Great for adding a CSS glow effect
            
        } else {
            // If it's already playing, pause it
            audio.pause();
            playBtn.textContent = '▶';
            card.classList.remove('is-playing');
        }
    });
});

// Helper function to stop other songs from playing at the same time
function pauseAllOtherTracks() {
    const allAudios = document.querySelectorAll('.audio-track');
    const allButtons = document.querySelectorAll('.custom-play-btn');
    const allCards = document.querySelectorAll('.opening-card');

    allAudios.forEach(track => track.pause());
    allButtons.forEach(btn => btn.textContent = '▶');
    allCards.forEach(card => card.classList.remove('is-playing'));
}