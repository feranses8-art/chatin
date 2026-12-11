const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Tampilan Halaman Chat langsung dari server.js
const htmlPage = `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chatin - Chat Online</title>
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: #ece5dd; display: flex; flex-direction: column; height: 100vh; }
    header { background: #075e54; color: white; padding: 15px; font-weight: bold; font-size: 18px; text-align: center; }
    #messages { flex: 1; overflow-y: auto; padding: 15px; display: flex; flex-direction: column; gap: 8px; }
    .msg { background: white; padding: 10px 14px; border-radius: 10px; max-width: 75%; box-shadow: 0 1px 2px rgba(0,0,0,0.1); word-wrap: break-word; }
    .msg.mine { background: #dcf8c6; align-self: flex-end; }
    .sender { font-size: 11px; font-weight: bold; color: #075e54; margin-bottom: 3px; }
    form { display: flex; padding: 10px; background: #f0f0f0; gap: 8px; }
    input { flex: 1; padding: 12px; border: none; border-radius: 20px; outline: none; font-size: 15px; }
    button { background: #128c7e; color: white; border: none; padding: 0 20px; border-radius: 20px; font-weight: bold; cursor: pointer; }
    button:hover { background: #075e54; }
  </style>
</head>
<body>
  <header>💬 Chatin Online</header>
  <div id="messages"></div>
  <form id="form">
    <input id="input" autocomplete="off" placeholder="Ketik pesan..." />
    <button>Kirim</button>
  </form>

  <script src="/socket.io/socket.io.js"></script>
  <script>
    const socket = io();
    const nama = prompt("Masukkan namamu:") || "Anonim";
    const form = document.getElementById('form');
    const input = document.getElementById('input');
    const messages = document.getElementById('messages');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (input.value.trim()) {
        socket.emit('chat message', { user: nama, text: input.value });
        input.value = '';
      }
    });

    socket.on('chat message', (data) => {
      const div = document.createElement('div');
      div.className = 'msg' + (data.user === nama ? ' mine' : '');
      div.innerHTML = '<div class="sender">' + data.user + '</div><div>' + data.text + '</div>';
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    });
  </script>
</body>
</html>
`;

app.get('/', (req, res) => {
  res.send(htmlPage);
});

io.on('connection', (socket) => {
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(\`Server Chatin berjalan di port \${PORT}\`);
});