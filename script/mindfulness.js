/* ===================================
   BREATHING TIMER CLASS
   Interactive breathing exercise with guided timing and visual feedback
   =================================== */

class BreathingTimer {
    /* ===================================
       CONSTRUCTOR AND INITIALIZATION
       =================================== */

    constructor() {
        // Timer state management
        this.isRunning = false;
        this.currentPhase = 'ready'; // Current breathing phase: ready, inhale, hold, exhale
        this.phaseTime = 0; // Time elapsed in current phase (seconds)
        this.totalTime = 60; // Total session duration (1 minute)
        this.elapsedTime = 0; // Total elapsed time in session
        this.cycleCount = 0; // Number of completed breathing cycles
        this.maxCycles = 3; // Target number of cycles (approximately 1 minute)
        
        // Define breathing phases with timing and visual properties
        this.phases = {
            inhale: { 
                duration: 4, 
                text: 'Breathe In', 
                color: 'inhale' 
            },
            hold: { 
                duration: 7, 
                text: 'Hold', 
                color: 'hold' 
            },
            exhale: { 
                duration: 8, 
                text: 'Breathe Out', 
                color: 'exhale' 
            }
        };
        
        // Initialize DOM elements and bind events
        this.initElements();
        this.bindEvents();
    }

    /* ===================================
       DOM ELEMENT INITIALIZATION
       =================================== */

    /**
     * Initialize references to all required DOM elements
     */
    initElements() {
        // Main breathing interface elements
        this.circle = document.getElementById('breathing-circle');
        this.counter = document.getElementById('phase-counter');
        this.instruction = document.getElementById('instruction-text');
        
        // Control buttons
        this.startBtn = document.getElementById('start-btn');
        this.resetBtn = document.getElementById('reset-btn');
        
        // Progress tracking elements
        this.progressFill = document.getElementById('progress-fill');
        this.cycleDisplay = document.getElementById('cycle-count');
        this.timeDisplay = document.getElementById('time-remaining');
        
        // Step indicator elements for visual feedback
        this.steps = {
            inhale: document.getElementById('inhale-step'),
            hold: document.getElementById('hold-step'),
            exhale: document.getElementById('exhale-step')
        };
    }

    /* ===================================
       EVENT BINDING
       =================================== */

    /**
     * Bind event listeners to control buttons
     */
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.toggleSession());
        this.resetBtn.addEventListener('click', () => this.resetSession());
    }

    /* ===================================
       SESSION CONTROL METHODS
       =================================== */

    /**
     * Toggle between start/pause states
     */
    toggleSession() {
        if (this.isRunning) {
            this.pauseSession();
        } else {
            this.startSession();
        }
    }

    /**
     * Start or resume the breathing session
     */
    startSession() {
        // Update running state
        this.isRunning = true;
        
        // Update start button to show pause state
        this.startBtn.textContent = 'Pause';
        this.startBtn.className = 'btn btn-danger btn-lg rounded-pill px-4 me-2';
        
        // Initialize breathing cycle if starting fresh
        if (this.currentPhase === 'ready') {
            this.startBreathingCycle();
        }
        
        // Start main timer loop (updates every 100ms for smooth animation)
        this.timer = setInterval(() => this.updateTimer(), 100);
    }

    /**
     * Pause the current breathing session
     */
    pauseSession() {
        // Update running state
        this.isRunning = false;
        
        // Update button to show resume state
        this.startBtn.textContent = 'Resume';
        this.startBtn.className = 'btn btn-outline-dark btn-lg rounded-pill px-4 me-2';
        
        // Stop the timer
        clearInterval(this.timer);
    }

    /**
     * Reset the entire session to initial state
     */
    resetSession() {
        // Reset all state variables
        this.isRunning = false;
        this.currentPhase = 'ready';
        this.phaseTime = 0;
        this.elapsedTime = 0;
        this.cycleCount = 0;
        
        // Clear any running timer
        clearInterval(this.timer);
        
        // Reset button to initial state
        this.startBtn.textContent = 'Start Session';
        this.startBtn.className = 'btn btn-outline-dark btn-lg rounded-pill px-4 me-2';
        
        // Update display and reset visual elements
        this.updateDisplay();
        this.resetVisuals();
    }

    /* ===================================
       BREATHING CYCLE MANAGEMENT
       =================================== */

    /**
     * Initialize a new breathing cycle starting with inhale phase
     */
    startBreathingCycle() {
        this.currentPhase = 'inhale';
        this.phaseTime = 0;
        this.updateDisplay();
    }

    /**
     * Main timer update function - called every 100ms during active session
     */
    updateTimer() {
        // Increment phase and total elapsed time
        this.phaseTime += 0.1;
        this.elapsedTime += 0.1;
        
        // Get duration for current breathing phase
        const currentPhaseDuration = this.phases[this.currentPhase]?.duration || 0;
        
        // Check if current phase is complete
        if (this.phaseTime >= currentPhaseDuration) {
            this.nextPhase();
        }
        
        // Update all display elements
        this.updateDisplay();
        this.updateProgress();
        
        // Check if entire session is complete
        if (this.elapsedTime >= this.totalTime) {
            this.completeSession();
        }
    }

    /**
     * Advance to the next breathing phase in the cycle
     */
    nextPhase() {
        if (this.currentPhase === 'inhale') {
            this.currentPhase = 'hold';
        } else if (this.currentPhase === 'hold') {
            this.currentPhase = 'exhale';
        } else if (this.currentPhase === 'exhale') {
            // Complete one full cycle and start next
            this.cycleCount++;
            this.currentPhase = 'inhale';
        }
        
        // Reset phase timer for new phase
        this.phaseTime = 0;
    }

    /* ===================================
       DISPLAY UPDATE METHODS
       =================================== */

    /**
     * Update all visual display elements based on current state
     */
    updateDisplay() {
        if (this.currentPhase === 'ready') {
            // Ready state - show initial instructions
            this.counter.textContent = '';
            this.instruction.textContent = 'Press Start';
            this.resetVisuals();
        } else {
            // Active breathing phase - show countdown and instructions
            const phase = this.phases[this.currentPhase];
            const remaining = Math.ceil(phase.duration - this.phaseTime);
            
            // Update countdown timer and instruction text
            this.counter.textContent = Math.max(0, remaining);
            this.instruction.textContent = phase.text;
            
            // Update breathing circle with phase-specific styling
            this.circle.className = `breathing-circle bg-white border border-3 border-secondary rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center ${phase.color}`;
            
            // Highlight current step in visual indicator
            this.resetStepHighlights();
            this.steps[this.currentPhase].classList.add('active', 'bg-light', 'border-dark');
        }
        
        // Update session progress information
        this.cycleDisplay.textContent = `Cycle: ${this.cycleCount}/${this.maxCycles}`;
        
        // Calculate and display remaining time in MM:SS format
        const remainingTime = Math.max(0, this.totalTime - this.elapsedTime);
        const minutes = Math.floor(remainingTime / 60);
        const seconds = Math.floor(remainingTime % 60);
        this.timeDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    /**
     * Update the progress bar based on elapsed time
     */
    updateProgress() {
        const progress = (this.elapsedTime / this.totalTime) * 100;
        this.progressFill.style.width = Math.min(100, progress) + '%';
    }

    /**
     * Reset all visual elements to their default state
     */
    resetVisuals() {
        // Reset breathing circle to default appearance
        this.circle.className = 'breathing-circle bg-white border border-3 border-secondary rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center';
        
        // Reset step highlights
        this.resetStepHighlights();
        
        // Reset progress bar
        this.progressFill.style.width = '0%';
    }

    /**
     * Remove active styling from all step indicators
     */
    resetStepHighlights() {
        Object.values(this.steps).forEach(step => {
            // Remove active state classes
            step.classList.remove('active', 'bg-light', 'border-dark');
            
            // Reset to default step styling
            step.className = 'step bg-white p-3 rounded-3 border border-2 text-center';
        });
    }

    /* ===================================
       SESSION COMPLETION
       =================================== */

    /**
     * Handle session completion with celebration effects
     */
    completeSession() {
        // Stop timer and update state
        this.isRunning = false;
        clearInterval(this.timer);
        
        // Update display for completion state
        this.instruction.textContent = 'Session Complete!';
        this.counter.textContent = '✓';
        this.startBtn.textContent = 'Start New Session';
        this.startBtn.className = 'btn btn-outline-dark btn-lg rounded-pill px-4 me-2';
        
        // Apply success styling to breathing circle for celebration effect
        this.circle.className = 'breathing-circle bg-light border border-3 border-success rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center';
    }
}

/* ===================================
   INITIALIZATION
   =================================== */

// Initialize the breathing timer when DOM content is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    new BreathingTimer();
});