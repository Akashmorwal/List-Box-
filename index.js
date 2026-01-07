let messages = [
    "Hello, world!",
    "Welcome to the chat application.",
    "Feel free to send a message.",
    "Have a great day!",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "In the middle of every difficulty lies opportunity. - Albert Einstein",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Your time is limited, so don't waste it living someone else's life. - Steve Jobs",
    "The best way to predict the future is to invent it. - Alan Kay",
    "Strive not to be a success, but rather to be of value. - Albert Einstein",
    "I have not failed. I've just found 10,000 ways that won't work. - Thomas A. Edison"
];
function generateMessage() {
    const randomIndex = Math.floor(Math.random() * messages.length);
    document.getElementById('messageDisplay').textContent = messages[randomIndex];
}

function addCustommessage() {
    const custom = document.getElementById('custommessage').value.trim();
    if (custom) {
        messages.push(custom);
        document.getElementById('custommessage').value = '';
        displayMessages();
    } else {
        alert('Please enter a valid message.');
    }
}

function removeMessage(index) {
    messages.splice(index, 1);
    displayMessages();
}

function displayMessages() {
    const messagesList = document.getElementById('messagesList');
    messagesList.innerHTML = '';
    
    const defaultCount = 12;
    messages.forEach((msg, index) => {
        if (index >= defaultCount) {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message-item';
            
            const textSpan = document.createElement('span');
            textSpan.className = 'message-text';
            textSpan.textContent = msg;
            
            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-btn';
            removeBtn.textContent = 'Remove';
            removeBtn.onclick = () => removeMessage(index);
            
            msgDiv.appendChild(textSpan);
            msgDiv.appendChild(removeBtn);
            messagesList.appendChild(msgDiv);
        }
    });
}

// Add Enter key functionality to input field
document.addEventListener('DOMContentLoaded', function() {
    const inputField = document.getElementById('custommessage');
    inputField.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addCustommessage();
        }
    });
});

