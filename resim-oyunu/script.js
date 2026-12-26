// Varsayılan renk değeri
const DEFAULT_COLOR = '#333333'
// Varsayılan mod (renk)
const DEFAULT_MODE = 'color'
// Varsayılan ızgara boyutu
const DEFAULT_SIZE = 16

// Şu anki renk, mod ve boyut değişkenleri
let currentColor = DEFAULT_COLOR
let currentMode = DEFAULT_MODE
let currentSize = DEFAULT_SIZE

// Yeni renk atanır
function setCurrentColor(newColor) {
  currentColor = newColor
}

// Yeni mod atanır ve ilgili buton aktif edilir
function setCurrentMode(newMode) {
  activateButton(newMode)
  currentMode = newMode
}

// Yeni ızgara boyutu atanır
function setCurrentSize(newSize) {
  currentSize = newSize
}

// DOM'dan gerekli elementleri seç
const colorPicker = document.getElementById('colorPicker')
const colorBtn = document.getElementById('colorBtn')
const rainbowBtn = document.getElementById('rainbowBtn')
const eraserBtn = document.getElementById('eraserBtn')
const clearBtn = document.getElementById('clearBtn')
const sizeValue = document.getElementById('sizeValue')
const sizeSlider = document.getElementById('sizeSlider')
const grid = document.getElementById('grid')

// Renk seçicide değişiklik olduğunda renk güncelle
colorPicker.oninput = (e) => setCurrentColor(e.target.value)
// Renk modu butonuna tıklandığında renk modunu ayarla
colorBtn.onclick = () => setCurrentMode('color')
// Gökkuşağı modu butonuna tıklandığında mod ayarla
rainbowBtn.onclick = () => setCurrentMode('rainbow')
// Silgi moduna geç
eraserBtn.onclick = () => setCurrentMode('eraser')
// Temizle butonuna tıklandığında ızgarayı yenile
clearBtn.onclick = () => reloadGrid()
// Boyut kaydırıcısı hareket ettikçe boyut değerini güncelle
sizeSlider.onmousemove = (e) => updateSizeValue(e.target.value)
// Boyut kaydırıcısı değiştiğinde boyutu değiştir ve ızgarayı yenile
sizeSlider.onchange = (e) => changeSize(e.target.value)

// Fare tuşunun basılı olup olmadığını takip et
let mouseDown = false
document.body.onmousedown = () => (mouseDown = true)
document.body.onmouseup = () => (mouseDown = false)

// Boyutu değiştir, değeri güncelle ve ızgarayı yenile
function changeSize(value) {
  setCurrentSize(value)
  updateSizeValue(value)
  reloadGrid()
}

// Boyut değerini ekranda göster
function updateSizeValue(value) {
  sizeValue.innerHTML = `${value} x ${value}`
}

// Izgarayı temizle ve tekrar kur
function reloadGrid() {
  clearGrid()
  setupGrid(currentSize)
}

// Izgaradaki tüm elemanları kaldır
function clearGrid() {
  grid.innerHTML = ''
}

// Izgarayı belirlenen boyutta oluştur
function setupGrid(size) {
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`
  grid.style.gridTemplateRows = `repeat(${size}, 1fr)`

  // Izgara elemanlarını oluştur ve event dinleyicileri ekle
  for (let i = 0; i < size * size; i++) {
    const gridElement = document.createElement('div')
    gridElement.classList.add('grid-element')
    gridElement.addEventListener('mouseover', changeColor)
    gridElement.addEventListener('mousedown', changeColor)
    grid.appendChild(gridElement)
  }
}

// Renk değiştirme fonksiyonu
function changeColor(e) {
  // Eğer fare basılı değilse ve olay mouseover ise işlem yapma
  if (e.type === 'mouseover' && !mouseDown) return

  if (currentMode === 'rainbow') {
    // Rastgele renk oluştur ve uygula
    const randomR = Math.floor(Math.random() * 256)
    const randomG = Math.floor(Math.random() * 256)
    const randomB = Math.floor(Math.random() * 256)
    e.target.style.backgroundColor = `rgb(${randomR}, ${randomG}, ${randomB})`
  } else if (currentMode === 'color') {
    // Seçili rengi uygula
    e.target.style.backgroundColor = currentColor
  } else if (currentMode === 'eraser') {
    // Silgi modunda arka planı beyaza çevir
    e.target.style.backgroundColor = '#fefefe'
  }
}

// Aktif butonu güncelle
function activateButton(newMode) {
  // Önce mevcut modun aktifliğini kaldır
  if (currentMode === 'rainbow') {
    rainbowBtn.classList.remove('active')
  } else if (currentMode === 'color') {
    colorBtn.classList.remove('active')
  } else if (currentMode === 'eraser') {
    eraserBtn.classList.remove('active')
  }

  // Yeni modun butonunu aktif yap
  if (newMode === 'rainbow') {
    rainbowBtn.classList.add('active')
  } else if (newMode === 'color') {
    colorBtn.classList.add('active')
  } else if (newMode === 'eraser') {
    eraserBtn.classList.add('active')
  }
}

// Sayfa yüklendiğinde varsayılan ızgarayı oluştur ve butonu aktif et
window.onload = () => {
  setupGrid(DEFAULT_SIZE)
  activateButton(DEFAULT_MODE)
}
