const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("Java Monitor Terhubung ke Jaringan...");

  ws.on("message", (pesanDariPHP) => {
    console.log("Sinyal masuk: " + pesanDariPHP);

    // Teruskan sinyal "REFRESH_MONITOR" ke semua aplikasi Java yang lagi buka
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(pesanDariPHP.toString());
      }
    });
  });
});
console.log("Server Real-time SMARS Aktif di Port 8080");
