// v55: only sets the night flag used by the home styles (old logo and motes removed)
(function () {
  const h = new Date().getHours(); if (/tod=night/.test(location.hash) || h >= 19 || h < 7) document.documentElement.classList.add('n44');
  const t = setInterval(() => { if (document.body) { if (document.documentElement.classList.contains('n44')) document.body.classList.add('n44'); clearInterval(t); } }, 100);
})();
