function showTrailer(btn) {

    const container = btn.parentElement.querySelector('.video');
    

    container.style.display = 'block';
    btn.style.display = 'none';
}

function hideTrailer(cancelBtn) {

    const container = cancelBtn.parentElement;
    

    const parent = container.parentElement;
    

    const watchBtn = parent.querySelector('.btn_1');
    

    container.style.display = 'none';
    watchBtn.style.display = 'block'; 


    const iframe = container.querySelector('iframe');
    const currentSrc = iframe.src;
    iframe.src = '';
    iframe.src = currentSrc;
}