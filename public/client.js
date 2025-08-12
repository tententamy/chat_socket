const socket = io();
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');
const currentUser = prompt('Nhập tên của bạn:');
document.getElementById('currentUser').innerText = currentUser;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value) {
    socket.emit('chat message', {
      name: currentUser,
      message: input.value
    });
    input.value = '';
  }
});

socket.on('chat message', (data) => {
  const { name, message } = data;
  const isMine = name === currentUser;

  const li = document.createElement('li');
  li.classList.add('message');
  li.classList.add(isMine ? 'mine' : 'other');
  li.innerHTML = `
    <div class="sender">${name}</div>
    <div class="bubble">${message}</div>
  `;
  messages.appendChild(li);
  messages.scrollTop = messages.scrollHeight;
});
