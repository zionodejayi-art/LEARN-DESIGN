// Home link
const homeLink = document.getElementById('home');
if(homeLink) {
  homeLink.addEventListener('click', () => {
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 500); // 0.5s delay
  });
}



// Get toggle buttons
const monthlyBtn = document.getElementById('monthlyBtn');
const yearlyBtn = document.getElementById('yearlyBtn');
const pricingToggle = document.getElementById('pricingToggle');

// Prices for Monthly and Yearly
const prices = {
  free: { monthly: 0, yearly: 0 },
  pro: { monthly: 29, yearly: 29 * 12 * 0.83 }, // Save 17% for yearly
  enterprise: { monthly: 99, yearly: 99 * 12 * 0.83 }
};

// Get all price elements
const freePriceEl = document.querySelector('.card:nth-child(1) .price');
const proPriceEl = document.querySelector('.card.pro .price');
const enterprisePriceEl = document.querySelector('.card:nth-child(3) .price');

// Animate number function
function animatePrice(element, start, end, duration, periodText) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const current = Math.floor(progress * (end - start) + start);
    element.innerHTML = `$${current} <span>${periodText}</span>`;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Function to update prices
function updatePrices(plan) {
  const period = plan === 'monthly' ? '/mo' : '/yr';
  animatePrice(freePriceEl, parseInt(freePriceEl.textContent) || 0, prices.free[plan], 500, period);
  animatePrice(proPriceEl, parseInt(proPriceEl.textContent) || 0, prices.pro[plan], 500, period);
  animatePrice(enterprisePriceEl, parseInt(enterprisePriceEl.textContent) || 0, prices.enterprise[plan], 500, period);
}

// Event listeners
monthlyBtn.addEventListener('click', () => {
  pricingToggle.classList.remove('yearly');
  monthlyBtn.classList.add('active');
  yearlyBtn.classList.remove('active');
  updatePrices('monthly');
});

yearlyBtn.addEventListener('click', () => {
  pricingToggle.classList.add('yearly');
  yearlyBtn.classList.add('active');
  monthlyBtn.classList.remove('active');
  updatePrices('yearly');
});

// Initialize default prices
updatePrices('monthly');

