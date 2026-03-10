(function () {
  var form = document.getElementById("contact-form");
  var successEl = document.getElementById("form-success");

  if (!form || !successEl) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var submitBtn = form.querySelector('button[type="submit"]');
    var originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (res.ok) {
          successEl.hidden = false;
          form.reset();
          successEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
          return res.json().then(function (data) {
            throw data;
          });
        }
      })
      .catch(function () {
        successEl.textContent = "Something went wrong. Please try again or email bartek@dappledstudios.com.";
        successEl.hidden = false;
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      });
  });
})();

function debounce(fn, wait) {
  var timeout;
  return function () {
    var ctx = this;
    var args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(function () {
      fn.apply(ctx, args);
    }, wait);
  };
}

function initCarousel() {
  var track = document.querySelector(".screenshots-track");
  var prevBtn = document.querySelector(".carousel-prev");
  var nextBtn = document.querySelector(".carousel-next");
  var dotsContainer = document.querySelector(".carousel-dots");
  var items = document.querySelectorAll(".screenshot-item");

  if (!track || !dotsContainer || items.length === 0) return;

  var currentIndex = 0;

  for (var i = 0; i < items.length; i++) {
    var dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    (function (idx) {
      dot.addEventListener("click", function () {
        scrollToItem(idx);
      });
    })(i);
    dotsContainer.appendChild(dot);
  }

  function scrollToItem(index) {
    var item = items[index];
    if (!item) return;
    currentIndex = index;
    item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    updateDots(index);
  }

  function updateDots(index) {
    var dots = dotsContainer.querySelectorAll(".dot");
    for (var d = 0; d < dots.length; d++) {
      dots[d].classList.toggle("active", d === index);
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      currentIndex = Math.max(0, currentIndex - 1);
      scrollToItem(currentIndex);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      currentIndex = Math.min(items.length - 1, currentIndex + 1);
      scrollToItem(currentIndex);
    });
  }

  track.addEventListener(
    "scroll",
    debounce(function () {
      var scrollLeft = track.scrollLeft;
      var itemWidth = items[0].offsetWidth + 16;
      var newIndex = Math.round(scrollLeft / itemWidth);
      newIndex = Math.min(newIndex, items.length - 1);
      newIndex = Math.max(0, newIndex);
      currentIndex = newIndex;
      updateDots(newIndex);
    }, 100)
  );
}

function initLightbox() {
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.querySelector(".lightbox-image");
  var closeBtn = document.querySelector(".lightbox-close");
  var prevBtn = document.querySelector(".lightbox-prev");
  var nextBtn = document.querySelector(".lightbox-next");
  var screenshots = document.querySelectorAll(".screenshot-item img");

  if (!lightbox || !lightboxImage || screenshots.length === 0) return;

  var currentImageIndex = 0;
  var images = Array.prototype.map.call(screenshots, function (img) {
    return img.src;
  });

  function openLightbox(src) {
    lightboxImage.src = src;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  screenshots.forEach(function (img, index) {
    img.addEventListener("click", function () {
      currentImageIndex = index;
      openLightbox(img.src);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
      lightboxImage.src = images[currentImageIndex];
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      currentImageIndex = (currentImageIndex + 1) % images.length;
      lightboxImage.src = images[currentImageIndex];
    });
  }

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
    else if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function () {
    initCarousel();
    initLightbox();
  });
} else {
  initCarousel();
  initLightbox();
}
