/* =========================
   SURPRISE MODAL
========================= */

function openSurprise() {

    const modal =
        document.getElementById("modal");

    modal.classList.add("show");

    createHearts();

}


function closeSurprise() {

    const modal =
        document.getElementById("modal");

    modal.classList.remove("show");

}


/* =========================
   SHOW REPLY
========================= */

function showReply() {

    const form =
        document.getElementById("replyForm");

    const heart =
        document.getElementById("bigHeart");

    form.style.display = "block";

    heart.textContent = "💞";

}


/* =========================
   SEND REPLY
========================= */

function sendReply() {

    const message =
        document.getElementById("replyMessage").value;

    const sent =
        document.getElementById("sentMessage");


    if (message.trim() === "") {

        sent.innerHTML =
            "Please write something first 🥹💗";

        return;

    }


    sent.innerHTML =
        "Message sent! 💗 Thank you, Jeizel! ✨";

}


/* =========================
   YES BUTTON
========================= */

function sayYes() {

    const answer =
        document.getElementById("answer");


    answer.innerHTML =
        "YAAAAY! 😭💗 You just made me the happiest person! 💕";


    createHeartExplosion();

}


/* =========================
   MAYBE BUTTON
========================= */

function sayMaybe() {

    const answer =
        document.getElementById("answer");


    answer.innerHTML =
        "That's okay 🥹💕 I'll patiently wait for your answer. ✨";

}


/* =========================
   SMALL HEARTS
========================= */

function createHearts() {

    const emojis = [
        "💗",
        "💕",
        "💖",
        "💓",
        "💘",
        "✨",
        "🌷"
    ];


    for (
        let i = 0;
        i < 20;
        i++
    ) {

        const heart =
            document.createElement("span");


        heart.textContent =
            emojis[
                Math.floor(
                    Math.random()
                    * emojis.length
                )
            ];


        heart.style.position =
            "fixed";


        heart.style.left =
            (50 +
            Math.random() * 30 -
            15) + "vw";


        heart.style.top =
            (50 +
            Math.random() * 20 -
            10) + "vh";


        heart.style.fontSize =
            (15 +
            Math.random() * 25) + "px";


        heart.style.zIndex =
            "200";


        heart.style.pointerEvents =
            "none";


        heart.style.transition =
            "all 1.8s ease-out";


        document.body.appendChild(
            heart
        );


        requestAnimationFrame(() => {

            heart.style.transform =

                `
                translate(
                    ${Math.random() * 300 - 150}px,
                    ${-180 - Math.random() * 250}px
                )

                rotate(
                    ${Math.random() * 360}deg
                )
                `;


            heart.style.opacity =
                "0";

        });


        setTimeout(() => {

            heart.remove();

        }, 1900);

    }

}


/* =========================
   BIG HEART EXPLOSION
========================= */

function createHeartExplosion() {

    const emojis = [
        "💗",
        "💕",
        "💖",
        "💘",
        "💓",
        "💞",
        "✨",
        "🥹"
    ];


    for (
        let i = 0;
        i < 40;
        i++
    ) {

        const heart =
            document.createElement("span");


        heart.textContent =
            emojis[
                Math.floor(
                    Math.random()
                    * emojis.length
                )
            ];


        heart.style.position =
            "fixed";


        heart.style.left =
            "50vw";


        heart.style.top =
            "60vh";


        heart.style.fontSize =
            (15 +
            Math.random() * 30) + "px";


        heart.style.zIndex =
            "9999";


        heart.style.pointerEvents =
            "none";


        heart.style.transition =
            "all 2s ease-out";


        document.body.appendChild(
            heart
        );


        requestAnimationFrame(() => {

            heart.style.transform =

                `
                translate(
                    ${Math.random() * 700 - 350}px,
                    ${Math.random() * -600 - 100}px
                )

                rotate(
                    ${Math.random() * 720}deg
                )
                `;


            heart.style.opacity =
                "0";

        });


        setTimeout(() => {

            heart.remove();

        }, 2000);

    }

}


/* =========================
   CLOSE MODAL
========================= */

window.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById("modal");


        if (
            event.target === modal
        ) {

            closeSurprise();

        }

    }
);