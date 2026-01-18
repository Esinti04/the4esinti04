document.addEventListener("DOMContentLoaded", function () {

    // SAATE GÖRE ARKA PLAN
    const saat = new Date().getHours();

    if (saat >= 6 && saat < 12) {
        document.body.style.background =
            "linear-gradient(120deg, #fdfbfb, #ebedee)";
    }
    else if (saat >= 12 && saat < 18) {
        document.body.style.background =
            "linear-gradient(120deg, #89f7fe, #66a6ff)";
    }
    else if (saat >= 18 && saat < 22) {
        document.body.style.background =
            "linear-gradient(120deg, #fbc2eb, #a6c1ee)";
    }
    else {
        document.body.style.background =
            "linear-gradient(120deg, #141E30, #243B55)";
    }

    // CANLI SAAT
    function saatiGuncelle() {
        const now = new Date();

        let saat = now.getHours();
        let dakika = now.getMinutes();
        let saniye = now.getSeconds();

        saat = saat < 10 ? "0" + saat : saat;
        dakika = dakika < 10 ? "0" + dakika : dakika;
        saniye = saniye < 10 ? "0" + saniye : saniye;

        document.getElementById("clock").innerText =
            saat + ":" + dakika + ":" + saniye;
    }

    setInterval(saatiGuncelle, 1000);
    saatiGuncelle();

});
