let upgrades = document.getElementsByClassName('upgrade');
let total_cookies = Game.cookies;

for (let i = 0; i < upgrades.length; i++) {
    let upgrade_id = Number(upgrades[i].getAttribute('data-id'));
    let upgrade    = Game.UpgradesById[upgrade_id];
    let price      = upgrade.getPrice();

    if (price < total_cookies) {
        upgrades[i].click();
        total_cookies = Game.cookies;
    }
}