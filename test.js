let products = document.querySelectorAll('.product:not(.toggledOff)');
let total_cookies = Game.cookies;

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

    console.log(product.name, cps, price, cps_per_cookie);
}

console.log(most_effecient_cpc, most_effecient_dom_id, most_effecient_product);