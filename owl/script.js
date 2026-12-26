// Owl Carousel başlatılıyor ve ayarları yapılıyor
$('.owl-carousel').owlCarousel({
    loop: true,       // Sonsuz döngü aktif
    margin: 10,       // Öğeler arası boşluk (px)
    nav: true,        // Navigasyon oklarını göster
    responsive: {     // Ekran genişliğine göre gösterilecek öğe sayısı
        0: {
            items: 1 // 0px ve üzeri: 1 öğe göster
        },
        600: {
            items: 3 // 600px ve üzeri: 3 öğe göster
        },
        1000: {
            items: 5 // 1000px ve üzeri: 5 öğe göster
        }
    }
});
