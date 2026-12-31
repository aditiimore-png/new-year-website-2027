
/* =====================================
   1. COUNTDOWN PAGE
===================================== */

let countdownInterval;

function startCountdown() {

    document.getElementById("invite").style.display = "none";

    let countdown = document.getElementById("countdown");
    countdown.style.display = "flex";

    let time = 10;

    countdown.innerHTML = `
        <h1>GET READY FOR 2027! 🎉</h1>
        <h2 id="timer">${time}</h2>
        <p>Get ready for another year of unlimited bakchodi, stupid jokes and unforgettable memories aani khup sare vadan!</p>
				`;
    

    clearInterval(countdownInterval);

    countdownInterval = setInterval(function () {

        time--;

        if (time > 0) {
            document.getElementById("timer").innerText = time;
        } else {
            clearInterval(countdownInterval);
            showPage3();
        }

    }, 1000);
}


/* =====================================
   2. HIDE ALL PAGES
===================================== */

function hideAllPages() {

    document.getElementById("invite").style.display = "none";
    document.getElementById("countdown").style.display = "none";
    document.getElementById("page3").style.display = "none";
    document.getElementById("page4").style.display = "none";
    document.getElementById("page5").style.display = "none";

}


/* =====================================
   3. PAGE 3 - NEW YEAR GREETING
===================================== */

function showPage3() {

    hideAllPages();

    document.getElementById("page3").style.display = "flex";

}


/* =====================================
   4. PAGE 4 - PHOTO GALLERY
===================================== */

let currentPhoto = 0;

const photos = [

    {
        image: "/images/images/piyush.png",
        caption: "Every adventure starts with his plan… whether it actually happens is another story! 😂"
    },

    {
        image: "/images/images/harsh.jpeg",
        caption: "Born to roast, forced to behave. Nobody is safe when this guy is online! 🤡"
    },

    {
        image: "/images/images/ankush.jpeg",
        caption: "Living behind the camera, capturing everyone's embarrassing moments! 🤣"
    },

    {
        image: "/images/images/yash.png",
        caption: "His social network is bigger than our entire friend circle. Girls' conversations never go out of his schedule! 😂"
    },

    {
        image: "/images/images/krushna.png",
        caption: "Respect for everyone, savage final replies and unlimited love for food. A gentleman with a extra food-delivery mindset! 😂"
    },

    {
        image: "/images/images/mrunmayee.png",
        caption: "Eat, sleep, repeat… loves everyone in the group, but disturbing her sleep is strictly prohibited! 😂❤️"
    },

    {
        image: "/images/images/rohit.jpeg",
        caption: "Experience level: Maximum. Age level: Senior. Madness level: Still competing with juniors! 🤣"
    },

    {
        image: "/images/images/pranay.png",
        caption: "Available for friendship, but only between office hours and according to his work schedule! 😭"
    }

];


// Display ONLY one photo and one caption

function showPhoto() {

    const imageElement = document.getElementById("memoryImage");
    const captionElement = document.getElementById("photoCaption");

    imageElement.src = photos[currentPhoto].image;

    imageElement.alt = "Friend photo";

    captionElement.textContent = photos[currentPhoto].caption;

}


// Open gallery

function showPage4() {

    hideAllPages();

    document.getElementById("page4").style.display = "flex";

    currentPhoto = 0;

    showPhoto();

}


// Next photo

function nextPhoto() {

    currentPhoto++;

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    showPhoto();

}


// Previous photo

function previousPhoto() {

    currentPhoto--;

    if (currentPhoto < 0) {
        currentPhoto = photos.length - 1;
    }

    showPhoto();

}


/* =====================================
   5. PAGE 5 - FOUR BALLOON WISHES
===================================== */

function showPage5() {

    hideAllPages();

    document.getElementById("page5").style.display = "flex";

}


const wishes = [

	    "May our group never run out of gossip!😂" ,
	 	"May everyone get success, happiness and unlimited food from krushnaa!🍕",
	 	"May our friendship survive all the fights and roasting!🤣",
	 	"May we create even crazier memories together!❤️"
];

let poppedBalloons = [false, false, false, false];



function popBalloon(index) {
	

    if (poppedBalloons[index]) {
        return;
    }

    poppedBalloons[index] = true;

    let balloons = document.querySelectorAll(".balloon");

    balloons[index].innerText = "💥";
    balloons[index].disabled = true;

    document.getElementById("wishMessage").innerText =
        wishes[index];

    let allPopped = poppedBalloons.every(function(value) {
        return value === true;
    });

    if (allPopped) {

        document.getElementById("celebration").innerHTML = `
            <h2>Happy New Year Guysss...🫶</h2>

            <p>
                May this year be the most beautiful chapter of your life!
            </p>

            <img
                src="/images/images/siddhi.jpeg"
                alt="Our special New Year memory"
                class="final-surprise-image"
            >

            <h3>माझी Website काय बघतो सिद्धी ची जाउन बघ ना 😂</h3>
        `;
    }
}
