// ================= VALENTINE SYSTEM =================

const box = document.getElementById("valentineBox");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const flowers = document.getElementById("flowers");

// show popup once
if (box && !localStorage.getItem("valentineAnswered")){
    setTimeout(() => {
        box.style.display = "flex";
    }, 1000);
}

// NO BUTTON RUNS AWAY 😂
if(noBtn){
    noBtn.addEventListener("mouseover", () => {
        const x = Math.random()*300 - 150;
        const y = Math.random()*200 - 100;
        noBtn.style.transform = `translate(${x}px,${y}px)`;
    });
}

// YES CLICK
if(yesBtn){
    yesBtn.addEventListener("click", () => {

        // save answer (feedback system)
        localStorage.setItem("valentineAnswered","YES");

        box.innerHTML = `
            <div class="valentine-card">
                <h2>YAYYYYY 💕</h2>
                <p>You just made me the happiest person alive 🌹</p>
                <h3>I love you ❤️</h3>
            </div>
        `;

        launchFlowers();
    });
}

// FLOWERS ANIMATION
function launchFlowers(){
    const emojis = ["🌸","🌹","🌺","🌷","💮"];

    for(let i=0;i<40;i++){
        const flower = document.createElement("div");
        flower.className="flower";
        flower.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

        flower.style.left=Math.random()*100+"vw";
        flower.style.animationDuration=3+Math.random()*3+"s";

        document.body.appendChild(flower);

        setTimeout(()=>flower.remove(),6000);
    }
}
