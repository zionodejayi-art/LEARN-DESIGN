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

// const displayMovies = async()=>{
//   try{
//     const response = await fetch("movies.json");
//   } catch {

//   }
// }

const courses = [
  {
    "id": 1,
    "image": "graphics.jpg",
    "videoUrl": "https://www.youtube.com/embed/g7KhDLVVmLI?si=XpRgfG29979iTxOi",
    "courseTitle": "Logo Design Masterclass",
    "description": "Learn to create professional logos from concept to final design using industry-standard...",
    "duration": 20,
    "courseLevl": "Intermediate"
  },
  {
    "id": 2,
    "image": "the-new-york-public-library-6V7sjzw4zMU-unsplash.jpg",
    "videoUrl": "https://www.youtube.com/embed/GJtgUdsiJVI?si=QAvxX--Q2fHQyP3M",
    "courseTitle": "Color Theory Essentials",
    "description": "Master color psychology and create harmoniouspalettes that elevate your designs.",
    "duration": 20,
    "courseLevl": "Beginner"
  },
  {
    "id": 3,
    "image": "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
    "videoUrl": "https://www.youtube.com/embed/8P_WODY1c74?si=Ba5Rk48bCbcqBY4I",
    "courseTitle": "Graphics Basics",
    "description": "Learn to create professional logos from concept to final design using industry-standard...",
    "duration": 20,
    "courseLevl": "Intermediate"
  },
  {
    "id": 4,
    "image": "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
    "videoUrl": "https://www.youtube.com/embed/8P_WODY1c74?si=Ba5Rk48bCbcqBY4I",
    "courseTitle": "Digital Illustration Basics",
    "description": "Start your illustration journey with fundamental techniques and digital drawing tools.",
    "duration": 20,
    "courseLevl": "Beginner"
  },
  {
    "id": 5,
    "image": "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
    "videoUrl": "https://www.youtube.com/embed/8P_WODY1c74?si=Ba5Rk48bCbcqBY4I",
    "courseTitle": "Branding & Identity Design",
    "description": "Build complete brand identities from strategy to execution, including logo systems and guidelines.",
    "duration": 20,
    "courseLevl": "Advanced"
  },
  {
    "id": 6,
    "image": "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
    "videoUrl": "https://www.youtube.com/embed/8P_WODY1c74?si=Ba5Rk48bCbcqBY4I",
    "courseTitle": "Graphic Design Fundamentals",
    "description": "Comprehensive introduction to graphic design principles, tools, and best practices for beginners.",
    "duration": 20,
    "courseLevl": "Beginner"
  }
];

const container = document.getElementById('video-section');
const modal = document.getElementById('video-modal');
const modalIframe = modal.querySelector('iframe');
const closeBtn = modal.querySelector('.close-btn');

// Dynamically create cards
courses.forEach(course => {
  const card = document.createElement('div');
  card.classList.add('video');
  card.innerHTML = `
    <div class="lite">
      <i class="fa-solid fa-play "></i>
      <img src="/assets/${course.image}" alt="${course.courseTitle}" class="dell"/>
    </div>
    <h3>${course.courseTitle}</h3>
    <p>${course.description}</p>
    <p class="flex">
      <span><i class="fa-regular fa-clock"></i> ${course.duration} min</span>
      <span><i class="fa-solid fa-chart-column"></i> ${course.courseLevl}</span>
    </p>
    <button class="enroll-btn">Enroll Now</button>
  `;

  // Add click to play video in modal
  card.querySelector('.fa-play').addEventListener('click', () => {
    modal.style.display = 'flex';
    modalIframe.src = course.videoUrl + "?autoplay=1";
  });

  container.appendChild(card);
});

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
  modalIframe.src = '';
});

// Close modal when clicking outside iframe
modal.addEventListener('click', e => {
  if(e.target === modal){
    modal.style.display = 'none';
    modalIframe.src = '';
  }
});


const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navLinks");
const icon = menuToggle.querySelector("i");

// Toggle mobile menu
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");

  if (navMenu.classList.contains("show")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});


// ====== PAGE NAVIGATION WITH DELAY ======

// const navLinks = [
//   { id: 'home', href: 'index.html' },
//   { id: 'my-courses', href: 'my-courses.html' },
//   // { id: 'tutorials', href: 'tutorials.html' },
//   // { id: 'about', href: 'about.html' },
//   { id: 'pricing', href: 'pricing.html' }
// ];

// navLinks.forEach(link => {
//   const element = document.getElementById(link.id);

//   if (element) {
//     element.addEventListener("click", () => {

//       // Close mobile menu smoothly
//       navMenu.classList.remove("show");
//       icon.classList.remove("fa-xmark");
//       icon.classList.add("fa-bars");

//       // Optional: small fade effect
//       document.body.style.opacity = "0.5";

//       setTimeout(() => {
//         window.location.href = link.href;
//       }, 500);
//     });
//   }
// });





const modall = document.getElementById("validationModal");
const closebtn = document.getElementById("closeModal");
const form = document.getElementById("modalForm");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
let lastScrollY = window.scrollY;


window.addEventListener("load", () => {
  const isSignedIn = localStorage.getItem("signedIn");

  if (!isSignedIn) {
    modall.classList.add("show");
  }
});

closeBtn.addEventListener("click", () => {
  modall.classList.remove("show");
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
  modall.classList.remove("show");
});


window.addEventListener("scroll", () => {
  const isSignedIn = localStorage.getItem("signedIn");

  if (isSignedIn) return;

  if (window.scrollY < lastScrollY) {
    modall.classList.remove("show");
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

// ================= ENROLL FUNCTION =================

const enrollButtons = document.querySelectorAll(".enroll-btn");

enrollButtons.forEach(button => {
  button.addEventListener("click", function () {

    const card = this.closest(".video");

    if (card.classList.contains("enrolled")) return;

    card.classList.add("enrolled");

    // Create badge
    const badge = document.createElement("div");
    badge.className = "enrolled-badge";
    badge.textContent = "Enrolled";

    card.appendChild(badge);

    // Change button
    this.textContent = "Enrolled";
    this.classList.add("enrolled-btn");
    this.disabled = true;

  });
});


const chatToggle = document.getElementById("chatToggle");
const chatbot = document.getElementById("chatbot");
const chatClose = document.getElementById("chatClose");
const chatBody = document.getElementById("chatBody");
const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");

chatToggle.onclick = () => chatbot.classList.add("show");
chatClose.onclick = () => chatbot.classList.remove("show");

sendChat.onclick = sendMessage;
chatInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user-msg");
  chatInput.value = "";

  setTimeout(() => {
    botReply(text.toLowerCase());
  }, 600);
}

function addMessage(text, className) {
  const msg = document.createElement("div");
  msg.className = className;
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

console.log(response.choices[0].message.content);


function botReply(msg) {
  let reply = "Sorry, I can only answer questions about DesignLearn.";



  if (msg.includes("hi")) {
    reply = "hey🙋‍♂️👋 how can i help you.Remmeber i answer only questions related to DESIGN LEARN.";
  }   

  
  if (msg.includes("okay")) {
    reply = "Ask your question about design learn.";
  } 

  if (msg.includes("course")) {
    reply = "DesignLearn offers beginner, intermediate, and advanced graphic design courses with video tutorials.";
  } 
  else if (msg.includes("free trial")) {
    reply = "Our free trial gives you access to selected courses and learning materials.";
  } 
  else if (msg.includes("certificate")) {
    reply = "Yes! You receive a certificate after completing any course successfully.";
  } 
  else if (msg.includes("pricing") || msg.includes("price")) {
    reply = "We offer Free Trial, Pro, and Enterprise plans. Pricing details are available on the Pricing page.";
  } 
  else if (msg.includes("enroll")) {
    reply = "Click the 'Enroll Now' button on any course to get started.";
  } 
  else if (msg.includes("mobile")) {
    reply = "DesignLearn works perfectly on mobile browsers. Mobile apps are coming soon!";
  } 
  else if (msg.includes("support") || msg.includes("help")) {
    reply = "You can contact us at info@designlearn.com for support.";
  }

   else if (msg.includes("who created the web site") || msg.includes("who")) {
    reply = "This web site was created by a company named Codeplus.";
  }

     else if (msg.includes("why are you always saying sorry") || msg.includes("why do you")) {
    reply = "This is because the question you asked me is not relating to design learn.and i'm programmed to only answer question on Designlearn.";
  }


  addMessage(reply, "bot-msg");
}

// Pricing link
const pricingLink = document.getElementById('pricing');
if(pricingLink) {
  pricingLink.addEventListener('click', () => {
    setTimeout(() => {
      window.location.href = 'pricing.html';
    }, 500); // 0.5s delay
  });
}

