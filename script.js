// 3+, 195+, 24+ number counting animation
document.querySelectorAll('.count').forEach(function(el) {
  var target = parseInt(el.getAttribute('data-target'));
  var n = 0;
  var timer = setInterval(function() {
    n += Math.ceil(target / 60);
    if (n >= target) {
      n = target;
      clearInterval(timer);
    }
    el.textContent = n + '+';
  }, 25);
});

// Menu click korle smooth scroll hobe
document.querySelectorAll('a[href^="#"]').forEach(function(link) {
  link.addEventListener('click', function(e) {
    var id = link.getAttribute('href');
    if (id.length > 1) {
      var section = document.querySelector(id);
      if (section) {
        e.preventDefault();
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

console.log('AHR Creatives loaded');
