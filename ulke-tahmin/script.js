// normalizeText: Türkçe karakterleri normalize eder
function normalizeText(str) {
  return str.toLowerCase()
    .replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u")
    .replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c");
}

// Gizli ülkeyi rastgele seçer
const secret = countries[Math.floor(Math.random() * countries.length)];
let remainingGuesses = 10;
let guessedCountries = []; // daha önce tahmin edilen ülkeler

// Sayfa yüklenince yardım kutusunu ve autocomplete'i bağlar
window.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("guessInput");
  const suggestionsBox = document.getElementById("customSuggestions");

  // Autocomplete için inputa dinleyici ekle
  input.addEventListener("input", () => {
    const value = input.value.toLowerCase().trim();
    suggestionsBox.innerHTML = "";

    if (!value) return suggestionsBox.style.display = "none";

    const matches = countries.map(c => c.name)
      .filter(name => name.toLowerCase().startsWith(value))
      .slice(0, 10);

    if (matches.length === 0) return suggestionsBox.style.display = "none";

    matches.forEach(match => {
      const item = document.createElement("div");
      item.textContent = match;
      item.addEventListener("click", () => {
        input.value = match;
        suggestionsBox.innerHTML = "";
        suggestionsBox.style.display = "none";
      });
      suggestionsBox.appendChild(item);
    });

    suggestionsBox.style.display = "block";
  });

  // Dışa tıklanırsa kutuyu kapat
  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !suggestionsBox.contains(e.target)) {
      suggestionsBox.style.display = "none";
    }
  });

  // Seçilen ülkeyi kutuda göster
  const box = document.getElementById("selectedCountryBox");
  if (box) box.textContent = "Seçilen ülke: " + secret.name;
});

// Tahmin kontrol fonksiyonu
function checkGuess() {
  const input = document.getElementById("guessInput").value.trim();
  const normalizedInput = normalizeText(input);
  const country = countries.find(c => normalizeText(c.name) === normalizedInput);
  const guessesLeft = document.getElementById("guessesLeft");
  const resultBox = document.getElementById("resultBox");

  // Önceden tahmin edilmişse uyar ve çık
  if (guessedCountries.includes(normalizedInput)) {
    resultBox.innerHTML += `<p style="color:orange;">⚠️ ${input} zaten tahmin edildi.</p>`;
    return;
  }

  if (!country) {
    resultBox.innerHTML += `<p style="color:red;">❌ Böyle bir ülke listede yok.</p>`;
    return;
  }

  // Geçerli tahmini listeye ekle
  guessedCountries.push(normalizedInput);

  let resultHTML = `<p><b>${country.name}</b></p><div style="display:flex; justify-content:center; gap:10px;">`;

  // Kıta kontrolü
  resultHTML += `<div style="background:${country.continent === secret.continent ? '#4CAF50' : '#f44336'}; color:white; padding:8px; border-radius:5px;">Kıta: ${country.continent}</div>`;

  // Nüfus kontrolü
  if (country.population === secret.population) {
    resultHTML += `<div style="background:#4CAF50; color:white; padding:8px; border-radius:5px;">Nüfus: ${country.population.toLocaleString("tr-TR")}</div>`;
  } else {
    const sign = country.population < secret.population ? '&lt;' : '&gt;';
    resultHTML += `<div style="background:#ff9800; color:white; padding:8px; border-radius:5px;">Nüfus: ${country.population.toLocaleString("tr-TR")} ${sign}</div>`;
  }

  // Alan kontrolü
  if (country.area === secret.area) {
    resultHTML += `<div style="background:#4CAF50; color:white; padding:8px; border-radius:5px;">Alan: ${country.area.toLocaleString("tr-TR")} km²</div>`;
  } else {
    const sign = country.area < secret.area ? '&lt;' : '&gt;';
    resultHTML += `<div style="background:#ff9800; color:white; padding:8px; border-radius:5px;">Alan: ${country.area.toLocaleString("tr-TR")} ${sign}</div>`;
  }

  // Para birimi kontrolü
  resultHTML += `<div style="background:${normalizeText(country.currency) === normalizeText(secret.currency) ? '#4CAF50' : '#f44336'}; color:white; padding:8px; border-radius:5px;">Para: ${country.currency}</div>`;

  // Dil kontrolü
  resultHTML += `<div style="background:${normalizeText(country.language) === normalizeText(secret.language) ? '#4CAF50' : '#f44336'}; color:white; padding:8px; border-radius:5px;">Dil: ${country.language}</div>`;

  // Komşuluk kontrolü
  const normalizedSecret = normalizeText(secret.name);
  const borders = country.borders?.map(b => normalizeText(b)) || [];
  const isNeighbor = borders.includes(normalizedSecret);
  resultHTML += `<div style="background:${isNeighbor ? '#4CAF50' : '#f44336'}; color:white; padding:8px; border-radius:5px;">Komşu: ${isNeighbor ? "✅" : "Yok"}</div>`;

  resultHTML += "</div><hr>";
  resultBox.innerHTML += resultHTML;

  // Kazanma kontrolü
  if (normalizeText(country.name) === normalizeText(secret.name)) {
    resultBox.innerHTML += `<p style="color:green; font-weight:bold;">🎉 Doğru tahmin! Ülke: ${secret.name}</p>`;
    document.getElementById("guessInput").disabled = true;
    return;
  }

  // Tahmin hakkı azalt
  remainingGuesses--;
  guessesLeft.innerText = `Kalan tahmin: ${remainingGuesses}`;

  if (remainingGuesses === 0) {
    resultBox.innerHTML += `<p style="color:red; font-weight:bold;">😢 Tahmin hakkın bitti. Doğru cevap: ${secret.name}</p>`;
    document.getElementById("guessInput").disabled = true;
  }

  // input temizle
  document.getElementById("guessInput").value = "";
  document.getElementById("guessInput").focus();
}