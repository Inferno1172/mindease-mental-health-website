class BreathingTimer {
constructor() {
    this.isRunning = false;
    this.currentPhase = 'ready'; // ready, inhale, hold, exhale
    this.phaseTime = 0;
    this.totalTime = 60; // 1 minute
    this.elapsedTime = 0;
    this.cycleCount = 0;
    this.maxCycles = 3; // Approximately 1 minute
    
    this.phases = {
        inhale: { duration: 4, text: 'Breathe In', color: 'inhale' },
        hold: { duration: 7, text: 'Hold', color: 'hold' },
        exhale: { duration: 8, text: 'Breathe Out', color: 'exhale' }
    };
    
    this.initElements();
    this.bindEvents();
}

initElements() {
    this.circle = document.getElementById('breathing-circle');
    this.counter = document.getElementById('phase-counter');
    this.instruction = document.getElementById('instruction-text');
    this.startBtn = document.getElementById('start-btn');
    this.resetBtn = document.getElementById('reset-btn');
    this.progressFill = document.getElementById('progress-fill');
    this.cycleDisplay = document.getElementById('cycle-count');
    this.timeDisplay = document.getElementById('time-remaining');
    
    this.steps = {
        inhale: document.getElementById('inhale-step'),
        hold: document.getElementById('hold-step'),
        exhale: document.getElementById('exhale-step')
    };
}

bindEvents() {
    this.startBtn.addEventListener('click', () => this.toggleSession());
    this.resetBtn.addEventListener('click', () => this.resetSession());
}

toggleSession() {
    if (this.isRunning) {
        this.pauseSession();
    } else {
        this.startSession();
    }
}

startSession() {
    this.isRunning = true;
    this.startBtn.textContent = 'Pause';
    this.startBtn.className = 'btn btn-danger btn-lg rounded-pill px-4 me-2';
    
    if (this.currentPhase === 'ready') {
        this.startBreathingCycle();
    }
    
    this.timer = setInterval(() => this.updateTimer(), 100);
}

pauseSession() {
    this.isRunning = false;
    this.startBtn.textContent = 'Resume';
    this.startBtn.className = 'btn btn-outline-dark btn-lg rounded-pill px-4 me-2';
    clearInterval(this.timer);
}

resetSession() {
    this.isRunning = false;
    this.currentPhase = 'ready';
    this.phaseTime = 0;
    this.elapsedTime = 0;
    this.cycleCount = 0;
    
    clearInterval(this.timer);
    
    this.startBtn.textContent = 'Start Session';
    this.startBtn.className = 'btn btn-outline-dark btn-lg rounded-pill px-4 me-2';
    
    this.updateDisplay();
    this.resetVisuals();
}

startBreathingCycle() {
    this.currentPhase = 'inhale';
    this.phaseTime = 0;
    this.updateDisplay();
}

updateTimer() {
    this.phaseTime += 0.1;
    this.elapsedTime += 0.1;
    
    const currentPhaseDuration = this.phases[this.currentPhase]?.duration || 0;
    
    if (this.phaseTime >= currentPhaseDuration) {
        this.nextPhase();
    }
    
    this.updateDisplay();
    this.updateProgress();
    
    // Check if session is complete
    if (this.elapsedTime >= this.totalTime) {
        this.completeSession();
    }
}

nextPhase() {
    if (this.currentPhase === 'inhale') {
        this.currentPhase = 'hold';
    } else if (this.currentPhase === 'hold') {
        this.currentPhase = 'exhale';
    } else if (this.currentPhase === 'exhale') {
        this.cycleCount++;
        this.currentPhase = 'inhale';
    }
    
    this.phaseTime = 0;
}

updateDisplay() {
    if (this.currentPhase === 'ready') {
        this.counter.textContent = '';
        this.instruction.textContent = 'Press Start';
        this.resetVisuals();
    } else {
        const phase = this.phases[this.currentPhase];
        const remaining = Math.ceil(phase.duration - this.phaseTime);
        
        this.counter.textContent = Math.max(0, remaining);
        this.instruction.textContent = phase.text;
        
        // Update circle
        this.circle.className = `breathing-circle bg-white border border-3 border-secondary rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center ${phase.color}`;
        
        // Update step highlights
        this.resetStepHighlights();
        this.steps[this.currentPhase].classList.add('active', 'bg-light', 'border-dark');
    }
    
    // Update session info
    this.cycleDisplay.textContent = `Cycle: ${this.cycleCount}/${this.maxCycles}`;
    const remainingTime = Math.max(0, this.totalTime - this.elapsedTime);
    const minutes = Math.floor(remainingTime / 60);
    const seconds = Math.floor(remainingTime % 60);
    this.timeDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

updateProgress() {
    const progress = (this.elapsedTime / this.totalTime) * 100;
    this.progressFill.style.width = Math.min(100, progress) + '%';
}

resetVisuals() {
    this.circle.className = 'breathing-circle bg-white border border-3 border-secondary rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center';
    this.resetStepHighlights();
    this.progressFill.style.width = '0%';
}

resetStepHighlights() {
    Object.values(this.steps).forEach(step => {
        step.classList.remove('active', 'bg-light', 'border-dark');
        step.className = 'step bg-white p-3 rounded-3 border border-2 text-center';
    });
}

completeSession() {
    this.isRunning = false;
    clearInterval(this.timer);
    
    this.instruction.textContent = 'Session Complete!';
    this.counter.textContent = '✓';
    this.startBtn.textContent = 'Start New Session';
    this.startBtn.className = 'btn btn-outline-dark btn-lg rounded-pill px-4 me-2';
    
    // Celebration effect with Bootstrap classes
    this.circle.className = 'breathing-circle bg-light border border-3 border-success rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center';
}
}

// Initialize the breathing timer when page loads
document.addEventListener('DOMContentLoaded', () => {
new BreathingTimer();
});