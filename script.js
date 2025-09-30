// DARK/LIGHT THEME TOGGLE
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// EDITABLE ABOUT ME SECTION
const editBtn = document.getElementById('edit-btn');
const aboutText = document.getElementById('about-text');

editBtn.addEventListener('click', () => {
  if(aboutText.isContentEditable){
    aboutText.contentEditable = "false";
    editBtn.textContent = "Edit";
  } else {
    aboutText.contentEditable = "true";
    aboutText.focus();
    editBtn.textContent = "Save";
  }
});
