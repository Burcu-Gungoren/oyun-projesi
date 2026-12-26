const dino = document.getElementById('dino') // Dino karakterini seçer
const cactus = document.getElementById('cactus') // Kaktüs engelini seçer
const cloud = document.getElementById('cloud') // Arka plan bulutunu seçer
const road = document.getElementById('road') // Yol görselini seçer
const score = document.getElementById('score') // Puan sayacını seçer
const first = document.getElementById('first') // İlk başlama mesajını seçer
const last = document.getElementById('last') // Oyun bitti mesajını seçer

let point = 0 // Başlangıç puanı

// Klavye tuşuna basıldığında çalışacak olay dinleyicisi
document.addEventListener('keydown', (e) => {
    // Eğer basılan tuş 'W' veya yukarı ok ise
    if (e.code == 'KeyW' || e.code == 'ArrowUp') {
        cactus.classList.add('cactusActive') // Kaktüs hareket etmeye başlar
        road.classList.add('roadActive') // Yol hareket etmeye başlar
        cloud.classList.add('roadActive') // Bulut hareket etmeye başlar (aynı sınıf kullanılıyor)

        first.style.display = 'none' // Başlangıç mesajı gizlenir
        last.style.display = 'none' // Oyun bitti mesajı gizlenir
        score.innerText = point // Ekrandaki puan gösterilir

        // Eğer dino zıplamıyorsa
        if (dino.className != 'dinoActive') {
            dino.classList.add('dinoActive') // Zıplama animasyonu başlatılır
            point += 20 // Puan artırılır
            score.innerText = point // Yeni puan ekranda gösterilir
            setTimeout(() => {
                dino.classList.remove('dinoActive') // 1 saniye sonra zıplama animasyonu durdurulur
            }, 1000)
        }
    }
})

// Her 10-20 milisaniyede bir çarpışma kontrolü yapılır
let control = setInterval(() => {
    let dinoBottom = parseInt(getComputedStyle(dino).bottom) // Dino'nun alt konumu alınır
    let csleftEdge = parseInt(getComputedStyle(cactus).left) // Kaktüsün sol kenar konumu alınır
    let csrightEdge = csleftEdge + 120 // Kaktüsün sağ kenarı hesaplanır (120 genişlik varsayımı)

    // Dino yere yakınsa ve kaktüs ile çarpışma alanındaysa
    if (dinoBottom <= 80 &&
        ((csleftEdge >= 50 && csleftEdge <= 130) ||
            (csrightEdge >= 50 && csrightEdge <= 130))) {
        cactus.classList.remove('cactusActive') // Kaktüs durdurulur
        road.classList.remove('roadActive') // Yol durdurulur
        cloud.classList.remove('roadActive') // Bulut durdurulur

        last.style.display = 'flex' // Oyun bitti mesajı gösterilir
        point = 0 // Puan sıfırlanır
    }
})
