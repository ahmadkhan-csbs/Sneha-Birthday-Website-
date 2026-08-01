// ==========================================
// ELEMENTS
// ==========================================

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseSection = document.getElementById("surpriseSection");

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let musicPlaying = false;


// ==========================================
// SHOW SURPRISE
// ==========================================

function showSurprise(){

    surpriseSection.classList.remove("hidden");

    surpriseSection.classList.add("show");

    surpriseSection.scrollIntoView({

        behavior:"smooth"

    });

}


// ==========================================
// BUTTON CLICK
// ==========================================

surpriseBtn.addEventListener("click",()=>{

    showSurprise();

    surpriseBtn.innerHTML="❤️ Forever Mine ❤️";

    surpriseBtn.style.transform="scale(.95)";

    setTimeout(()=>{

        surpriseBtn.style.transform="scale(1)";

    },150);

});


// ==========================================
// MUSIC
// ==========================================

function playMusic(){

    bgMusic.play();

    musicPlaying=true;

    musicBtn.innerHTML="⏸";

}

function pauseMusic(){

    bgMusic.pause();

    musicPlaying=false;

    musicBtn.innerHTML="🎵";

}

musicBtn.addEventListener("click",()=>{

    if(musicPlaying){

        pauseMusic();

    }

    else{

        playMusic();

    }

});


// ==========================================
// OPTIONAL
// AUTO PLAY AFTER BUTTON
// ==========================================

surpriseBtn.addEventListener("click",()=>{

    if(!musicPlaying){

        playMusic();

    }

});


// ==========================================
// BUTTON GLOW EFFECT
// ==========================================

setInterval(()=>{

    surpriseBtn.animate(

        [

            {

                transform:"scale(1)"

            },

            {

                transform:"scale(1.05)"

            },

            {

                transform:"scale(1)"

            }

        ],

        {

            duration:1800

        }

    );

},2000);


// ==========================================
// AGE
// ==========================================

function calculateAge(){

    const birth=new Date("2006-08-02");

    const today=new Date();

    let age=today.getFullYear()-birth.getFullYear();

    const month=today.getMonth()-birth.getMonth();

    if(

        month<0 ||

        (

            month===0 &&

            today.getDate()<birth.getDate()

        )

    ){

        age--;

    }

    return age;

}

console.log("Age :",calculateAge());


// ==========================================
// PAGE LOADED
// ==========================================

window.addEventListener("load",()=>{

    console.log("Forever Mine Loaded ❤️");

});

// ==========================================
// HEART EXPLOSION
// ==========================================

function createHeartExplosion() {

    for (let i = 0; i < 120; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.className = "heart";

        heart.style.position = "fixed";

        heart.style.left = "50%";

        heart.style.top = "50%";

        heart.style.fontSize = (18 + Math.random() * 22) + "px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "99999";

        const x = (Math.random() - 0.5) * 1200;
        const y = (Math.random() - 0.5) * 1200;

        heart.style.setProperty("--x", x + "px");
        heart.style.setProperty("--y", y + "px");

        document.body.appendChild(heart);

        heart.animate([
            {
                transform: "translate(0,0) scale(0.2)",
                opacity: 1
            },
            {
                transform: `translate(${x}px,${y}px) scale(1.8)`,
                opacity: 0
            }
        ], {
            duration: 2200,
            easing: "ease-out"
        });

        setTimeout(() => {

            heart.remove();

        }, 2200);

    }

}



// ==========================================
// FLOATING HEARTS
// ==========================================

function floatingHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.bottom = "-50px";

    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    heart.animate([

        {

            transform: "translateY(0) rotate(0deg)",

            opacity: 1

        },

        {

            transform: `translateY(-${window.innerHeight+200}px) rotate(${Math.random()*720}deg)`,

            opacity: 0

        }

    ], {

        duration: 5000 + Math.random() * 3000,

        easing: "linear"

    });

    setTimeout(() => {

        heart.remove();

    }, 8000);

}



// ==========================================
// HEART RAIN
// ==========================================

function startHeartRain(){

    setInterval(()=>{

        floatingHeart();

    },180);

}



// ==========================================
// SPARKLES
// ==========================================

function sparkleBurst(){

    for(let i=0;i<80;i++){

        const sparkle=document.createElement("div");

        sparkle.innerHTML="✨";

        sparkle.style.position="fixed";

        sparkle.style.left=Math.random()*window.innerWidth+"px";

        sparkle.style.top=Math.random()*window.innerHeight+"px";

        sparkle.style.fontSize=(10+Math.random()*20)+"px";

        sparkle.style.pointerEvents="none";

        sparkle.style.zIndex="9999";

        document.body.appendChild(sparkle);

        sparkle.animate([

            {

                opacity:1,

                transform:"scale(.2)"

            },

            {

                opacity:0,

                transform:"scale(2)"

            }

        ],{

            duration:1800

        });

        setTimeout(()=>{

            sparkle.remove();

        },1800);

    }

}



// ==========================================
// ROSE PETALS
// ==========================================

function createRosePetal(){

    const petal=document.createElement("div");

    petal.innerHTML="🌹";

    petal.style.position="fixed";

    petal.style.left=Math.random()*window.innerWidth+"px";

    petal.style.top="-50px";

    petal.style.fontSize=(18+Math.random()*15)+"px";

    petal.style.pointerEvents="none";

    petal.style.zIndex="9999";

    document.body.appendChild(petal);

    petal.animate([

        {

            transform:"translateY(0) rotate(0deg)",

            opacity:1

        },

        {

            transform:`translate(${Math.random()*200-100}px,${window.innerHeight+150}px) rotate(720deg)`,

            opacity:0

        }

    ],{

        duration:6000,

        easing:"linear"

    });

    setTimeout(()=>{

        petal.remove();

    },6000);

}



// ==========================================
// START ROSE RAIN
// ==========================================

function startRoseRain(){

    setInterval(()=>{

        createRosePetal();

    },350);

}



// ==========================================
// BUTTON CLICK MAGIC
// ==========================================

surpriseBtn.addEventListener("click",()=>{

    createHeartExplosion();

    sparkleBurst();

    startHeartRain();

    startRoseRain();

});

// ================= MUSIC =================

const music = document.getElementById("bgMusic");

let isPlaying = false;

// Music Button
musicBtn.addEventListener("click", () => {

    if (isPlaying) {

        music.pause();
        musicBtn.innerHTML = "🎵";
        musicBtn.classList.remove("playing");

    } else {

        music.play();
        musicBtn.innerHTML = "⏸";
        musicBtn.classList.add("playing");

    }

    isPlaying = !isPlaying;

});

// Surprise Button
surpriseBtn.addEventListener("click", () => {

    // Music Start
    if (!isPlaying) {

        music.play();
        musicBtn.innerHTML = "⏸";
        musicBtn.classList.add("playing");
        isPlaying = true;

    }

    // Show Surprise
    document.getElementById("surpriseSection").classList.remove("hidden");
    document.getElementById("surpriseSection").scrollIntoView({
        behavior: "smooth"
    });

});
// ================= Surprise Button =================


surpriseBtn.addEventListener("click", () => {

    if (!isPlaying) {

        music.play();

        musicBtn.innerHTML = "⏸";

        musicBtn.classList.add("playing");

        isPlaying = true;

    }

});