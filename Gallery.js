const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const counter = document.getElementById('counter');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentIndex = 0;
let visibleItems = Array.from(galleryItems);

// Lightbox Open
galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    visibleItems = Array.from(document.querySelectorAll('.gallery-item:not(.hide)'));
    currentIndex = visibleItems.indexOf(item);
    openLightbox();
  });
});

function openLightbox() {
  const img = visibleItems[currentIndex].querySelector('img');
  lightboxImg.src = img.src;
  lightbox.classList.add('active');
  updateCounter();
}

function updateCounter() {
  counter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
}

// Close Lightbox
closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (e) => {
  if(e.target === lightbox) lightbox.classList.remove('active');
});

// JS Navigation: Next/Prev
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  openLightbox();
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  openLightbox();
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  if(!lightbox.classList.contains('active')) return;
  if(e.key === 'Escape') lightbox.classList.remove('active');
  if(e.key === 'ArrowRight') nextBtn.click();
  if(e.key === 'ArrowLeft') prevBtn.click();
});

// Bonus: Image Categories/Filter
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    galleryItems.forEach(item => {
      if(filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hide');
      } else {
        item.classList.add('hide');
      }
    });
  });
});