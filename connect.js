document.addEventListener("DOMContentLoaded", function () {

  const navLinks = [
    { id: 'home', href: 'index.html' },
    { id: 'my-courses', href: 'my-courses.html' },
    { id: 'pricing', href: 'pricing.html' }
  ];

  navLinks.forEach(link => {
    const element = document.getElementById(link.id);

    if (element) {
      element.addEventListener('click', function () {
        setTimeout(() => {
          window.location.href = link.href;
        }, 500);
      });
    }
  });

});