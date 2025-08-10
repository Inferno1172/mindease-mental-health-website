// Fixed chatbot.js - matches your HTML structure
document.addEventListener('DOMContentLoaded', function() {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatContainer = document.getElementById('chat-container');

    if (chatForm) {
        chatForm.addEventListener('submit', async function(e) {
            e.preventDefault(); // Prevent form from refreshing the page
            
            const message = userInput.value.trim();
            if (!message) return;

            // Add user message to chat
            addMessage('You', message, 'user');
            userInput.value = '';

            // Show typing indicator
            addTypingIndicator();

            try {
                const response = await fetch('/chat', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json' 
                    },
                    body: JSON.stringify({ message })
                });

                // Remove typing indicator
                removeTypingIndicator();

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                
                if (data.error) {
                    addMessage('Bot', 'Sorry, I encountered an error. Please try again.', 'bot');
                } else {
                    addMessage('Bot', data.reply, 'bot');
                }
            } catch (error) {
                removeTypingIndicator();
                console.error('Error:', error);
                addMessage('Bot', 'Sorry, I\'m having trouble connecting. Please try again.', 'bot');
            }
        });
    }

    function addMessage(sender, text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'mb-3';
        
        const messageContent = `
            <div class="d-flex ${type === 'user' ? 'justify-content-end' : 'justify-content-start'}">
                <div class="message-bubble p-3 rounded ${type === 'user' ? 'bg-primary text-white' : 'bg-light'}" style="max-width: 70%;">
                    <div class="fw-bold mb-1">${sender}</div>
                    <div>${text}</div>
                </div>
            </div>
        `;

        messageDiv.innerHTML = messageContent;
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function addTypingIndicator() {
        removeTypingIndicator(); // Remove any existing indicator
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'mb-3 typing-indicator';
        typingDiv.innerHTML = `
            <div class="d-flex justify-content-start">
                <div class="message-bubble p-3 rounded bg-light" style="max-width: 70%;">
                    <div class="fw-bold mb-1">Bot</div>
                    <div class="typing-animation">
                        <span>.</span><span>.</span><span>.</span>
                    </div>
                </div>
            </div>
        `;
        
        chatContainer.appendChild(typingDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = chatContainer.querySelector('.typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }
});

// Add some CSS for the typing animation
const style = document.createElement('style');
style.textContent = `
    .typing-animation span {
        animation: typing 1.4s infinite ease-in-out;
        animation-fill-mode: both;
    }
    
    .typing-animation span:nth-child(1) { animation-delay: -0.32s; }
    .typing-animation span:nth-child(2) { animation-delay: -0.16s; }
    
    @keyframes typing {
        0%, 80%, 100% { 
            opacity: 0.2;
        }
        40% { 
            opacity: 1;
        }
    }
    
    .message-bubble {
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
`;
document.head.appendChild(style);