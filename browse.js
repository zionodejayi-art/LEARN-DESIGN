// For "Browse Courses" button on main page

// For "Cancel / Close" button on browse courses page
document.addEventListener("DOMContentLoaded", function () {

  /* ================= COURSE DATA ================= */

  const coursesData = [
    {
      id: 1,
      image: "graphics.jpg",
      videoUrl: "https://www.youtube.com/embed/g7KhDLVVmLI?si=XpRgfG29979iTxOi",
      courseTitle: "Logo Design Masterclass",
      description: "Learn to create professional logos from concept to final design using industry-standard...",
      duration: 20,
      courseLevl: "Intermediate"
    },
    {
      id: 2,
      image: "the-new-york-public-library-6V7sjzw4zMU-unsplash.jpg",
      videoUrl: "https://www.youtube.com/embed/GJtgUdsiJVI?si=QAvxX--Q2fHQyP3M",
      courseTitle: "Color Theory Essentials",
      description: "Master color psychology and create harmonious palettes that elevate your designs.",
      duration: 20,
      courseLevl: "Beginner"
    },
    {
      id: 3,
      image: "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
      videoUrl: "https://www.youtube.com/embed/8P_WODY1c74?si=Ba5Rk48bCbcqBY4I",
      courseTitle: "Graphics Basics",
      description: "Learn to create professional logos from concept to final design using industry-standard...",
      duration: 20,
      courseLevl: "Intermediate"
    },
    {
      id: 4,
      image: "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
      videoUrl: "https://www.youtube.com/embed/8P_WODY1c74?si=Ba5Rk48bCbcqBY4I",
      courseTitle: "Digital Illustration Basics",
      description: "Start your illustration journey with fundamental techniques and digital drawing tools.",
      duration: 20,
      courseLevl: "Beginner"
    },
    {
      id: 5,
      image: "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
      videoUrl: "https://www.youtube.com/embed/8P_WODY1c74?si=Ba5Rk48bCbcqBY4I",
      courseTitle: "Branding & Identity Design",
      description: "Build complete brand identities from strategy to execution.",
      duration: 20,
      courseLevl: "Advanced"
    },
    {
      id: 6,
      image: "the-new-york-public-library-YvTdlk9ybKA-unsplash.jpg",
      videoUrl: "https://www.youtube.com/embed/8P_WODY1c74?si=Ba5Rk48bCbcqBY4I",
      courseTitle: "Graphic Design Fundamentals",
      description: "Comprehensive introduction to graphic design principles.",
      duration: 20,
      courseLevl: "Beginner"
    }
  ];

  /* ================= SELECT ELEMENTS ================= */

  const container = document.getElementById("video-section");
  const modal = document.getElementById("video-modal");
  const modalIframe = modal.querySelector("iframe");
  const modalClose = modal.querySelector(".close-btn");

  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.querySelector(".search-box input");
  const footerText = document.querySelector(".browse-footer p");

  const browseClose = document.querySelector(".browse-header .close");
  const doneBtn = document.querySelector(".done-btn");

  let currentFilter = "all";

  /* ================= CREATE CARDS ================= */

  coursesData.forEach(course => {

    const card = document.createElement("div");
    card.classList.add("video");

    // IMPORTANT FOR FILTER
    card.dataset.level = course.courseLevl.toLowerCase();

    card.innerHTML = `
      <div class="lite">
        <i class="fa-solid fa-play"></i>
        <img src="/assets/${course.image}" alt="${course.courseTitle}" class="dell"/>
      </div>
      <h3>${course.courseTitle}</h3>
      <p>${course.description}</p>
      <p class="flex">
        <span><i class="fa-regular fa-clock"></i> ${course.duration} min</span>
        <span>${course.courseLevl}</span>
      </p>
      <button class="enroll-btn">Enroll Now</button>
    `;

    // Play video
    card.querySelector(".fa-play").addEventListener("click", () => {
      modal.style.display = "flex";
      modalIframe.src = course.videoUrl + "?autoplay=1";
    });

    container.appendChild(card);
  });

  /* ================= MODAL CLOSE ================= */

  modalClose.addEventListener("click", () => {
    modal.style.display = "none";
    modalIframe.src = "";
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.style.display = "none";
      modalIframe.src = "";
    }
  });

  /* ================= FILTER + SEARCH ================= */

  function applyFilters() {

    const allCards = document.querySelectorAll(".video");
    const searchValue = searchInput.value.toLowerCase();
    let visibleCount = 0;

    allCards.forEach(card => {

      const title = card.querySelector("h3").textContent.toLowerCase();
      const description = card.querySelector("p").textContent.toLowerCase();
      const level = card.dataset.level;

      const matchesSearch =
        title.includes(searchValue) ||
        description.includes(searchValue);

      const matchesFilter =
        currentFilter === "all" ||
        level === currentFilter;

      if (matchesSearch && matchesFilter) {
        card.style.display = "block";
        visibleCount++;
      } else {
        card.style.display = "none";
      }

    });

    footerText.textContent =
      `Showing ${visibleCount} of ${allCards.length} courses`;
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", function () {
      filterButtons.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      currentFilter = this.dataset.level;
      applyFilters();
    });
  });

  searchInput.addEventListener("keyup", applyFilters);

  /* ================= NAVIGATION ================= */

  if (browseClose) {
    browseClose.addEventListener("click", () => {
      window.location.href = "/index.html";
    });
  }

  if (doneBtn) {
    doneBtn.addEventListener("click", () => {
      window.location.href = "/index.html";
    });
  }

});

