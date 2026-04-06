const navbar = document.querySelector('.navbar-pcc');

window.addEventListener('scroll', () => {
  if (!navbar) return;

  if (window.scrollY > 30) {
    navbar.style.background = 'rgba(8,12,18,.96)';
    navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,.12)';
  } else {
    navbar.style.background = 'rgba(10,14,19,.90)';
    navbar.style.boxShadow = 'none';
  }
});