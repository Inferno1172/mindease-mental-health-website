// Card data object - just add/remove items here
const cardData = [
    {
        title: "Mental Wellness",
        content: "Discover techniques for better mental health and emotional balance.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
        category: "Health",
        link: "#wellness"
    },
    {
        title: "Meditation Guide",
        content: "Learn the fundamentals of mindfulness and meditation practices.",
        image: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&h=300&fit=crop",
        category: "Mindfulness",
        link: "#meditation"
    },
    {
        title: "Stress Relief",
        content: "Effective strategies to manage and reduce daily stress levels.",
        image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=300&fit=crop",
        category: "Wellness",
        link: "#stress"
    },
    {
        title: "Positive Thinking",
        content: "Transform your mindset with proven positive psychology techniques.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
        category: "Psychology",
        link: "#positive"
    },
    {
        title: "Sleep Better",
        content: "Improve your sleep quality with these evidence-based tips.",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&h=300&fit=crop",
        category: "Health",
        link: "#sleep"
    },
    {
        title: "Breathing Techniques",
        content: "Master simple breathing exercises for instant calm and focus.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68e71?w=400&h=300&fit=crop",
        category: "Mindfulness",
        link: "#breathing"
    }
];

// Function to create HTML for a single card
function createCard(card) {
    return `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="card h-100 shadow-sm">
                <img src="${card.image}" class="card-img-top" alt="${card.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${card.title}</h5>
                    <p class="card-text">${card.content}</p>
                    <div class="mt-auto">
                        <span class="badge bg-primary mb-3">${card.category}</span>
                        <a href="${card.link}" class="btn btn-primary w-100">Learn More</a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Function to render all cards
function renderCards() {
    const container = document.getElementById('card-container');
    const cardsHTML = cardData.map(createCard).join('');
    container.innerHTML = cardsHTML;
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', renderCards);