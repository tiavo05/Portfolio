import './style.css'

const menuBtn = document.getElementById('menu-btn')
const mobileMenu = document.getElementById('mobile-menu')

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden')

    menuBtn.innerHTML = mobileMenu.classList.contains('hidden')
      ? '☰'
      : '✕'
  })
}