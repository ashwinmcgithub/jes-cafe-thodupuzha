const profile = {
  handle: "@jes_cafe_",
  url: "https://www.instagram.com/jes_cafe_/",
  mapsUrl:
    "https://www.google.com/maps/place/JES+Caf%C3%A9,+Thodupuzha,+Road,+near+Pratheeksha+Bhavan,+Manakkad,+Thodupuzha,+Kerala+685584/@9.8968378,76.7052937,16z/data=!4m6!3m5!1s0x3b07c500685a77a3:0x409c1c8fa440a139!8m2!3d9.8968378!4d76.7052937!16s%2Fg%2F11z612_hq4?g_ep=Eg1tbF8yMDI2MDQyMl8wIOC7DCoASAJQAQ%3D%3D",
};

const journeyPosts = [
  {
    date: "April 23, 2026",
    title: "Serving stories under the open sky",
    caption:
      "A new open-air chapter from JES Cafe, shared live from Thodupuzha.",
    image: "assets/story-1.jpg",
    postUrl: "https://www.instagram.com/p/DXdiHsmDCLj/",
  },
  {
    date: "April 21, 2026",
    title: "Not just opening a cafe",
    caption:
      "A promise, not just a place. The story behind JES Cafe keeps growing.",
    image: "assets/story-2.jpg",
    postUrl: "https://www.instagram.com/p/DXY-LIjEcY5/",
  },
  {
    date: "April 20, 2026",
    title: "From a dream to reality",
    caption: "From idea to real cafe moments in Thodupuzha.",
    image: "assets/story-3.jpg",
    postUrl: "https://www.instagram.com/p/DXW1t_jEeex/",
  },
  {
    date: "April 18, 2026",
    title: "The wait is over",
    caption: "Opening energy, first-day excitement, and full evening vibe.",
    image: "assets/story-4.jpg",
    postUrl: "https://www.instagram.com/p/DXRQQkqE8c1/",
  },
  {
    date: "April 16, 2026",
    title: "Something special opens",
    caption: "Launch week milestone from the JES Cafe founder journey.",
    image: "assets/story-5.jpg",
    postUrl: "https://www.instagram.com/p/DXL1uSEEWY8/",
  },
];

const reviewSlides = [
  {
    stars: "★★★★★",
    title: "Live Google Reviews",
    text: "Read the newest ratings, photos, and comments directly from the official Google Maps page.",
    source: "Google Maps",
  },
  {
    stars: "★★★★★",
    title: "Visitor Feedback",
    text: "Check what recent visitors are saying before you plan your visit to JES Cafe in Thodupuzha.",
    source: "Google Maps",
  },
  {
    stars: "★★★★★",
    title: "Share Your Experience",
    text: "After your visit, drop your own rating and review on Google to support this young founder journey.",
    source: "Google Maps",
  },
  {
    stars: "★★★★★",
    title: "Photos + Reviews",
    text: "The Google page also shows user photos and latest comments so the slider stays useful and up to date.",
    source: "Google Maps",
  },
];

const storyPreviewCount = 2;

const storyTimeline = document.getElementById("storyTimeline");
const storyToggle = document.getElementById("storyToggle");
const heroImageMain = document.getElementById("heroImageMain");
const heroImageSmall1 = document.getElementById("heroImageSmall1");
const heroImageSmall2 = document.getElementById("heroImageSmall2");
const instagramLink = document.getElementById("instagramLink");
const instagramHandle = document.getElementById("instagramHandle");
const mapLink = document.getElementById("mapLink");
const dmLink = document.getElementById("dmLink");
const reviewsLink = document.getElementById("reviewsLink");
const footerInstaLink = document.getElementById("footerInstaLink");
const footerMapLink = document.getElementById("footerMapLink");
const galleryGrid = document.getElementById("galleryGrid");
const reviewTrack = document.getElementById("reviewTrack");
const reviewPrev = document.getElementById("reviewPrev");
const reviewNext = document.getElementById("reviewNext");
const reviewWindow = document.querySelector(".review-window");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const copyright = document.getElementById("copyright");

let reviewIndex = 0;
let reviewAutoTimer = null;

function applyProfileDetails() {
  instagramHandle.textContent = profile.handle;
  instagramLink.href = profile.url;
  dmLink.href = profile.url;
  mapLink.href = profile.mapsUrl;
  reviewsLink.href = profile.mapsUrl;
  if (footerInstaLink) {
    footerInstaLink.href = profile.url;
  }
  if (footerMapLink) {
    footerMapLink.href = profile.mapsUrl;
  }
}

function populateHeroImages() {
  heroImageMain.src = journeyPosts[0].image;
  heroImageSmall1.src = journeyPosts[1].image;
  heroImageSmall2.src = journeyPosts[2].image;
}

function buildTimeline() {
  journeyPosts.forEach((post, index) => {
    const item = document.createElement("article");
    item.className = "story-event";

    if (index >= storyPreviewCount) {
      item.classList.add("is-hidden");
    }

    item.innerHTML = `
      <div class="story-date">${post.date}</div>
      <a class="story-image" href="${post.postUrl}" target="_blank" rel="noopener noreferrer">
        <img src="${post.image}" alt="${post.title}" loading="lazy" />
      </a>
      <div class="story-body">
        <h3>${post.title}</h3>
        <p>${post.caption}</p>
        <a class="story-link" href="${post.postUrl}" target="_blank" rel="noopener noreferrer">View Instagram post</a>
      </div>
    `;

    storyTimeline.appendChild(item);
  });
}

function setupStoryToggle() {
  if (!storyToggle) {
    return;
  }

  const allItems = [...storyTimeline.querySelectorAll(".story-event")];
  if (allItems.length <= storyPreviewCount) {
    storyToggle.style.display = "none";
    return;
  }

  let expanded = false;

  storyToggle.addEventListener("click", () => {
    expanded = !expanded;

    allItems.forEach((item, index) => {
      if (index >= storyPreviewCount) {
        item.classList.toggle("is-hidden", !expanded);
      }
    });

    storyToggle.textContent = expanded ? "Show Less" : "View More";
  });
}

function buildGallery() {
  const galleryItems = [...journeyPosts, ...journeyPosts.slice(0, 3)];

  galleryItems.forEach((post) => {
    const item = document.createElement("a");
    item.className = "gallery-item";
    item.href = post.postUrl;
    item.target = "_blank";
    item.rel = "noopener noreferrer";
    item.innerHTML = `<img src="${post.image}" alt="${post.title}" loading="lazy" />`;
    galleryGrid.appendChild(item);
  });
}

function buildReviews() {
  reviewSlides.forEach((review) => {
    const item = document.createElement("article");
    item.className = "review-card";
    item.innerHTML = `
      <div class="review-stars">${review.stars}</div>
      <h3 class="review-title">${review.title}</h3>
      <p class="review-text">${review.text}</p>
      <p class="review-source">${review.source}</p>
    `;

    reviewTrack.appendChild(item);
  });
}

function getVisibleReviewCards() {
  if (window.innerWidth < 760) {
    return 1;
  }
  if (window.innerWidth < 1120) {
    return 2;
  }
  return 3;
}

function getReviewMaxIndex() {
  const cards = reviewTrack.querySelectorAll(".review-card");
  return Math.max(0, cards.length - getVisibleReviewCards());
}

function updateReviewSlider() {
  const cards = reviewTrack.querySelectorAll(".review-card");
  if (!cards.length) {
    return;
  }

  const maxIndex = getReviewMaxIndex();
  if (reviewIndex > maxIndex) {
    reviewIndex = maxIndex;
  }

  const gap = parseFloat(getComputedStyle(reviewTrack).gap) || 0;
  const cardWidth = cards[0].getBoundingClientRect().width + gap;
  reviewTrack.style.transform = `translateX(-${reviewIndex * cardWidth}px)`;
}

function nextReview() {
  const maxIndex = getReviewMaxIndex();
  reviewIndex = reviewIndex >= maxIndex ? 0 : reviewIndex + 1;
  updateReviewSlider();
}

function previousReview() {
  const maxIndex = getReviewMaxIndex();
  reviewIndex = reviewIndex <= 0 ? maxIndex : reviewIndex - 1;
  updateReviewSlider();
}

function stopReviewAutoPlay() {
  if (reviewAutoTimer) {
    clearInterval(reviewAutoTimer);
  }
}

function startReviewAutoPlay() {
  stopReviewAutoPlay();
  reviewAutoTimer = setInterval(nextReview, 4800);
}

function setupReviewControls() {
  reviewPrev.addEventListener("click", () => {
    previousReview();
    startReviewAutoPlay();
  });

  reviewNext.addEventListener("click", () => {
    nextReview();
    startReviewAutoPlay();
  });

  reviewWindow.addEventListener("mouseenter", stopReviewAutoPlay);
  reviewWindow.addEventListener("mouseleave", startReviewAutoPlay);
  window.addEventListener("resize", updateReviewSlider);

  updateReviewSlider();
  startReviewAutoPlay();
}

function revealOnScroll() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.14 }
  );

  elements.forEach((el) => observer.observe(el));
}

function setupMobileNav() {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((anchor) => {
    anchor.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

function setFooterYear() {
  const year = new Date().getFullYear();
  copyright.textContent = `Copyright ${year} JES Cafe.`;
}

applyProfileDetails();
populateHeroImages();
buildTimeline();
setupStoryToggle();
buildGallery();
buildReviews();
setupReviewControls();
revealOnScroll();
setupMobileNav();
setFooterYear();
