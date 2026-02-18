let cookie = document.getElementById('bigCookie');
let autoclicker;
let is_clicking = false;

let golden  = document.getElementById('goldenCookie');
let shimmer = document.getElementById('shimmers');


const style = document.createElement('style');
style.textContent = `
#autoclicker-contextmenu {
    position: absolute;
    width: 200px;
    padding: 5px;
    z-index: 100000;

    color: black;
    background-color: #fafafa;
    border: solid brown 2px;

    font-weight: 550;
}

#autoclicker-contextmenu button:enabled:hover {
    color: rgb(61, 123, 255);
    background: transparent !important;
}
`;
document.head.appendChild(style);


let menu = document.createElement('div');
menu.style.display = 'none';
menu.id = 'autoclicker-contextmenu';
document.body.appendChild(menu);
document.addEventListener('click', function(e) {
    if (
        !menu.contains(e.target)
    ) {
        menu.style.display = 'none';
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


function menu_button(label, click_function) {
    let button = document.createElement('button');
    button.innerText = label;
    button.addEventListener('click', click_function);
    return button;
}

function br() {
    return document.createElement('br');
}

cookie.addEventListener('contextmenu', (e) => {
    if (is_clicking) {
        toggle_autoclicker();
    }

    let x = e.clientX;
    let y = e.clientY;

    menu.style.left = `${x}px`;
    menu.style.top  = `${y}px`;
    menu.style.display = 'block';
    menu.innerHTML = '';

    let autoclick_toggle_label = 'Enable AutoClicker';
    menu.appendChild(menu_button(
        autoclick_toggle_label, () => {
            toggle_autoclicker();
            menu.style.display = 'none';
        } 
    ));
    menu.appendChild(br());

    e.preventDefault()
});



function click_golden_cookies() {
    for (let i = 0; i < golden.children.length; i++) {
        console.log(golden.children[i].outerHTML);
        golden.children[i].click();
        console.log('clicked golden');
    }

    for (let i = 0; i < shimmer.children.length; i++) {
        console.log(shimmer.children[i].outerHTML);
        shimmer.children[i].click();
        console.log('clicked shimmer');
    }
}

setInterval(click_golden_cookies, 1000 * 10);