const card = document.getElementById("card");

const toggleButton =
    document.getElementById("toggleButton");

const container =
    document.querySelector(".main-container");


/* ==============================
         MOBILE LEFT PAGE
============================== */

// Create a separate left page for phones.
// This prevents the card from showing reversed text.

const phoneBack = card.querySelector(".cover .back")
    .cloneNode(true);

phoneBack.classList.add("phone-back");

card.appendChild(phoneBack);


/* ==============================
       CONTROL WAVING SPEED
============================== */

function updateStudentWaving(character) {

    if (!character.classList.contains("arrived")) {
        return;
    }

    const isOpen = card.classList.contains("open");

    character.querySelector(".kid-arm.left")
        .style.animationDuration =
            isOpen ? "0.55s" : "0.95s";

    character.querySelector(".kid-arm.right")
        .style.animationDuration =
            isOpen ? "0.65s" : "1.1s";

}


/* ==============================
       OPEN AND CLOSE CARD
============================== */

function toggleCard() {

    card.classList.toggle("open");

    const isOpen = card.classList.contains("open");

    container.classList.toggle("celebrating", isOpen);

    toggleButton.textContent =
        isOpen ? "Close Card" : "Open Card";

    toggleButton.setAttribute(
        "aria-expanded", String(isOpen)
    );

    // Update student waving speed.

    container.querySelectorAll(".student.arrived")
        .forEach(updateStudentWaving);

    // Automatically resize the card.

    fitEverything();

}

card.addEventListener("click", toggleCard);

toggleButton.addEventListener("click", toggleCard);


/* ==============================
          ELEVEN STUDENTS
============================== */

const students = [

    /* FIVE BOYS */

    {
        gender: "boy",
        skin: "#d7a17f",
        hair: "#3d302b",
        shirt: "#8fb5a0",
        pants: "#626c86",
        style: "fringe"
    },

    {
        gender: "boy",
        skin: "#b77f5f",
        hair: "#302722",
        shirt: "#d995a0",
        pants: "#726983",
        style: "curly"
    },

    {
        gender: "boy",
        skin: "#efbb95",
        hair: "#63473a",
        shirt: "#e4b879",
        pants: "#607a85",
        style: "sidepart"
    },

    {
        gender: "boy",
        skin: "#c58d6b",
        hair: "#362c29",
        shirt: "#8da9cf",
        pants: "#61596d",
        style: "fringe"
    },

    {
        gender: "boy",
        skin: "#e0ac89",
        hair: "#4d352d",
        shirt: "#b59ac9",
        pants: "#687084",
        style: "curly"
    },

    /* SIX GIRLS */

    {
        gender: "girl",
        skin: "#bf8767",
        hair: "#302a25",
        shirt: "#e5b178",
        pants: "#657789",
        style: "pigtails"
    },

    {
        gender: "girl",
        skin: "#f0bd9a",
        hair: "#614638",
        shirt: "#91b9b5",
        pants: "#7a6c85",
        style: "ponytail"
    },

    {
        gender: "girl",
        skin: "#9d6b51",
        hair: "#2e2725",
        shirt: "#d68c88",
        pants: "#72789c",
        style: "bob"
    },

    {
        gender: "girl",
        skin: "#d9a17b",
        hair: "#4c3730",
        shirt: "#a8b883",
        pants: "#657786",
        style: "pigtails"
    },

    {
        gender: "girl",
        skin: "#e5b38e",
        hair: "#543d33",
        shirt: "#9da9d3",
        pants: "#7a6a75",
        style: "bob"
    },

    {
        gender: "girl",
        skin: "#c08b68",
        hair: "#352b28",
        shirt: "#d3a1bc",
        pants: "#5c7785",
        style: "ponytail"
    }

];


/* ==============================
       GENERATE CHARACTERS
============================== */

students.forEach((student, index) => {

    const character = document.createElement("div");

    character.className = "student";

    // Detect when a student finishes walking.

    character.addEventListener("animationend", (event) => {

        if (
            event.target === character &&
            event.animationName === "studentEntrance"
        ) {

            character.classList.add("arrived");

            updateStudentWaving(character);

        }

    });

    character.innerHTML = `

        <div class="kid"

            data-hair="${student.style}"

            data-gender="${student.gender}"

            style="
                --skin: ${student.skin};
                --hair: ${student.hair};
                --shirt: ${student.shirt};
                --pants: ${student.pants};
                --delay: -${index * 0.23}s;
            "

        >

            <div class="kid-leg left"></div>

            <div class="kid-leg right"></div>

            <div class="kid-arm left"></div>

            <div class="kid-arm right"></div>

            <div class="kid-neck"></div>

            <div class="kid-shirt"></div>

            <div class="kid-head">

                <div class="kid-hair"></div>

                <div class="kid-clip"></div>

                <div class="kid-eyes"></div>

                <div class="kid-cheeks"></div>

                <div class="kid-smile"></div>

            </div>

        </div>

    `;

    // Boys enter from the left.
    // Girls enter from the right.

    const group = student.gender === "boy"
        ? "leftStudents"
        : "rightStudents";

    document.getElementById(group)
        .appendChild(character);

});


/* ==============================
       MOBILE DEVICE DETECTION
============================== */

const cheeringCrowd =
    document.querySelector(".cheering-crowd");

const cardStage =
    document.querySelector(".card-stage");


// Detect mobile devices and touchscreens.

const singlePageQuery = window.matchMedia(
    "(max-width: 760px), (hover: none) and (pointer: coarse)"
);


// Detect touch input even in Desktop Site.

let touchInputUsed = false;


function useSinglePageCard() {

    return singlePageQuery.matches || touchInputUsed;

}


/* ==============================
        AUTOMATIC SCREEN FIT
============================== */

function fitEverything() {

    // Detect the current device mode.

    const singlePage = useSinglePageCard();

    container.classList.toggle(
        "single-page-card", singlePage
    );


    // Keep all 11 students in a single row.

    const kidScale = Math.max(

        0.07,

        Math.min(
            0.95,
            (cheeringCrowd.clientWidth - 12) / (11 * 88),
            (window.innerHeight * 0.18) / 145
        )

    );

    cheeringCrowd.style.setProperty(
        "--kid-scale",
        kidScale.toFixed(4)
    );


    /* ==============================
           FULL CARD VIEW FIX
    ============================== */

    // One page when closed on phone.
    // Two pages when opened on phone.
    // Desktop always reserves space for two pages.

    const spread = singlePage
        ? (card.classList.contains("open") ? 2 : 1)
        : 2;


    const cardWidth = card.offsetWidth;

    const cardHeight = card.offsetHeight;


    if (cardWidth && cardHeight) {

        const cardScale = Math.max(

            0.03,

            Math.min(
                1,
                (cardStage.clientHeight - 8) / cardHeight,
                (cardStage.clientWidth - 8) /
                (cardWidth * spread)
            )

        );

        cardStage.style.setProperty(
            "--card-scale",
            cardScale.toFixed(4)
        );

    }

}

fitEverything();

window.addEventListener(
    "resize", fitEverything
);

window.addEventListener(
    "orientationchange", fitEverything
);


/* ==============================
       SCREEN MODE CHANGES
============================== */

if (singlePageQuery.addEventListener) {

    singlePageQuery.addEventListener(
        "change", fitEverything
    );

} else if (singlePageQuery.addListener) {

    singlePageQuery.addListener(fitEverything);

}


/* ==============================
       TOUCHSCREEN FALLBACK
============================== */

function activateTouchMode() {

    if (!touchInputUsed) {

        touchInputUsed = true;

        fitEverything();

    }

}

document.addEventListener("pointerdown", (event) => {

    if (event.pointerType === "touch") {

        activateTouchMode();

    }

}, {
    capture: true,
    passive: true
});


// Support older touchscreen browsers.

if (!("PointerEvent" in window)) {

    document.addEventListener(
        "touchstart",
        activateTouchMode,
        {
            capture: true,
            passive: true
        }
    );

}


/* ==============================
       RESPONSIVE OBSERVER
============================== */

if ("ResizeObserver" in window) {

    const layoutObserver =
        new ResizeObserver(fitEverything);

    layoutObserver.observe(cardStage);

    layoutObserver.observe(card);

}


/* ==============================
        START WALKING
============================== */

requestAnimationFrame(() => {

    requestAnimationFrame(() => {

        cheeringCrowd.classList.add("crowd-enter");

    });

});