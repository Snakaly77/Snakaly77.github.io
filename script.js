// script.js

// --- 1. Obsługa Trybu Ciemnego ---
const toggleButton = document.getElementById('darkModeToggle');

// Sprawdzamy, czy przycisk istnieje, aby uniknąć błędów
if (toggleButton) {
    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            toggleButton.textContent = '☀️ Tryb Jasny';
        } else {
            toggleButton.textContent = '🌙 Tryb Ciemny';
        }
    });
}

// --- 2. Efekt pisania na maszynie ---
const textToType = "Młodszy Programista / Student IT";
let charIndex = 0;
const typewriterElement = document.getElementById("typewriter");

function typeWriter() {
    if (typewriterElement && charIndex < textToType.length) {
        typewriterElement.innerHTML += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 100); 
    }
}

// Uruchomienie animacji po załadowaniu strony
window.onload = typeWriter;