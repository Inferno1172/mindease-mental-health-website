class MentalHealthCheckIn {
    constructor() {
        this.emotionData = this.loadEmotionData();
        this.currentDate = new Date();
        this.currentView = 'checkin';
        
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

        this.emotionEmojis = {
            excited: '🤩',
            happy: '😊',
            neutral: '😐',
            anxious: '😰',
            sad: '😢',
            angry: '😠',

        };

        this.init();
    }

    loadEmotionData() {
        try {
            const saved = localStorage.getItem('mentalHealthEmotions');
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.error('Error loading emotion data:', error);
            return {};
        }
    }

    saveEmotionData() {
        try {
            localStorage.setItem('mentalHealthEmotions', JSON.stringify(this.emotionData));
        } catch (error) {
            console.error('Error saving emotion data:', error);
        }
    }

    init() {
        this.bindEvents();
        this.renderCalendar();
        this.updateStats();
        this.checkTodaysEmotion(); // Check if user already selected emotion today
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('#mainNav .nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = e.target.closest('.nav-link').dataset.view;
                this.switchView(view);
            });
        });

        // Emotion buttons
        document.querySelectorAll('.emotion-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const emotion = e.currentTarget.dataset.emotion;
                this.selectEmotion(emotion);
            });
        });

        // Calendar navigation
        document.getElementById('prevMonth').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            this.renderCalendar();
        });

        document.getElementById('nextMonth').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            this.renderCalendar();
        });
    }

    switchView(view) {
        // Update navigation
        document.querySelectorAll('#mainNav .nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.view-content').forEach(content => {
            content.classList.add('d-none');
        });
        document.getElementById(`${view}View`).classList.remove('d-none');

        this.currentView = view;

        // Refresh view-specific content
        if (view === 'calendar') {
            this.renderCalendar();
        } else if (view === 'stats') {
            this.updateStats();
        }
    }

    selectEmotion(emotion) {
        const today = new Date().toDateString();
        
        // Update UI
        document.querySelectorAll('.emotion-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.querySelector(`[data-emotion="${emotion}"]`).classList.add('selected');

        // Store emotion
        this.emotionData[today] = emotion;
        this.saveEmotionData(); // Save to localStorage

        // Show message
        this.showMessage(emotion);
    }

    showMessage(emotion) {
        const messages = this.messages[emotion];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        document.getElementById('messageText').textContent = randomMessage;
        document.getElementById('messageContainer').classList.remove('d-none');
    }

    renderCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // Update title
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        document.getElementById('calendarTitle').textContent = `${monthNames[month]} ${year}`;

        // Generate calendar
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        let html = '';
        let date = 1;

        for (let i = 0; i < 6; i++) {
            html += '<tr>';
            for (let j = 0; j < 7; j++) {
                if (i === 0 && j < firstDay) {
                    html += '<td class="calendar-day p-2"></td>';
                } else if (date > daysInMonth) {
                    html += '<td class="calendar-day p-2"></td>';
                } else {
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
            if (date > daysInMonth) break;
        }

        document.getElementById('calendarBody').innerHTML = html;
    }

    updateStats() {
        const emotions = Object.values(this.emotionData);
        const emotionCounts = {};
        
        // Count emotions
        emotions.forEach(emotion => {
            emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
        });

        // Display emotion stats
        let statsHtml = '';
        Object.entries(emotionCounts).forEach(([emotion, count]) => {
            const percentage = Math.round((count / emotions.length) * 100);
            statsHtml += `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span>${this.emotionEmojis[emotion]} ${emotion.charAt(0).toUpperCase() + emotion.slice(1)}</span>
                    <span class="badge bg-primary">${count} (${percentage}%)</span>
                </div>
            `;
        });

        document.getElementById('emotionStats').innerHTML = statsHtml || '<p class="text-muted">No data yet. Start checking in!</p>';

        // Calculate streak
        const streak = this.calculateStreak();
        document.getElementById('streakCount').textContent = streak;
    }

    calculateStreak() {
        const today = new Date();
        let streak = 0;
        let currentDate = new Date(today);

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

    // Initialize the app
    document.addEventListener('DOMContentLoaded', () => {
    new MentalHealthCheckIn();
});