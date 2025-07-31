const cardData = [
  {
    title: "Reliable Insights",
    content: "Get well-researched guidance to help you make thoughtful life and wellness choices.",
    image: "https://cdn-icons-png.flaticon.com/512/3588/3588592.png" // Research/analysis with magnifying glass and data
  },
  {
    title: "Grow with Confidence", 
    content: "Strengthen your emotional skills and resilience to thrive in everyday challenges.",
    image: "https://cdn-icons-png.flaticon.com/512/3588/3588435.png" // Person growing/climbing upward with confidence
  },
  {
    title: "Feel Better Daily",
    content: "Discover tools and practices that boost your mental well-being and help others too.",
    image: "https://cdn-icons-png.flaticon.com/512/2936/2936760.png" // Calendar with wellness activities/daily routine
  },
  {
    title: "Dependable Support",
    content: "Access 24/7 help and encouragement whenever you need someone to lean on.",
    image: "https://cdn-icons-png.flaticon.com/512/3588/3588520.png" // 24/7 customer service/headset support
  }
];

function renderCards() {
  const container = document.getElementById('card-container');
  container.innerHTML = cardData.map(card => `
    <div class="col-md-6 col-lg-3 d-flex flex-column align-items-center">
      <div class="icon-box">
        <img src="${card.image}" alt="${card.title}">
      </div>
      <div class="card-text-block">
        <h5>${card.title}</h5>
        <p>${card.content}</p>
      </div>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', renderCards);
