// const faqBtn = document.querySelector(".faq-question");
// const answer = document.querySelector(".faq-answer");
// const arrow = document.querySelector(".arrow");

// faqBtn.addEventListener("click", () => {
//   if (answer.style.maxHeight) {
//     answer.style.maxHeight = null;
//     arrow.style.transform = "rotate(0deg)";
//   } else {
//     answer.style.maxHeight = answer.scrollHeight + "px";
//     arrow.style.transform = "rotate(180deg)";
//   }
// });

const modal = document.getElementById("validationModal");
const closeBtn = document.getElementById("closeModal");
const form = document.getElementById("modalForm");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
let lastScrollY = window.scrollY;


window.addEventListener("load", () => {
  const isSignedIn = localStorage.getItem("signedIn");

  if (!isSignedIn) {
    modal.classList.add("show");
  }
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});


togglePassword.addEventListener("click", () => {
  password.type = password.type === "password" ? "text" : "password";
});


form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const passValue = password.value.trim();

  if (!name || !email || !passValue) {
    alert("All fields are required!");
    return;
  }

  if (passValue.length < 6) {
    alert("Password must be at least 6 characters!");
    return;
  }

  
  localStorage.setItem("signedIn", "true");

  alert("Registration successful! 🥳");
  form.reset();
  modal.classList.remove("show");
});


window.addEventListener("scroll", () => {
  const isSignedIn = localStorage.getItem("signedIn");

  if (isSignedIn) return;

  if (window.scrollY < lastScrollY) {
    modal.classList.remove("show");
  }

  lastScrollY = window.scrollY;
});



const faqs = document.querySelectorAll(".faq-item");

faqs.forEach(item => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  const arrow = item.querySelector(".arrow");

  question.addEventListener("click", () => {
    const open = answer.style.maxHeight;

    faqs.forEach(i => {
      i.querySelector(".faq-answer").style.maxHeight = null;
      i.querySelector(".arrow").style.transform = "rotate(0deg)";
    });

    if (!open) {
      answer.style.maxHeight = answer.scrollHeight + "px";
      arrow.style.transform = "rotate(180deg)";
    }
  });
});

document.getElementById('free-trial').addEventListener('click', ()=> {
    setTimeout(()=> {
      window.location.href = 'free.html';
    }, 500);
});