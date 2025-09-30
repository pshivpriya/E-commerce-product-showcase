// Scroll to Categories
function exploreProducts() {
    window.scrollTo({
        top: document.querySelector(".features").offsetTop,
        behavior: "smooth"
    });
}

// Create Modal dynamically
const modal = document.createElement('div');
modal.classList.add('modal');
modal.innerHTML = `
  <div class="modal-content">
    <span class="close">&times;</span>
    <img id="modalImg" src="" alt="Product Image">
    <h3 id="modalTitle"></h3>
    <p id="modalDesc"></p>
  </div>
`;
document.body.appendChild(modal);

const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeBtn = document.querySelector('.close');

// Show modal when a product is clicked
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        const img = card.dataset.img;
        const title = card.dataset.title;
        const desc = card.dataset.desc;

        modalImg.src = img;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;

        modal.style.display = 'block';
    });
});


// Close modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal if clicked outside content
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
