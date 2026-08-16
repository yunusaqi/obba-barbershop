// ==================================================
// ELEMENTS
// ==================================================

const bookButton =
    document.getElementById("bookButton");

const dateInput =
    document.getElementById("date");



// ==================================================
// PREVENT PAST BOOKING DATES
// ==================================================

const today = new Date();

const year =
    today.getFullYear();

const month =
    String(today.getMonth() + 1).padStart(2, "0");

const day =
    String(today.getDate()).padStart(2, "0");


dateInput.min =
    `${year}-${month}-${day}`;





// ==================================================
// INFINITE GALLERY
// ==================================================

const galleryTrack =
    document.querySelector(".gallery-track");

const prevBtn =
    document.querySelector(".prev-btn");

const nextBtn =
    document.querySelector(".next-btn");


const galleryImages = [

    "image/gallery1.jpg",

    "image/gallery2.jpg",

    "image/gallery3.jpg",

    "image/gallery4.jpg",

    "image/gallery5.jpg",

    "image/gallery6.jpg"

];


let startIndex = 0;



// ==================================================
// UPDATE GALLERY
// ==================================================

function updateGallery() {

    const visibleImages =
        galleryTrack.querySelectorAll("img");


    for (let i = 0; i < 3; i++) {

        const imageIndex =
            (startIndex + i) %
            galleryImages.length;


        visibleImages[i].src =
            galleryImages[imageIndex];

    }

}



// ==================================================
// NEXT IMAGE
// ==================================================

nextBtn.addEventListener(
    "click",
    function () {

        startIndex =
            (startIndex + 1) %
            galleryImages.length;


        updateGallery();

    }
);



// ==================================================
// PREVIOUS IMAGE
// ==================================================

prevBtn.addEventListener(
    "click",
    function () {

        startIndex =
            (
                startIndex
                - 1
                + galleryImages.length
            )
            %
            galleryImages.length;


        updateGallery();

    }
);



// START GALLERY

updateGallery();





// ==================================================
// BOOKING
// ==================================================

bookButton.addEventListener(
    "click",
    function () {


        // NAME

        const customerName =
            document
                .getElementById("customerName")
                .value
                .trim();


        // PHONE

        const customerPhone =
            document
                .getElementById("customerPhone")
                .value
                .trim();


        // SERVICE

        const service =
            document
                .getElementById("service")
                .value;


        // BARBER

        const barber =
            document
                .getElementById("barber")
                .value;


        // DATE

        const date =
            document
                .getElementById("date")
                .value;


        // TIME

        const time =
            document
                .getElementById("time")
                .value;



        // ==================================================
        // CHECK EMPTY FIELDS
        // ==================================================

        if (
            !customerName ||
            !customerPhone ||
            !service ||
            !barber ||
            !date ||
            !time
        ) {

            alert(
                "Please complete all booking details."
            );

            return;

        }



        // ==================================================
        // CHECK SUNDAY
        // ==================================================

        const selectedDate =
            new Date(
                date + "T00:00:00"
            );


        if (
            selectedDate.getDay() === 0
        ) {

            alert(
                "Sorry, Obba Barbershop is closed on Sundays."
            );

            return;

        }



        // ==================================================
        // FORMAT DATE
        // ==================================================

        const formattedDate =
            selectedDate.toLocaleDateString(
                "en-IE",
                {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric"
                }
            );



        // ==================================================
        // BARBERSHOP WHATSAPP NUMBER
        // CHANGE THIS LATER TO THE REAL NUMBER
        // ==================================================

        const phoneNumber =
            "353871234567";



        // ==================================================
        // WHATSAPP MESSAGE
        // ==================================================

        const message =
`Hi Obba Barbershop,

I would like to request an appointment.

Name: ${customerName}
Phone: ${customerPhone}
Service: ${service}
Barber: ${barber}
Date: ${formattedDate}
Time: ${time}

Please confirm if this appointment is available.

Thank you!`;



        // ==================================================
        // WHATSAPP URL
        // ==================================================

        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;



        // OPEN WHATSAPP

        window.open(
            whatsappURL,
            "_blank"
        );

    }
);





// ==================================================
// MOBILE MENU
// ==================================================

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");



// ==================================================
// OPEN / CLOSE MOBILE MENU
// ==================================================

menuToggle.addEventListener(
    "click",
    function () {

        navMenu.classList.toggle(
            "active"
        );


        if (
            navMenu.classList.contains("active")
        ) {

            menuToggle.textContent =
                "✕";


            menuToggle.setAttribute(
                "aria-label",
                "Close menu"
            );

        }

        else {

            menuToggle.textContent =
                "☰";


            menuToggle.setAttribute(
                "aria-label",
                "Open menu"
            );

        }

    }
);



// ==================================================
// CLOSE MENU AFTER CLICKING A LINK
// ==================================================

const navLinks =
    navMenu.querySelectorAll("a");


navLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                navMenu.classList.remove(
                    "active"
                );


                menuToggle.textContent =
                    "☰";


                menuToggle.setAttribute(
                    "aria-label",
                    "Open menu"
                );

            }
        );

    }
);