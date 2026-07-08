// ==========================
// Typing Effect
// ==========================

const text = "Front-End Developer";

const typingElement = document.querySelector(".hero-text h3");

let index = 0;


function typeEffect(){

    if(index < text.length){

        typingElement.textContent += text.charAt(index);

        index++;

        setTimeout(typeEffect,120);

    }

}


// پاک کردن متن اولیه
typingElement.textContent = "";


// شروع تایپ بعد از لود صفحه
window.addEventListener("load",()=>{

    typeEffect();

});



// ==========================
// Fade Animation
// ==========================

const heroText = document.querySelector(".hero-text");
const heroImage = document.querySelector(".hero-image");


window.addEventListener("load",()=>{


    heroText.style.opacity = "0";
    heroImage.style.opacity = "0";


    setTimeout(()=>{

        heroText.style.transition="1s";
        heroImage.style.transition="1s";


        heroText.style.opacity="1";
        heroImage.style.opacity="1";


    },300);


});



// ==========================
// Mouse Glow Effect
// ==========================




// ==========================
// Scroll Reveal Animation
// ==========================


const hiddenElements = document.querySelectorAll(
".about, .skills, .projects, .contact"
);


const observer = new IntersectionObserver((entries)=>{


entries.forEach((entry)=>{


if(entry.isIntersecting){

entry.target.classList.add("show");

}


});


});


hiddenElements.forEach((el)=>{


el.classList.add("hidden");

observer.observe(el);


});

// Mobile Menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// ==========================
// 3D Project Cards
// ==========================

// ==========================
// Animated Background
// ==========================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

for(let i=0;i<70;i++){

    particles.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,

        radius:Math.random()*3+1,

        dx:(Math.random()-0.5)*0.6,
        dy:(Math.random()-0.5)*0.6

    });

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);

        ctx.fillStyle="rgba(168,85,247,.8)";

        ctx.fill();

        p.x+=p.dx;
        p.y+=p.dy;

        if(p.x<0||p.x>canvas.width) p.dx*=-1;
        if(p.y<0||p.y>canvas.height) p.dy*=-1;

    });

    requestAnimationFrame(animate);

}

animate();

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

});

tsParticles.load("tsparticles", {

    background: {
        color: {
            value: "#080808"
        }
    },

    fpsLimit: 60,

    particles: {

        number: {
            value: 60
        },

        color: {
            value: "#a855f7"
        },

        links: {
            enable: true,
            color: "#a855f7",
            distance: 150,
            opacity: 0.3
        },

        move: {
            enable: true,
            speed: 1
        },

        size: {
            value: 3
        },

        opacity: {
            value: 0.5
        }

    },

    interactivity: {

        events: {

            onHover: {

                enable: true,

                mode: "grab"

            }

        },

        modes: {

            grab: {

                distance: 180,

                links: {

                    opacity: 0.8

                }

            }

        }

    }

});