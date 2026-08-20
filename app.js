let darkModeBtn = document.querySelector('.darkModeBtn');
let body = document.querySelector('body');
let heading = document.querySelector('.darkMood h2');

darkModeBtn.addEventListener('click', () => {
  body.classList.toggle('dark');

  if (body.classList.contains('dark')) {
    heading.textContent = 'Dark Mood';
  } else {
    heading.textContent = 'Light Mood';
  }
});
