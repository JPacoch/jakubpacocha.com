(function () {
  try {
    var saved = localStorage.getItem('jp-theme');
    if (saved !== 'light') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
