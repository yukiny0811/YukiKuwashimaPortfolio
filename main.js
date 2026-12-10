// Switches between the English and Japanese versions of the slides.
document.querySelectorAll('[data-set-lang]').forEach(function (button) {
  button.addEventListener('click', function () {
    var lang = button.getAttribute('data-set-lang');
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('lang', lang);
    } catch (e) {}
  });
});
