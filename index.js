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

const browseBtn = document.getElementById("Browse-courses");
if (browseBtn) {
  browseBtn.addEventListener("click", () => {
    window.location.href = "/browse.html"; 
  });
}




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





