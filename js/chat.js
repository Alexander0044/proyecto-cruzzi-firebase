// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onChildAdded, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// TODO: REEMPLAZA ESTO CON TU CONFIGURACIÓN DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyA8MxaWfjST8sShWITNwpuLgjvtLZA2xw8",
  authDomain: "cruz-cafune-chat2.firebaseapp.com",
  databaseURL: "https://cruz-cafune-chat2-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "cruz-cafune-chat2",
  storageBucket: "cruz-cafune-chat2.firebasestorage.app",
  messagingSenderId: "392751051152",
  appId: "1:392751051152:web:db88948ce813cfbc374315",
  measurementId: "G-021XY03SDK"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const messagesRef = ref(database, 'messages');

// Elements
const usernameInput = document.getElementById('usernameInput');
const setUsernameBtn = document.getElementById('setUsernameBtn');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messagesContainer = document.getElementById('messagesContainer');

let currentUsername = '';

// Set Username
setUsernameBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    if (username) {
        currentUsername = username;
        messageInput.disabled = false;
        sendBtn.disabled = false;
        usernameInput.disabled = true;
        setUsernameBtn.disabled = true;
        messageInput.focus();
    }
});

usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        setUsernameBtn.click();
    }
});

// Send Message
function sendMessage() {
    const message = messageInput.value.trim();
    if (message && currentUsername) {
        push(messagesRef, {
            username: currentUsername,
            text: message,
            timestamp: serverTimestamp()
        });
        messageInput.value = '';
        messageInput.focus();
    }
}

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Display Messages
onChildAdded(messagesRef, (snapshot) => {
    const message = snapshot.val();
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';

    const time = message.timestamp ? new Date(message.timestamp).toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit'
    }) : '';

    messageDiv.innerHTML = `
                <div class="message-user">${message.username}</div>
                <div class="message-text">${message.text}</div>
                <div class="message-time">${time}</div>
            `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});