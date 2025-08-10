/* ===================================
   MENTAL HEALTH CHECK-IN CLASS
   Complete functionality for daily emotional check-ins
   =================================== */

class MentalHealthCheckIn {
    /* ===================================
       CONSTRUCTOR AND INITIALIZATION
       =================================== */
    
    constructor() {
        // Load existing emotion data from storage
        this.emotionData = this.loadEmotionData();
        
        // Set current date for navigation
        this.currentDate = new Date();
        
        // Define motivational messages for each emotion
        this.messages = {
            excited: [
                "Your energy is contagious! Channel this excitement into something meaningful today.",
                "What an amazing day to be you! Your enthusiasm can inspire others around you.",
                "Ride this wave of excitement! Consider sharing your joy with someone who might need it."
            ],
            happy: [
                "Happiness looks good on you! Take a moment to appreciate what's going well.",
                "Your positive energy is a gift. Remember to savor these good moments.",
                "Beautiful! Happiness is not just a feeling, it's a choice you're making today."
            ],
            neutral: [
                "Neutral days are valid too. Sometimes we need these balanced moments to recharge.",
                "It's okay to feel steady and calm. Not every day needs to be an emotional high or low.",
                "Embrace the peace in feeling neutral. There's wisdom in emotional balance."
            ],
            anxious: [
                "Anxiety is your mind trying to protect you. Take slow, deep breaths and focus on what you can control.",
                "You've handled difficult moments before, and you can handle this too. One step at a time.",
                "It's okay to feel anxious. Ground yourself in the present moment - what can you see, hear, and touch right now?"
            ],
            sad: [
                "It's brave to acknowledge sadness. Your feelings are valid and temporary.",
                "Sadness is part of the human experience. Be gentle with yourself today.",
                "This feeling will pass. Consider reaching out to someone you trust."
            ],
            angry: [
                "Your anger is telling you something important. Take time to understand what you need.",
                "It's okay to feel angry. Channel this energy into positive change when you're ready.",
                "Breathe deeply. Your feelings are valid, and you have the power to choose your response."
            ],
        };

        // Map emotions to their corresponding emojis
        this.emotionEmojis = {
            excited: '🤩',
            happy: '😊',
            neutral: '😐',
            anxious: '😰',
            sad: '😢',
            angry: '😠',
        };

        // Initialize the application
        this.init();
    }

    /* ===================================
       DATA PERSISTENCE METHODS
       =================================== */

    /**
     * Load emotion data from localStorage
     * @returns {Object} Saved emotion data or empty object
     */
    loadEmotionData() {
        try {
            const saved = localStorage.getItem('mentalHealthEmotions');
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.error('Error loading emotion data:', error);
            return {};
        }
    }

    /**
     * Save current emotion data to localStorage
     */
    saveEmotionData() {
        try {
            localStorage.setItem('mentalHealthEmotions', JSON.stringify(this.emotionData));
        } catch (error) {
            console.error('Error saving emotion data:', error);
        }
    }

    /* ===================================
       INITIALIZATION AND EVENT BINDING
       =================================== */

    /**
     * Initialize the application
     */
    init() {
        this.bindEvents();
        this.renderCalendar();
        this.updateStats();
        this.checkTodaysEmotion();
    }

    /**
     * Bind all event listeners
     */
    bindEvents() {
        // Bootstrap tab events for navigation
        const triggerTabList = document.querySelectorAll('#mainTabs button[data-bs-toggle="tab"]');
        triggerTabList.forEach(triggerEl => {
            const tabTrigger = new bootstrap.Tab(triggerEl);
            
            triggerEl.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPane = e.target.getAttribute('data-bs-target');
                
                // Refresh content when switching tabs
                if (targetPane === '#calendar-pane') {
                    this.renderCalendar();
                } else if (targetPane === '#stats-pane') {
                    this.updateStats();
                }
            });
        });

        // Emotion selection buttons
        document.querySelectorAll('.emotion-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const emotion = e.currentTarget.dataset.emotion;
                this.selectEmotion(emotion);
            });
        });

        // Calendar navigation buttons
        document.getElementById('prevMonth').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            this.renderCalendar();
        });

        document.getElementById('nextMonth').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            this.renderCalendar();
        });
    }

    /* ===================================
       EMOTION SELECTION AND DISPLAY
       =================================== */

    /**
     * Check if user has already selected an emotion today
     */
    checkTodaysEmotion() {
        const today = new Date().toDateString();
        const todaysEmotion = this.emotionData[today];
        
        if (todaysEmotion) {
            // Highlight the selected emotion button
            document.querySelector(`[data-emotion="${todaysEmotion}"]`).classList.add('selected');
            // Display the corresponding message
            this.showMessage(todaysEmotion);
        }
    }

    /**
     * Handle emotion selection
     * @param {string} emotion - Selected emotion type
     */
    selectEmotion(emotion) {
        const today = new Date().toDateString();
        
        // Update UI - remove all selections and highlight current
        document.querySelectorAll('.emotion-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.querySelector(`[data-emotion="${emotion}"]`).classList.add('selected');

        // Store emotion data
        this.emotionData[today] = emotion;
        this.saveEmotionData();

        // Display motivational message
        this.showMessage(emotion);
    }

    /**
     * Display a motivational message based on selected emotion
     * @param {string} emotion - Emotion type to show message for
     */
    showMessage(emotion) {
        const messages = this.messages[emotion];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        // Update message display
        document.getElementById('messageText').textContent = randomMessage;
        document.getElementById('messageContainer').classList.remove('d-none');
    }

    /* ===================================
       CALENDAR RENDERING
       =================================== */

    /**
     * Render the monthly calendar with emotion indicators
     */
    renderCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // Update calendar title
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        document.getElementById('calendarTitle').textContent = `${monthNames[month]} ${year}`;

        // Calculate calendar grid
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        let html = '';
        let date = 1;

        // Generate calendar grid (6 weeks x 7 days)
        for (let i = 0; i < 6; i++) {
            html += '<tr>';
            for (let j = 0; j < 7; j++) {
                if (i === 0 && j < firstDay) {
                    // Empty cells before month starts
                    html += '<td class="calendar-day p-2"></td>';
                } else if (date > daysInMonth) {
                    // Empty cells after month ends
                    html += '<td class="calendar-day p-2"></td>';
                } else {
                    // Days of the current month
                    const dateStr = new Date(year, month, date).toDateString();
                    const emotion = this.emotionData[dateStr];
                    const isToday = dateStr === new Date().toDateString();
                    
                    html += `<td class="calendar-day p-2 text-center ${emotion ? 'has-emotion' : ''} ${isToday ? 'bg-light' : ''}">
                        <div class="fw-semibold">${date}</div>
                        ${emotion ? `<div class="emotion-indicator">${this.emotionEmojis[emotion]}</div>` : ''}
                    </td>`;
                    date++;
                }
            }
            html += '</tr>';
            // Stop generating rows if we've shown all days
            if (date > daysInMonth) break;
        }

        // Update calendar display
        document.getElementById('calendarBody').innerHTML = html;
    }

    /* ===================================
       STATISTICS AND ANALYTICS
       =================================== */

    /**
     * Update statistics display with emotion data
     */
    updateStats() {
        const emotions = Object.values(this.emotionData);
        const emotionCounts = {};
        
        // Count occurrences of each emotion
        emotions.forEach(emotion => {
            emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
        });

        // Generate statistics HTML
        let statsHtml = '';
        Object.entries(emotionCounts).forEach(([emotion, count]) => {
            const percentage = Math.round((count / emotions.length) * 100);
            statsHtml += `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span>${this.emotionEmojis[emotion]} ${emotion.charAt(0).toUpperCase() + emotion.slice(1)}</span>
                    <span class="badge">${count} (${percentage}%)</span>
                </div>
            `;
        });

        // Update statistics display
        document.getElementById('emotionStats').innerHTML = statsHtml || '<p class="text-muted">No data yet. Start checking in!</p>';

        // Update streak counter
        const streak = this.calculateStreak();
        document.getElementById('streakCount').textContent = streak;
    }

    /**
     * Calculate current check-in streak
     * @returns {number} Number of consecutive days with check-ins
     */
    calculateStreak() {
        const today = new Date();
        let streak = 0;
        let currentDate = new Date(today);

        // Count backwards from today until we find a day without check-in
        while (true) {
            const dateStr = currentDate.toDateString();
            if (this.emotionData[dateStr]) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);
            } else {
                break;
            }
        }

        return streak;
    }
}

/* ===================================
   APPLICATION INITIALIZATION
   =================================== */

// Initialize the mental health check-in app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MentalHealthCheckIn();
});