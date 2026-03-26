// Modal functionality
document.addEventListener('DOMContentLoaded', () => {
    const contactModal = new bootstrap.Modal(document.getElementById('contactModal'));
    document.getElementById('openModalBtn').addEventListener('click', () => contactModal.show());

    // Section fade-in on scroll
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));
});





const scrollContainer = document.querySelector('#supplies .row');
let scrollAmount = 0;
const speed = 0.5; // adjust speed

function autoScroll() {
  scrollAmount += speed;

  // Reset scroll when end reached
  if (scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
    scrollAmount = 0;
  }

  scrollContainer.scrollLeft = scrollAmount;
}

// Run the scroll every 20ms
setInterval(autoScroll, 20);




