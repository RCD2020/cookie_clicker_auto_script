let cookie = document.getElementById('bigCookie');
let autoclicker;
let is_clicking = false;
let autobuyer;
let is_autobuying = false;

let golden  = document.getElementById('goldenCookie');
let shimmer = document.getElementById('shimmers');

const PREVENT_AUTOBUY = [
    69
];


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


function autobuy() {
    let upgrades = document.getElementsByClassName('upgrade');
    let total_cookies = Game.cookies;

    for (let i = 0; i < upgrades.length; i++) {
        let upgrade_id = Number(upgrades[i].getAttribute('data-id'));
        let upgrade    = Game.UpgradesById[upgrade_id];
        let price      = upgrade.getPrice();

        if (price < total_cookies && !(PREVENT_AUTOBUY.includes(upgrade_id))) {
            upgrades[i].click();
            total_cookies = Game.cookies;
        }
    }

    let products = document.querySelectorAll('.product:not(.toggledOff)');
    total_cookies = Game.cookies;

    let unlocked_most_expensive = 0;
    let unlocked_most_exp_id;
    let most_effecient_dom_id;
    let most_effecient_product;
    let most_effecient_cpc;

    for (let i = 0; i < products.length; i++) {
        let product_id = Number(products[i].id.slice(7));
        let product    = Game.ObjectsById[product_id];

        let cps;
        if (product.amount) {
            cps = product.storedTotalCps / product.amount;

            if (product.price > unlocked_most_expensive) {
                unlocked_most_expensive = product.price;
                unlocked_most_exp_id    = product_id;
            }
        } else {
            cps = product.baseCps;
        }
        cps *= Game.globalCpsMult;

        let price = product.price;
        let cps_per_cookie = cps / price;

        if (!most_effecient_cpc || cps_per_cookie > most_effecient_cpc) {
            most_effecient_cpc = cps_per_cookie;
            most_effecient_dom_id = i;
            most_effecient_product = product;
        }

        // console.log(product.name, cps, price, cps_per_cookie);
    }

    // console.log(most_effecient_cpc, most_effecient_dom_id, most_effecient_product);

    if (total_cookies >= most_effecient_product.price) {
        products[most_effecient_dom_id].click();
        // console.log('Bought a ' + most_effecient_product.name);
    }
}


function toggle_autobuyer() {
    if (is_autobuying) {
        clearInterval(autobuyer);
        is_autobuying = false;
    } else {
        autobuyer = setInterval(autobuy, 1000);
        is_autobuying = true;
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
    menu.appendChild(menu_button(
        'Toggle Autobuyer', () => {
            toggle_autobuyer();
            menu.style.display = 'none';
        }
    ));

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