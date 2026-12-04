window.addEventListener('load', function () {
    const kotak = document.querySelectorAll('.foto-kotak');
    const delayAntar = 120; // ubah ini untuk cepat/lambat

    kotak.forEach(function (el, index) {
        setTimeout(function () {
            el.classList.add('show');
        }, delayAntar * index);
    });

    // Setelah SEMUA foto selesai muncul, baru tampilkan teks
    const totalDelay = delayAntar * kotak.length + 700;
    setTimeout(function () {
        document.querySelector('.word').classList.add('teks-muncul');
        document.querySelector('.tgl').classList.add('teks-muncul');
    }, totalDelay);
});

