import EventEmitter from 'node:events';

const chat = new EventEmitter();

chat.on('message', (user, text) => {
  console.log(`${user}: ${text}`);
});

function sendMessage(user, message, emitter) {
  emitter.emit('message', user, message);
}

sendMessage('Artem', 'Привет!', chat);
sendMessage('Alice', 'Как дела?', chat);
sendMessage('Alex', 'Здравствуйте!', chat);
