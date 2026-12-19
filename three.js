
        const card = document.getElementById("card");

        const toggleButton =
            document.getElementById("toggleButton");

        const container =
            document.querySelector(".main-container");

        function toggleCard() {

            card.classList.toggle("open");

            const isOpen = card.classList.contains("open");

            container.classList.toggle("celebrating", isOpen);

            toggleButton.textContent =
                isOpen ? "Close Card" : "Open Card";

            toggleButton.setAttribute(
                "aria-expanded", isOpen
            );

        }

        card.addEventListener("click", toggleCard);

        toggleButton.addEventListener("click", toggleCard);


        const students = [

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


        students.forEach((student, index) => {

            const character = document.createElement("div");

            character.className = "student";

            character.addEventListener("animationend", (event) => {

                if (
                    event.target === character &&
                    event.animationName === "studentEntrance"
                ) {
                    character.classList.add("arrived");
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

            const group = student.gender === "boy"
                ? "leftStudents"
                : "rightStudents";

            document.getElementById(group)
                .appendChild(character);

        });

        const cheeringCrowd =
            document.querySelector(".cheering-crowd");

        const cardStage =
            document.querySelector(".card-stage");

        function fitEverything() {

            // Resize students to fit in one row.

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


            const spread = window.matchMedia(
                "(min-width: 761px)"
            ).matches ? 2 : 1;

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

        window.addEventListener("resize", fitEverything);

        if ("ResizeObserver" in window) {

            const layoutObserver =
                new ResizeObserver(fitEverything);

            layoutObserver.observe(cardStage);
            layoutObserver.observe(card);

        }


        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                cheeringCrowd.classList.add("crowd-enter");

            });

        });
