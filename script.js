// ===== FUNGSI KRIPTOGRAFI =====

/**
 * Fungsi enkripsi Caesar Cipher
 * @param {string} text - Teks yang akan dienkripsi
 * @param {number} shift - Jumlah pergeseran huruf
 * @returns {string} - Teks terenkripsi
 */
function caesarEncrypt(text, shift) {
    return text.toUpperCase().replace(/[A-Z]/g, function(char) {
        return String.fromCharCode(((char.charCodeAt(0) - 65 + shift) % 26) + 65);
    });
}

/**
 * Fungsi dekripsi Caesar Cipher (invers dari enkripsi)
 * @param {string} text - Teks yang akan didekripsi
 * @param {number} shift - Jumlah pergeseran huruf (kunci dekripsi)
 * @returns {string} - Teks terdekripsi
 */
function caesarDecrypt(text, shift) {
    return text.toUpperCase().replace(/[A-Z]/g, function(char) {
        return String.fromCharCode(((char.charCodeAt(0) - 65 - shift + 26) % 26) + 65);
    });
}

// ===== FUNGSI UI UTAMA =====

/**
 * Fungsi enkripsi untuk UI
 * Mengambil input dari form dan menampilkan hasil enkripsi
 */
function encrypt() {
    const plaintext = document.getElementById('plaintext').value;
    const key = parseInt(document.getElementById('key').value);
    
    // Validasi input
    if (!plaintext.trim()) {
        document.getElementById('encrypted-result').innerHTML = 
            '<span style="color: #e74c3c;">❌ Mohon masukkan pesan yang ingin dienkripsi!</span>';
        return;
    }

    // Validasi kunci
    if (isNaN(key) || key < 1 || key > 25) {
        document.getElementById('encrypted-result').innerHTML = 
            '<span style="color: #e74c3c;">❌ Kunci harus berupa angka antara 1-25!</span>';
        return;
    }

    // Proses enkripsi
    const encrypted = caesarEncrypt(plaintext, key);
    
    // Tampilkan hasil
    document.getElementById('encrypted-result').innerHTML = 
        `<strong style="color: #27ae60;">✅ Hasil Enkripsi:</strong><br>
         <strong>Input:</strong> "${plaintext}"<br>
         <strong>Output:</strong> "${encrypted}"<br>
         <small style="color: #7f8c8d;">Pergeseran: ${key} posisi ke kanan</small>`;
    
    // Auto-fill untuk bagian dekripsi
    document.getElementById('ciphertext').value = encrypted;
    document.getElementById('decryptKey').value = key;
    
    // Auto-trigger decrypt untuk demonstrasi
    setTimeout(() => {
        decrypt();
    }, 500);
}

/**
 * Fungsi dekripsi untuk UI
 * Mengambil input dari form dan menampilkan hasil dekripsi
 */
function decrypt() {
    const ciphertext = document.getElementById('ciphertext').value;
    const key = parseInt(document.getElementById('decryptKey').value);
    
    // Validasi input
    if (!ciphertext.trim()) {
        document.getElementById('decrypted-result').innerHTML = 
            '<span style="color: #e74c3c;">❌ Mohon masukkan pesan terenkripsi!</span>';
        return;
    }

    // Validasi kunci
    if (isNaN(key) || key < 1 || key > 25) {
        document.getElementById('decrypted-result').innerHTML = 
            '<span style="color: #e74c3c;">❌ Kunci dekripsi harus berupa angka antara 1-25!</span>';
        return;
    }

    // Proses dekripsi
    const decrypted = caesarDecrypt(ciphertext, key);
    
    // Tampilkan hasil
    document.getElementById('decrypted-result').innerHTML = 
        `<strong style="color: #27ae60;">✅ Hasil Dekripsi:</strong><br>
         <strong>Input:</strong> "${ciphertext}"<br>
         <strong>Output:</strong> "${decrypted}"<br>
         <small style="color: #7f8c8d;">Kunci dekripsi: ${key} (pergeseran ${key} posisi ke kiri)</small>`;
}

// ===== FUNGSI DEMONSTRASI OTOMATIS =====

/**
 * Demonstrasi otomatis saat halaman dimuat
 */
function autoDemo() {
    // Set nilai default
    document.getElementById('plaintext').value = 'INFORMATIKA';
    document.getElementById('key').value = 7;
    
    // Animasi auto encrypt setelah 1 detik
    setTimeout(() => {
        encrypt();
        showNotification('🔐 Enkripsi otomatis berhasil!');
    }, 1000);
    
    // Animasi auto decrypt setelah 2.5 detik
    setTimeout(() => {
        decrypt();
        showNotification('🔓 Dekripsi otomatis berhasil! Lihat hasilnya.');
    }, 2500);
}

/**
 * Tampilkan notifikasi sementara
 * @param {string} message - Pesan notifikasi
 */
function showNotification(message) {
    // Buat elemen notifikasi
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #27ae60, #2ecc71);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        font-weight: bold;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Tambahkan ke body
    document.body.appendChild(notification);
    
    // Hapus setelah 3 detik
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

/**
 * Tambahkan animasi CSS untuk notifikasi
 */
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== FUNGSI TAMBAHAN =====

/**
 * Reset semua input dan hasil
 */
function resetAll() {
    document.getElementById('plaintext').value = '';
    document.getElementById('ciphertext').value = '';
    document.getElementById('key').value = 1;
    document.getElementById('decryptKey').value = 1;
    document.getElementById('encrypted-result').innerHTML = 'Hasil enkripsi akan muncul di sini...';
    document.getElementById('decrypted-result').innerHTML = 'Hasil dekripsi akan muncul di sini...';
}

/**
 * Contoh enkripsi dengan pesan random
 */
function randomExample() {
    const examples = [
        { text: 'HELLO WORLD', key: 3 },
        { text: 'SECRET MESSAGE', key: 5 },
        { text: 'COMPUTER SCIENCE', key: 13 },
        { text: 'DATA SECURITY', key: 8 },
        { text: 'CYBER SAFETY', key: 12 }
    ];
    
    const randomExample = examples[Math.floor(Math.random() * examples.length)];
    
    document.getElementById('plaintext').value = randomExample.text;
    document.getElementById('key').value = randomExample.key;
    
    encrypt();
    showNotification(`🎲 Contoh random: "${randomExample.text}" dengan kunci ${randomExample.key}`);
}

// ===== EVENT LISTENERS =====

/**
 * Inisialisasi event listeners saat DOM dimuat
 */
document.addEventListener('DOMContentLoaded', function() {
    // Tambahkan styles untuk notifikasi
    addNotificationStyles();
    
    // Event listeners untuk real-time updates
    document.getElementById('plaintext').addEventListener('input', debounce(encrypt, 300));
    document.getElementById('key').addEventListener('change', encrypt);
    document.getElementById('ciphertext').addEventListener('input', debounce(decrypt, 300));
    document.getElementById('decryptKey').addEventListener('change', decrypt);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'r') {
            e.preventDefault();
            resetAll();
            showNotification('🔄 Reset berhasil!');
        }
        if (e.ctrlKey && e.key === 'e') {
            e.preventDefault();
            randomExample();
        }
    });
    
    // Jalankan demo otomatis
    autoDemo();
});

/**
 * Fungsi debounce untuk mengurangi frekuensi pemanggilan fungsi
 * @param {Function} func - Fungsi yang akan di-debounce
 * @param {number} wait - Waktu tunggu dalam milidetik
 * @returns {Function} - Fungsi yang sudah di-debounce
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== INISIALISASI SAAT HALAMAN DIMUAT =====

/**
 * Event listener untuk window load (fallback jika DOMContentLoaded tidak bekerja)
 */
window.onload = function() {
    // Jika DOM belum ready, jalankan inisialisasi
    if (document.readyState === 'loading') {
        autoDemo();
    }
};

// ===== EXPORT FUNCTIONS (untuk testing atau penggunaan external) =====

// Jika menggunakan module system
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        caesarEncrypt,
        caesarDecrypt,
        encrypt,
        decrypt,
        resetAll,
        randomExample
    };
}