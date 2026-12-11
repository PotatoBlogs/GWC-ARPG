/* We need functions which will add actions
 * We need functions which will adjust health
 * We need functions which will change visuals
 * - Room Images
 * - Enemy Images
 * - Health Values
 *
*/

let health = 100;
let enemyHealth = 100;

function stickAttack(){
    enemyHealth -= 5;
    document.getElementById("enemyhp").textContent = enemyHealth;
}

function search() {
    document.getElementById("inventory").innerHTML += "<button onclick='stickAttack()'>Stick</button>";
}

function setEnemy(image, health) {
    enemyHealth = health
    document.getElementById("enemyhp").textContent = enemyHealth;
    //document.getElementById("enemyimg").attr("src", image);
    // //this doesn't work rn
}

setEnemy("ARPG_BACKGROUNDS/jung.webp", 400);