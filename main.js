let cookie = document.getElementById('bigCookie');
let autoclicker;
let is_clicking = false;

window.addEventListener('message', (e) => {
    if (e.source !== window) return;
    if (e.data.type === 'FROM_PAGE') {
        console.log('Received object:', e.data.payload);
        game = e.data.payload;
    }
});

function start_autoclicker() {
    autoclicker = setInterval(function() {
        try {
            Game.lastClick -= 1000;
            cookie.click();
            is_clicking = true;
        } catch (err) {
            console.error('Stopping auto clicker');
            console.error(err);
            clearInterval(autoclicker);
            is_clicking = false;
        }
    }, 1);
}


function toggle_autoclicker() {
    if (is_clicking) {
        clearInterval(autoclicker);
        is_clicking = false;
    } else {
        start_autoclicker();
    }
}


cookie.addEventListener('contextmenu', (e) => {
    toggle_autoclicker();
    e.preventDefault()
});