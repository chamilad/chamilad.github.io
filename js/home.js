const cloudSvgs = [
  "/img/cloud-outline0.svg",
  "/img/cloud-outline1.svg",
  "/img/cloud-outline2.svg",
  "/img/cloud-outline3.svg"
];

document.addEventListener("DOMContentLoaded", () => {
  const navigationItems = [
    {
      link: document.querySelector('.side-nav-item[href="#home"]'),
      section: document.querySelector(".landing-hero")
    },
    {
      link: document.querySelector('.side-nav-item[href="#talks"]'),
      section: document.querySelector("#talks")
    },
    {
      link: document.querySelector('.side-nav-item[href="#writing"]'),
      section: document.querySelector("#writing")
    },
    {
      link: document.querySelector('.side-nav-item[href="#connect"]'),
      section: document.querySelector("#connect")
    }
  ].filter(item => item.link && item.section);

  if (!navigationItems.length) return;

  function updateActiveNavigation() {
    // Reference line within the viewport.
    const activationPoint = window.innerHeight * 0.7;

    let activeItem = navigationItems[0];

    navigationItems.forEach(item => {
      const rect = item.section.getBoundingClientRect();

      if (rect.top <= activationPoint) {
        activeItem = item;
      }
    });

    navigationItems.forEach(item => {
      const isActive = item === activeItem;

      item.link.classList.toggle("active", isActive);

      if (isActive) {
        item.link.setAttribute("aria-current", "location");
      } else {
        item.link.removeAttribute("aria-current");
      }
    });
  }

  let ticking = false;

  function requestNavigationUpdate() {
    if (ticking) return;

    requestAnimationFrame(() => {
      updateActiveNavigation();
      ticking = false;
    });

    ticking = true;
  }

  window.addEventListener("scroll", requestNavigationUpdate, {
    passive: true
  });

  window.addEventListener("resize", requestNavigationUpdate);

  // Initial state.
  updateActiveNavigation();

  // Update after navigation clicks.
  navigationItems.forEach(item => {
    item.link.addEventListener("click", () => {
      setTimeout(updateActiveNavigation, 100);
    });
  });
});


function initBackgroundParallax() {
  const layers = document.querySelectorAll("[data-parallax]");

  if (!layers.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  function updateBackgroundParallax() {
    const scroll = window.scrollY;

    layers.forEach(layer => {
      const factor = Number(layer.dataset.parallax) || 0;

      const offset = scroll * factor;

      layer.style.transform = `translate3d(0, ${offset}px, 0)`;
    });
  }

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (ticking) return;

    requestAnimationFrame(() => {
      updateBackgroundParallax();
      ticking = false;
    });

    ticking = true;
  }, { passive: true });

  updateBackgroundParallax();
}

initBackgroundParallax();

(() => {
  function initClouds() {
    const layer = document.querySelector(".parallax-cloud-layer");
    const page = document.querySelector(".landing-page");

    if (!layer || !page) return;

    const minClouds = 10;
    const maxClouds = 18;

    const count = Math.floor(
      Math.random() * (maxClouds - minClouds + 1)
    ) + minClouds;

    const viewportHeight = window.innerHeight;
    const pageHeight = page.scrollHeight;

    // Allocate most clouds to the landing viewport.
    const landingCount = Math.ceil(count * 0.75);

    layer.innerHTML = "";

    const clouds = [];

    for (let i = 0; i < count; i++) {
      const cloud = document.createElement("div");
      const drift = document.createElement("div");
      const bob = document.createElement("div");

      cloud.className = "parallax-cloud";
      drift.className = "cloud-drift";
      bob.className = "cloud-bob";

      drift.appendChild(bob);
      cloud.appendChild(drift);
      layer.appendChild(cloud);

      // First 75% are concentrated in the landing viewport.
      let top;

      if (i < landingCount) {
        const random = Math.random();

        // bias towards top half of the view port
        // 1.0 --- 1.5 --- 2.0 --- 3.0
        top = 40 + Math.pow(random, 1.5) * (viewportHeight * 0.65);
      } else {
        // Remaining clouds are distributed further down.
        const lowerPageHeight = Math.max(
          0,
          pageHeight - viewportHeight
        );

        top = viewportHeight +
          Math.random() * lowerPageHeight;
      }

      // Alternate sides for a balanced distribution.
      const side = i % 2 === 0 ? "left" : "right";

      // const width = 160 + Math.random() * 130;
      // Randomise cloud dimensions.
      const width = 130 + Math.random() * 220;
      const height = width * (0.38 + Math.random() * 0.18);
      const opacity = 0.06 + Math.random() * 0.8;
      const duration = 7 + Math.random() * 7;

      cloud.style.top = `${top}px`;
      // cloud.style.width = `${width}px`;
      cloud.style.width = `${width}px`;
      cloud.style.height = `${height}px`;

      const randomCloudSvg =
        cloudSvgs[Math.floor(Math.random() * cloudSvgs.length)];

      bob.style.setProperty(
        "--cloud-image",
        `url("${randomCloudSvg}")`
      );

      const driftDistance = (80 + Math.random() * 200) * (Math.random() < 0.5 ? -1 : 1);
      const driftDuration = 22 + Math.random() * 18;

      cloud.style.setProperty("--cloud-opacity", opacity);
      cloud.style.setProperty("--cloud-width", `${width}px`);
      // cloud.style.setProperty("--cloud-duration", `${duration}s`);
      cloud.style.setProperty("--cloud-duration", `4s`);
      cloud.style.setProperty(
        "--cloud-delay",
        `${-Math.random() * duration}s`
      );
      drift.style.setProperty("--cloud-drift", `${driftDistance}px`);
      drift.style.setProperty("--cloud-drift-duration", `${driftDuration}s`);
      drift.style.setProperty(
        "--cloud-drift-delay",
        `${-Math.random() * driftDuration}s`
      );

      if (side === "left") {
        cloud.style.left = `${Math.random() * 500 - 10}px`;
        cloud.style.right = "auto";
      } else {
        cloud.style.right = `${Math.random() * 500 - 10}px`;
        cloud.style.left = "auto";
      }

      cloud.dataset.side = side;

      // Individual horizontal scroll speed for each cloud.
      cloud.dataset.scrollFactor = (
        0.8 + Math.random() * 2
      ).toFixed(3);

      clouds.push(cloud);
    }

    // Now that clouds exist, initialise their parallax.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let ticking = false;

    function updateClouds() {
      const scroll = window.scrollY;

      // // Gradually move clouds inward.
      // const distance = Math.min(scroll * 2, 10000);
      //
      // clouds.forEach(cloud => {
      //   const direction =
      //     cloud.dataset.side === "left" ? 1 : -1;
      //
      //   cloud.style.setProperty(
      //     "--cloud-x",
      //     `${direction * distance}px`
      //   );

      clouds.forEach(cloud => {
        const direction =
          cloud.dataset.side === "left" ? 1 : -1;

        const factor = Number(cloud.dataset.scrollFactor);

        const distance = Math.min(scroll * factor, 10000);

        cloud.style.setProperty(
          "--cloud-x",
          `${direction * distance}px`
        );
      });
      // });

      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateClouds);
        ticking = true;
      }
    }, { passive: true });

    updateClouds();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initClouds);
  } else {
    initClouds();
  }
})();
