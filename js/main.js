/* =====================================
   SKILLS BARS
===================================== */

const skillsSection =
document.querySelector(".skills-section");

const aiFill =
document.querySelector(".ai-fill");

const psFill =
document.querySelector(".ps-fill");

if(skillsSection && aiFill && psFill){

    const skillsObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if(entry.isIntersecting){

                    aiFill.style.transition =
                    "height 2s ease";

                    psFill.style.transition =
                    "height 2s ease";

                    aiFill.style.height =
                    "70%";

                    psFill.style.height =
                    "50%";

                }

            });

        },

        {
            threshold:0.3
        }

    );

    skillsObserver.observe(
        skillsSection
    );

}


/* =====================================
   CUADROS TITILANTES
===================================== */

const grid =
document.querySelector(".grid-bg");

if(grid){

    for(let i = 0; i < 15; i++){

        const square =
        document.createElement("div");

        square.classList.add(
            "flash-square"
        );

        square.style.left =
        Math.random() * 100 + "%";

        square.style.top =
        Math.random() * 100 + "%";

        square.style.animationDelay =
        Math.random() * 10 + "s";

        grid.appendChild(square);

    }

}


/* =====================================
   CARRUSEL SUPERIOR
===================================== */

const verticalTrack =
document.querySelector(".vertical-track");

const verticalGroups =
document.querySelectorAll(".vertical-group");

const nextVertical =
document.querySelector(".next-vertical");

const prevVertical =
document.querySelector(".prev-vertical");

let verticalIndex = 0;

function updateVertical(){

    if(!verticalTrack) return;

    verticalTrack.style.transform =
    `translateX(-${verticalIndex * 100}%)`;

}

if(nextVertical && prevVertical){

    nextVertical.addEventListener(

        "click",

        () => {

            verticalIndex++;

            if(
                verticalIndex >=
                verticalGroups.length
            ){

                verticalIndex = 0;

            }

            updateVertical();

        }

    );

    prevVertical.addEventListener(

        "click",

        () => {

            verticalIndex--;

            if(verticalIndex < 0){

                verticalIndex =
                verticalGroups.length - 1;

            }

            updateVertical();

        }

    );

}


/* =====================================
   CARRUSEL INFERIOR
===================================== */

const horizontalTrack =
document.querySelector(".horizontal-track");

const horizontalGroups =
document.querySelectorAll(".horizontal-group");

const nextHorizontal =
document.querySelector(".next-horizontal");

const prevHorizontal =
document.querySelector(".prev-horizontal");

let horizontalIndex = 0;

function updateHorizontal(){

    if(!horizontalTrack) return;

    horizontalTrack.style.transform =
    `translateX(-${horizontalIndex * 100}%)`;

}

if(nextHorizontal && prevHorizontal){

    nextHorizontal.addEventListener(

        "click",

        () => {

            horizontalIndex++;

            if(
                horizontalIndex >=
                horizontalGroups.length
            ){

                horizontalIndex = 0;

            }

            updateHorizontal();

        }

    );

    prevHorizontal.addEventListener(

        "click",

        () => {

            horizontalIndex--;

            if(horizontalIndex < 0){

                horizontalIndex =
                horizontalGroups.length - 1;

            }

            updateHorizontal();

        }

    );

}


/* =====================================
   CONTACT + FOOTER REVEAL
===================================== */

const footerObserver =
new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add(
                    "show"
                );

            }

        });

    },

    {
        threshold:0.2
    }

);

document
.querySelectorAll(

    ".contact-card, .footer-card"

)
.forEach(el => {

    footerObserver.observe(el);

});


/* =====================================
   CORAZÓN
===================================== */

const heart =
document.querySelector(".heart-btn");

if(heart){

    heart.addEventListener(

        "click",

        () => {

            heart.classList.toggle(
                "active"
            );

            heart.innerHTML =

            heart.classList.contains(
                "active"
            )

            ? "♥"

            : "♡";

        }

    );

}