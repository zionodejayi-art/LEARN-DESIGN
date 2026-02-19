// Navigation links and their targets
const navLinks = [
  { id: 'home', href: 'index.html' },
  { id: 'my-courses', href: 'my-courses.html' },
  { id: 'tutorials', href: 'tutorials.html' },
  { id: 'about', href: 'about.html' },
  { id: 'pricing', href: 'pricing.html' }
];

// Loop through each link and assign delayed navigation
navLinks.forEach(link => {
  const element = document.getElementById(link.id);
  if (element) {
    element.addEventListener('click', () => {
      setTimeout(() => {
        window.location.href = link.href;
      }, 500); // 0.5s delay
    });
  }
});
