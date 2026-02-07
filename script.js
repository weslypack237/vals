// ======================================
// VALENTINE PROPOSAL SYSTEM
// ======================================

const box = document.getElementById("valentineBox");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// show popup once
if (box && !localStorage.getItem("valentineAnswered")) {
    setTimeout(function () {
        box.style.display = "flex";
    }, 1200);
}


// ================= NO BUTTON RUNS AWAY 😅 =================
if (noBtn) {
    noBtn.addEventListener("mouseover", function () {

        const x = Math.random() * 300 - 150;
        const y = Math.random() * 200 - 100;

        noBtn.style.transform = "translate(" + x + "px," + y + "px)";
    });

    // if she somehow clicks it 😂
    noBtn.addEventListener("click", function () {
        const msg = encodeURIComponent(
            "I tried pressing NO but the button refused 😭😂"
        );
        window.location.href = "https://wa.me/237652238804?text=" + msg;
    });
}


// ================= YES BUTTON =================
if (yesBtn) {
    yesBtn.addEventListener("click", function () {

        localStorage.setItem("valentineAnswered", "YES");

        // get time
        const now = new Date();
        const date = now.toLocaleDateString();
        const time = now.toLocaleTimeString();

        const message = encodeURIComponent(
            "Yessss ❤️ I accept to be your Valentine 🌹\n" +
            "I clicked it on: " + date + " at " + time
        );

        // flowers first
        launchFlowers();

        // open whatsapp after small delay
        setTimeout(function () {
            window.location.href =
                "https://wa.me/237652238804?text=" + message;
        }, 1200);

        // sweet message
        box.innerHTML =
            '<div class="valentine-card">' +
            '<h2>YAYYYY 💕</h2>' +
            '<p>You just made me the happiest person alive 🌹</p>' +
            '<h3>I love you ❤️</h3>' +
            "</div>";
    });
}



// ================= FLOWERS ANIMATION =================
function launchFlowers() {

    const emojis = ["🌸", "🌹", "🌺", "🌷", "💮"];

    for (let i = 0; i < 50; i++) {

        const flower = document.createElement("div");
        flower.className = "flower";
        flower.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.animationDuration = 3 + Math.random() * 3 + "s";

        document.body.appendChild(flower);

        setTimeout(function () {
            flower.remove();
        }, 6000);
    }
}
