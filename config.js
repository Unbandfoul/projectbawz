const config = {
    name: "DARK ENGINE FOOLS VERSION 1.0",
    version: "1.2.0",
    owner: "628xxx", // Nomor lu
    prefix: ".",
    // Payload Bug (Isi karakter berat di sini nanti)
    payloads: {
        forceClose: "🔥".repeat(10000), // Contoh payload sederhana
        delay: "░".repeat(50000)
    },
    sessions: "session-folder",
    terminal: {
        ready: ">>> DARK ENGINE ONLINE! SCAN QR NYA FOOL!",
        connected: ">>> AENDER HAS BEEN CONNECTED! TARGET LOCKED."
    }
}

module.exports = config;
