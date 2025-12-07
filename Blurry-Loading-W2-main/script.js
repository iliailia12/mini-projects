const loadText = document.querySelector('.loading-text');
const bg = document.querySelector('.bg');

let load = 0;

function update() {
  load++;
  if (load <= 100) {
    loadText.textContent = load + '%';
    loadText.style.opacity = 1 - load / 100;
    bg.style.filter = 'blur(' + (30 - load * 0.3) + 'px)';
    setTimeout(update, 30);
  }
}

update();