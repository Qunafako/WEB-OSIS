document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       SLIDER DOKUMENTASI
    ========================= */

    const slides = [

        [
            "Green School Movement",
            "Aksi nyata menjaga lingkungan sekolah.",
            "🌿",
            "👩🏻‍🌾"
        ],

        [
            "Student Creativity Day",
            "Mengembangkan kreativitas dan inovasi siswa.",
            "🎨",
            "✨"
        ],

        [
            "Class Meeting",
            "Mempererat kebersamaan dan sportivitas.",
            "🏆",
            "⚽"
        ],

        [
            "OSIS Sharing & Collaboration",
            "Wadah aspirasi dan komunikasi siswa.",
            "💬",
            "🤝"
        ],

        [
            "Leadership Development",
            "Mengembangkan kepemimpinan dan tanggung jawab.",
            "🎓",
            "🌟"
        ]

    ];

    let current = 0;

    const title =
        document.getElementById("slideTitle");

    const description =
        document.getElementById("slideDescription");

    const leftPhoto =
        document.getElementById("slidePhotoLeft");

    const rightPhoto =
        document.getElementById("slidePhotoRight");

    const count =
        document.getElementById("slideCount");

    const dots =
        document.getElementById("sliderDots");


    function renderSlide() {

        const slide = slides[current];

        title.textContent = slide[0];

        description.textContent = slide[1];

        leftPhoto.textContent = slide[2];

        rightPhoto.textContent = slide[3];

        count.textContent =
            `${String(current + 1).padStart(2, "0")} / 05`;

        dots.innerHTML = "";

        slides.forEach((_, i) => {

            const dot = document.createElement("button");

            dot.type = "button";

            dot.className =
                i === current ? "active" : "";

            dot.setAttribute(
                "aria-label",
                `Buka slide ${i + 1}`
            );

            dot.addEventListener("click", () => {

                current = i;

                renderSlide();

                restartTimer();

            });

            dots.appendChild(dot);

        });

    }


    function moveSlide(direction) {

        current =
            (current + direction + slides.length)
            % slides.length;

        renderSlide();

    }


    document
        .getElementById("prevSlide")
        .addEventListener("click", () => {

            moveSlide(-1);

            restartTimer();

        });


    document
        .getElementById("nextSlide")
        .addEventListener("click", () => {

            moveSlide(1);

            restartTimer();

        });


    let timer = setInterval(() => {

        moveSlide(1);

    }, 2000);


    function restartTimer() {

        clearInterval(timer);

        timer = setInterval(() => {

            moveSlide(1);

        }, 2000);

    }


    /* =========================
       20 THUMBNAIL BERJALAN
    ========================= */

    const track =
        document.getElementById("thumbnailTrack");

    const icons = [
        "📸", "🌱", "🏫", "🤝", "🎨",
        "📚", "✨", "🏆", "🎤", "🌍",
        "📷", "🧩", "🎯", "💡", "📝",
        "🎉", "🌳", "⚽", "🎓", "💙"
    ];

    // Duplikasi dua kali agar animasi looping mulus.

    [0, 1].forEach(() => {

        icons.forEach(icon => {

            const item = document.createElement("div");

            item.className = "thumbnail";

            item.textContent = icon;

            track.appendChild(item);

        });

    });


    /* =========================
       ANIMASI SCROLL
    ========================= */

    const observer = new IntersectionObserver(

        (entries, obs) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    obs.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    document
        .querySelectorAll(".reveal")
        .forEach(section => {

            observer.observe(section);

        });


    /* =========================
       MENU NAVIGASI HP
    ========================= */

    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.getElementById("navLinks");


    menuToggle.addEventListener("click", () => {

        const open =
            navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

    });


    navLinks
        .querySelectorAll("a")
        .forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });


    /* =========================
       ASPIRASI GOOGLE SHEETS
    ========================= */

    // GANTI DENGAN URL WEB APP GOOGLE APPS SCRIPT.

    const GOOGLE_SCRIPT_URL =
        "https://script.google.com/macros/s/AKfycbwaA1neLyw7X-bmVTeB-HrDg5eSzQ-5mNi7iPPygrYi_b9BgLzKVwmnVUNqxPpHnmAT6A/exec";


    const aspirationForm =
        document.getElementById("aspirationForm");

    const aspirationStatus =
        document.getElementById("aspStatus");

    const aspirationButton =
        document.getElementById("aspSubmit");


    aspirationForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();

            const name =
                document
                .getElementById("aspName")
                .value.trim();

            const category =
                document
                .getElementById("aspCategory")
                .value;

            const message =
                document
                .getElementById("aspMessage")
                .value.trim();

            const honeypot =
                document
                .getElementById("aspWebsite")
                .value.trim();


            // FILTER BOT SEDERHANA

            if (honeypot) {
                return;
            }


            // VALIDASI FORM

            if (!category || message.length < 5) {

                aspirationStatus.textContent =
                    "Pilih kategori dan tulis aspirasi minimal 5 karakter.";

                aspirationStatus.className =
                    "form-status error";

                return;

            }


            // PERIKSA URL GOOGLE APPS SCRIPT

            if (
                GOOGLE_SCRIPT_URL.startsWith("TEMPEL_")
            ) {

                aspirationStatus.textContent =
                    "URL Google Apps Script belum dipasang.";

                aspirationStatus.className =
                    "form-status error";

                return;

            }


            // BATAS PENGIRIMAN 30 DETIK PER BROWSER

            const lastSent = Number(
                localStorage.getItem(
                    "osisAspirationLastSent"
                ) || 0
            );


            if (Date.now() - lastSent < 30000) {

                aspirationStatus.textContent =
                    "Tunggu 30 detik sebelum mengirim aspirasi berikutnya.";

                aspirationStatus.className =
                    "form-status error";

                return;

            }


            aspirationButton.disabled = true;

            aspirationButton.textContent =
                "Mengirim...";

            aspirationStatus.textContent =
                "Sedang mengirim aspirasi...";

            aspirationStatus.className =
                "form-status";


            try {

                const body = new URLSearchParams({

                    nama: name || "Anonim",

                    kategori: category,

                    aspirasi: message,

                    website: ""

                });


                await fetch(

                    GOOGLE_SCRIPT_URL,

                    {
                        method: "POST",

                        mode: "no-cors",

                        body: body

                    }

                );


                localStorage.setItem(
                    "osisAspirationLastSent",
                    String(Date.now())
                );


                aspirationForm.reset();


                aspirationStatus.textContent =
                    "Permintaan aspirasi sudah dikirim. Terima kasih atas masukannya!";

                aspirationStatus.className =
                    "form-status success";


            } catch (error) {

                aspirationStatus.textContent =
                    "Pengiriman gagal. Periksa koneksi internet atau URL Apps Script.";

                aspirationStatus.className =
                    "form-status error";

            } finally {

                aspirationButton.disabled = false;

                aspirationButton.textContent =
                    "Kirim Aspirasi ↗";

            }

        }

    );


    // TAMPILKAN SLIDE PERTAMA

    renderSlide();

});