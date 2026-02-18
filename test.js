let golden  = document.getElementById('goldenCookie');
let shimmer = document.getElementById('shimmers');

function click_golden_cookies() {
    for (let i = 0; i < golden.children.length; i++) {
        golden.children[i].click();
        console.log('clicked golden');
    }

    for (let i = 0; i < shimmer.children.length; i++) {
        shimmer.children[i].click();
        console.log('clicked shimmer');
    }
}

setInterval(click_golden_cookies, 1000 * 10);