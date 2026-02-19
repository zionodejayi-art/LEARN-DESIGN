// For "Browse Courses" button on main page

// For "Cancel / Close" button on browse courses page
const closeBtn = document.querySelector(".browse-container .close");
if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    window.location.href = "/index.html"; // replace with your main homepage URL
  });
}


// SEARCH FUNCTIONALITY

const searchInput = document.querySelector(".search-box input");
const courses = document.querySelectorAll(".video");
const footerText = document.querySelector(".browse-footer p");

searchInput.addEventListener("keyup", function () {
  const searchValue = searchInput.value.toLowerCase();
  let visibleCount = 0;

  courses.forEach(course => {
    const title = course.querySelector("h3").textContent.toLowerCase();
    const description = course.querySelector("p").textContent.toLowerCase();

    if (title.includes(searchValue) || description.includes(searchValue)) {
      course.style.display = "block";
      visibleCount++;
    } else {
      course.style.display = "none";
    }
  });

  footerText.textContent = `Showing ${visibleCount} of ${courses.length} courses`;
});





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

document.addEventListener("DOMContentLoaded", function () {

  const filterButtons = document.querySelectorAll(".filter-btn");
  const courses = document.querySelectorAll(".video");
  const searchInput = document.querySelector(".search-box input");
  const footerText = document.querySelector(".browse-footer p");

  let currentFilter = "all";

  // FILTER BUTTON CLICK
  filterButtons.forEach(button => {
    button.addEventListener("click", function () {

      filterButtons.forEach(btn => btn.classList.remove("active"));
      this.classList.add("active");

      currentFilter = this.dataset.level;

      applyFilters();
    });
  });

  // SEARCH INPUT
  searchInput.addEventListener("keyup", function () {
    applyFilters();
  });

  // MAIN FILTER FUNCTION
  function applyFilters() {
    const searchValue = searchInput.value.toLowerCase();
    let visibleCount = 0;

    courses.forEach(course => {

      const title = course.querySelector("h3").textContent.toLowerCase();
      const description = course.querySelector("p").textContent.toLowerCase();
      const courseLevel = course.dataset.level;

      const matchesSearch =
        title.includes(searchValue) ||
        description.includes(searchValue);

      const matchesFilter =
        currentFilter === "all" ||
        courseLevel === currentFilter;

      if (matchesSearch && matchesFilter) {
        course.style.display = "block";
        visibleCount++;
      } else {
        course.style.display = "none";
      }

    });

    footerText.textContent = `Showing ${visibleCount} of ${courses.length} courses`;
  }

});
