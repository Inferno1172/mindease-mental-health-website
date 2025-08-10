/* ===================================
   CHATBOT FUNCTIONALITY
   JavaScript for chat interface and message handling
   =================================== */

/* ===================================
   INITIALIZATION
   =================================== */

// Initialize chatbot when DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatContainer = document.getElementById('chat-container');

    // Set up form submission handler if form exists
    if (chatForm) {
        chatForm.addEventListener('submit', async function(e) {
            // Prevent form from refreshing the page
            e.preventDefault(); 
            
            // Get and validate user message
            const message = userInput.value.trim();
            if (!message) return;

            // Add user message to chat display
            addMessage('You', message, 'user');
            
            // Clear input field
            userInput.value = '';

            // Show typing indicator while processing
            addTypingIndicator();

            try {
                // Send message to server
                const response = await fetch('/chat', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json' 
                    },
                    body: JSON.stringify({ message })
                });

                // Remove typing indicator
                removeTypingIndicator();

                // Check if response is successful
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                // Parse response data
                const data = await response.json();
                
                // Display bot response or error message
                if (data.error) {
                    addMessage('Kyss', 'Sorry, I encountered an error. Please try again.', 'bot');
                } else {
                    addMessage('Kyss', data.reply, 'bot');
                }
            } catch (error) {
                // Handle any errors during fetch
                removeTypingIndicator();
                console.error('Error:', error);
                addMessage('Kyss', 'Sorry, I\'m having trouble connecting. Please try again.', 'bot');
            }
        });
    }

    /* ===================================
       MESSAGE DISPLAY FUNCTIONS
       =================================== */

    /**
     * Add a message to the chat container
     * @param {string} sender - Name of message sender
     * @param {string} text - Message content
     * @param {string} type - Message type ('user' or 'bot')
     */
    function addMessage(sender, text, type) {
        // Create message container
        const messageDiv = document.createElement('div');
        messageDiv.className = 'mb-3';
        
        // Create message HTML with appropriate alignment
        const messageContent = `
            <div class="d-flex ${type === 'user' ? 'justify-content-end' : 'justify-content-start'}">
                <div class="message-bubble p-3 rounded ${type === 'user' ? 'bg-light' : 'bg-light'}" style="max-width: 70%;">
                    <div class="fw-bold mb-1">${sender}</div>
                    <div>${text}</div>
                </div>
            </div>
        `;

        // Add message to DOM and scroll to bottom
        messageDiv.innerHTML = messageContent;
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    /**
     * Show typing indicator while bot is processing
     */
    function addTypingIndicator() {
        // Remove any existing indicator first
        removeTypingIndicator(); 
        
        // Create typing indicator element
        const typingDiv = document.createElement('div');
        typingDiv.className = 'mb-3 typing-indicator';
        typingDiv.innerHTML = `
            <div class="d-flex justify-content-start">
                <div class="message-bubble p-3 rounded bg-light" style="max-width: 70%;">
                    <div class="fw-bold mb-1">Kyss</div>
                    <div class="typing-animation">
                        <span>.</span><span>.</span><span>.</span>
                    </div>
                </div>
            </div>
        `;
        
        // Add to chat and scroll to bottom
        chatContainer.appendChild(typingDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    /**
     * Remove typing indicator from chat
     */
    function removeTypingIndicator() {
        const indicator = chatContainer.querySelector('.typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }
});

/* ===================================
   TYPING ANIMATION STYLES
   =================================== */

// Add CSS styles for typing animation
const style = document.createElement('style');
style.textContent = `
    /* Typing animation for chat indicator */
    .typing-animation span {
        animation: typing 1.4s infinite ease-in-out;
        animation-fill-mode: both;
    }
    
    /* Staggered animation delays for dots */
    .typing-animation span:nth-child(1) { 
        animation-delay: -0.32s; 
    }
    
    .typing-animation span:nth-child(2) { 
        animation-delay: -0.16s; 
    }
    
    /* Keyframe animation for typing dots */
    @keyframes typing {
        0%, 80%, 100% { 
            opacity: 0.2;
        }
        40% { 
            opacity: 1;
        }
    }
    
    /* Message bubble styling */
    .message-bubble {
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
`;

// Add styles to document head
document.head.appendChild(style);