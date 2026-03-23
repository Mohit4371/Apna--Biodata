/**
 * Apna Biodata - Main Script
 * Handles: Photo Preview, Form Controls, Smooth Scrolling, and Animations
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Dynamic Copyright Year ---
  const footerYear = document.querySelector(".footer-bottom p");
  if (footerYear) {
    footerYear.innerHTML = `Copyright ${new Date().getFullYear()} – biodatamaker.app`;
  }

  // --- 2. Photo Upload Preview ---
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
  const previewImg = document.getElementById("preview");
  const uploadContent = document.querySelector(".upload-content");

  if (dropZone && fileInput) {
    dropZone.addEventListener("click", () => fileInput.click());

    fileInput.addEventListener("change", function () {
      const file = this.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          previewImg.src = e.target.result;
          previewImg.style.display = "block";
          uploadContent.style.display = "none";
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // --- 3. Form Field Controls (Move Up, Move Down, Delete) ---
  // Using delegation on the wrapper for better responsiveness
  const formWrapper = document.querySelector(".fields-column");

  if (formWrapper) {
    formWrapper.addEventListener("click", (e) => {
      const target = e.target;
      const group = target.closest(".input-group");
      if (!group) return;

      // Delete Logic
      if (target.closest(".delete-btn")) {
        if (confirm("Are you sure you want to remove this field?")) {
          group.remove();
        }
      }

      // Move Up Logic
      if (target.classList.contains("fa-chevron-up")) {
        const prev = group.previousElementSibling;
        if (prev && prev.classList.contains("input-group")) {
          group.parentNode.insertBefore(group, prev);
          group.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }

      // Move Down Logic
      if (target.classList.contains("fa-chevron-down")) {
        const next = group.nextElementSibling;
        if (next && next.classList.contains("input-group")) {
          group.parentNode.insertBefore(next, group);
          group.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });
  }

  // --- 4. Smooth Scrolling & Active Nav ---
  const navLinks = document.querySelectorAll(".navbar ul li a");
  const sections = document.querySelectorAll("section, header[id]");

  window.addEventListener(
    "scroll",
    () => {
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach((a) => {
        a.classList.remove("active");
        if (a.getAttribute("href").includes(current) && current !== "") {
          a.classList.add("active");
        }
      });
    },
    { passive: true },
  );

  // --- 5. Feature Card Animations ---
  const cards = document.querySelectorAll(".feature-card, .project-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in-visible");
        }
      });
    },
    { threshold: 0.1 },
  );

  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
  });
});

// Helper for animations
document.head.insertAdjacentHTML(
  "beforeend",
  `
<style>
    .fade-in-visible { opacity: 1 !important; transform: translateY(0) !important; }
    .navbar ul li a.active { color: #ff4d6d; font-weight: bold; border-bottom: 2px solid #ff4d6d; }
</style>
`,
);
