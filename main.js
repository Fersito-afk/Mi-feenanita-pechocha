const init = async () => {
  try {
    const response = await fetch('./data.json');
    const data = await response.json();
    renderContent(data);
    createHearts();
    lucide.createIcons();
  } catch (error) {
    console.error(error);
  }
};

const renderContent = (data) => {
  document.getElementById('main-title').textContent = data.title;
  
  const phrasesContainer = document.getElementById('phrases-container');
  data.phrases.forEach(phrase => {
    const p = document.createElement('p');
    p.className = 'text-xl md:text-2xl text-purple-800 font-medium tracking-wide';
    p.textContent = phrase;
    phrasesContainer.appendChild(p);
  });

  document.getElementById('gallery-title').textContent = data.gallery_title;

  const galleryContainer = document.getElementById('gallery-container');
  data.gallery.forEach(item => {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.className = 'gallery-img w-64 h-64 object-cover rounded-2xl border-4 border-yellow-400 shadow-lg';
    galleryContainer.appendChild(img);
  });

  document.getElementById('footer-text').textContent = data.footer;
};

const createHearts = () => {
  const container = document.getElementById('hearts-container');
  const symbols = ['💖', '💕', '✨', '🌸'];
  const heartCount = 20;

  for (let i = 0; i < heartCount; i++) {
    const el = document.createElement('div');
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    el.textContent = symbol;
    el.className = 'heart-float text-2xl select-none';
    
    const left = Math.random() * 100;
    const duration = 10 + Math.random() * 15;
    const delay = Math.random() * 10;
    
    el.style.left = `${left}%`;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;
    
    container.appendChild(el);
  }
};

document.addEventListener('DOMContentLoaded', init);
