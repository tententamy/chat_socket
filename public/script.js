const socket = io();
let username = '';

while (!username) {
  username = prompt('Nhập tên của bạn:').trim();
}

document.getElementById('username-display').innerText = username;
socket.emit('join', username);

const form = document.getElementById('form');
const input = document.getElementById('input');
const chatContainer = document.getElementById('chat-container');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value) {
    socket.emit('chat-message', input.value);
    input.value = '';
  }
});

socket.on('chat-message', (data) => {
  const div = document.createElement('div');
  div.classList.add('message');
  div.classList.add(data.user === username ? 'self' : 'other');

  div.innerHTML = `
    <div class="username">${data.user}</div>
    <div class="message-content">${data.message}</div>
  `;

  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
});

socket.on('system-message', (msg) => {
  const sysMsg = document.createElement('div');
  sysMsg.classList.add('system-message');
  sysMsg.innerText = msg;
  chatContainer.appendChild(sysMsg);
  chatContainer.scrollTop = chatContainer.scrollHeight;
});
