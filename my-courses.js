const courses = [
  {
    id: 1,
    image: "graphics.jpg",
    videoUrl: "https://www.youtube.com/embed/g7KhDLVVmLI",
    courseTitle: "Logo Design Masterclass",
    description: "Learn to create professional logos from concept to final design using industry-standard tools.",
    duration: 20,
    courseLevl: "Intermediate",
    progress: 0,
    completed: false
  },
  {
    id: 2,
    image: "the-new-york-public-library-6V7sjzw4zMU-unsplash.jpg",
    videoUrl: "https://www.youtube.com/embed/GJtgUdsiJVI",
    courseTitle: "Color Theory Essentials",
    description: "Master color psychology and create harmonious palettes that elevate your designs.",
    duration: 20,
    courseLevl: "Beginner",
    progress: 0,
    completed: false
  },
  {
    id: 3,
    image: "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
    videoUrl: "https://www.youtube.com/embed/8P_WODY1c74",
    courseTitle: "Graphics Basics",
    description: "Understand the foundations of graphic design and essential creative tools.",
    duration: 20,
    courseLevl: "Intermediate",
    progress: 0,
    completed: false
  },
  {
    id: 4,
    image: "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
    videoUrl: "https://www.youtube.com/embed/8P_WODY1c74",
    courseTitle: "Digital Illustration Basics",
    description: "Start your illustration journey with fundamental techniques and digital drawing tools.",
    duration: 20,
    courseLevl: "Beginner",
    progress: 0,
    completed: false
  },
  {
    id: 5,
    image: "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
    videoUrl: "https://www.youtube.com/embed/8P_WODY1c74",
    courseTitle: "Branding & Identity Design",
    description: "Build complete brand identities from strategy to execution, including logo systems and guidelines.",
    duration: 20,
    courseLevl: "Advanced",
    progress: 0,
    completed: false
  },
  {
    id: 6,
    image: "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
    videoUrl: "https://www.youtube.com/embed/8P_WODY1c74",
    courseTitle: "Graphic Design Fundamentals",
    description: "Comprehensive introduction to graphic design principles, tools, and best practices.",
    duration: 20,
    courseLevl: "Beginner",
    progress: 0,
    completed: false
  }
];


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

// ===== LOAD SAVED PROGRESS =====
let savedProgress = JSON.parse(localStorage.getItem("designLearnProgress")) || {};

const container = document.getElementById('video-section');
const modal = document.getElementById('video-modal');
const modalIframe = modal.querySelector('iframe');
const closeBtn = modal.querySelector('.close-btn');

// ===== UPDATE STATS FUNCTION =====
function updateStats() {
  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => c.completed).length;
  const inProgressCourses = courses.filter(c => !c.completed && c.progress > 0).length;
  const totalProgress = courses.reduce((sum, c) => sum + c.progress, 0);
  const overallPercent = Math.floor(totalProgress / totalCourses);

  document.getElementById("totalCourses").textContent = totalCourses;
  document.getElementById("inProgressCourses").textContent = inProgressCourses;
  document.getElementById("completedCourses").textContent = completedCourses;
  document.getElementById("overallPercent").textContent = overallPercent + "%";
}

// ===== RENDER COURSES FUNCTION =====
function renderCourses(filter = "all") {
  container.innerHTML = ""; // Clear previous cards

  courses.forEach(course => {
    if (savedProgress[course.id]) {
      course.progress = savedProgress[course.id].progress;
      course.completed = savedProgress[course.id].completed;
    }

    if ((filter === "progress" && (course.progress === 0 || course.completed)) ||
        (filter === "completed" && !course.completed)) return;

    const percent = course.progress;

    const card = document.createElement('div');
    card.classList.add('video');

    card.innerHTML = `
      <div class="lite">
        <i class="fa-solid fa-play play-btn"></i>
        <img src="/assets/${course.image}" class="dell" />
      </div>
      <h3>${course.courseTitle}</h3>
      <p>${course.description}</p>
      <div class="progress-container">
        <div class="progress-bar" style="width:${percent}%"></div>
      </div>
      <p>${percent}% completed</p>
      ${course.completed
        ? `<button class="certificate-btn">Get Certificate</button>`
        : `<button class="enroll-btn">Continue Learning</button>`
      }
    `;

    const playBtn = card.querySelector('.play-btn');

    // ===== PLAY VIDEO WITH CORRECT PROGRESS =====
    playBtn.addEventListener('click', () => {
      modal.style.display = 'flex';
      modalIframe.src = course.videoUrl + "?autoplay=1";

      let watchTime = (course.progress / 100) * course.duration;

      const interval = setInterval(() => {
        watchTime++;
        let newProgress = Math.min((watchTime / course.duration) * 100, 100);
        course.progress = Math.floor(newProgress);
        course.completed = course.progress >= 100;

        savedProgress[course.id] = {
          progress: course.progress,
          completed: course.completed
        };
        localStorage.setItem("designLearnProgress", JSON.stringify(savedProgress));

        updateStats();

        if (course.progress >= 100) {
          clearInterval(interval);
          renderCourses(); // update card to show certificate
        }
      }, 1000);

      // Close modal
      closeBtn.onclick = () => {
        modal.style.display = 'none';
        modalIframe.src = '';
        clearInterval(interval);
      };
      modal.onclick = (e) => {
        if (e.target === modal) {
          modal.style.display = 'none';
          modalIframe.src = '';
          clearInterval(interval);
        }
      };
    });

    container.appendChild(card);
  });
}

// ===== INITIAL RENDER =====
renderCourses();
updateStats();

// ===== FILTER BUTTONS =====
document.getElementById("allBtn").addEventListener("click", () => renderCourses("all"));
document.getElementById("progressBtn").addEventListener("click", () => renderCourses("progress"));
document.getElementById("completedBtn").addEventListener("click", () => renderCourses("completed"));

// ===== NAVIGATION DELAY (if you also want this) =====
const navLinks = [
  { id: 'home', href: 'index.html' },
  { id: 'my-courses', href: 'my-courses.html' },
  { id: 'tutorials', href: 'tutorials.html' },
  { id: 'about', href: 'about.html' },
  { id: 'pricing', href: 'pricing.html' }
];

navLinks.forEach(link => {
  const element = document.getElementById(link.id);
  if (element) {
    const anchor = element.querySelector('a');
    if (anchor) {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        setTimeout(() => {
          window.location.href = link.href;
        }, 500);
      });
    }
  }
});