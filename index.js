let homeScore = 0;
let guestScore = 0;

function updateUI() {
    document.getElementById("home-score").innerText = homeScore;
    document.getElementById("guest-score").innerText = guestScore;

    let homeTitle = document.getElementById("home-title");
    let guestTitle = document.getElementById("guest-title");

    // remove previous highlight
    homeTitle.classList.remove("active");
    guestTitle.classList.remove("active");

    // add highlight based on score
    if (homeScore > guestScore) {
        homeTitle.classList.add("active");
    } 
    else if (guestScore > homeScore) {
        guestTitle.classList.add("active");
    }
}

function addoneh() {
    homeScore += 1;
    updateUI();
}

function addtwoh() {
    homeScore += 2;
    updateUI();
}

function addthreeh() {
    homeScore += 3;
    updateUI();
}

function addoneg() {
    guestScore += 1;
    updateUI();
}

function addtwog() {
    guestScore += 2;
    updateUI();
}

function addthreeg() {
    guestScore += 3;
    updateUI();
}

function reset() {
    homeScore = 0;
    guestScore = 0;
    updateUI();
}